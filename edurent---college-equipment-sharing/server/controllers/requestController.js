import { RentalRequest } from '../models/RentalRequest.js';
import { Equipment } from '../models/Equipment.js';
import { College } from '../models/College.js';
import { Notification } from '../models/Notification.js';

// POST /api/requests (Submit Rental Request)
export const createRentalRequest = async (req, res) => {
  try {
    const { equipmentId, startDate, endDate, purpose, courseOrProject, message } = req.body;
    const student = req.user;

    if (typeof equipmentId !== "string" || !/^[a-f0-9]{24}$/i.test(equipmentId) || !startDate || !endDate || !purpose) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields.' });
    }

    const equipment = await Equipment.findOne({ _id: { $eq: equipmentId } });
    if (!equipment || !equipment.isActive) {
      return res.status(404).json({ success: false, message: 'Equipment is not available for borrowing.' });
    }

    // 1. BACKEND ACCESS POLICY VALIDATION ENGINE
    const studentCollege = student.college;
    const equipmentCollege = equipment.college;

    if (equipment.accessPolicy === 'OWN_COLLEGE_ONLY') {
      if (studentCollege !== equipmentCollege) {
        return res.status(403).json({
          success: false,
          message: `Access Restricted: This equipment is reserved exclusively for ${equipmentCollege} students.`
        });
      }
    } else if (equipment.accessPolicy === 'PARTNER_ONLY') {
      const isOwnerCollege = studentCollege === equipmentCollege;
      const isAllowedPartner = equipment.allowedColleges && equipment.allowedColleges.includes(studentCollege);
      
      if (!isOwnerCollege && !isAllowedPartner) {
        return res.status(403).json({
          success: false,
          message: `Access Restricted: ${studentCollege} is not currently in the authorized partner network for this item.`
        });
      }
    }

    // 2. OVERLAPPING BOOKING RESERVATION PROTECTION
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const durationDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    if (durationDays > equipment.maxRentalDays) {
      return res.status(400).json({
        success: false,
        message: `Requested rental duration (${durationDays} days) exceeds maximum allowed limit (${equipment.maxRentalDays} days).`
      });
    }

    // Check for conflicting approved/active bookings if total quantity is 1
    if (equipment.quantity <= 1) {
      const conflictingBooking = await RentalRequest.findOne({
        equipment: equipment._id,
        status: { $in: ['APPROVED', 'ACTIVE'] },
        $or: [
          { startDate: { $lte: endDate }, endDate: { $gte: startDate } }
        ]
      });

      if (conflictingBooking) {
        return res.status(409).json({
          success: false,
          message: 'Conflict: This equipment is already reserved by another student for the requested date window.'
        });
      }
    }

    // 3. SERVER-SIDE PRICING CALCULATION
    const rentalFee = durationDays * equipment.rentalPrice;
    const securityDeposit = equipment.securityDeposit;
    const totalAmount = rentalFee + securityDeposit;

    const newRequest = await RentalRequest.create({
      student: student._id || student.email,
      equipment: equipment._id,
      studentCollege,
      equipmentCollege,
      startDate,
      endDate,
      purpose,
      courseOrProject: courseOrProject || 'Capstone Research',
      message: message || '',
      status: 'PENDING',
      pricing: {
        rentalFee,
        securityDeposit,
        totalAmount
      }
    });

    // 4. GENERATE NOTIFICATION FOR LAB MANAGER
    await Notification.create({
      recipient: equipmentCollege,
      type: 'REQUEST_SUBMITTED',
      title: 'New Borrowing Request Received',
      message: `${student.name} (${studentCollege}) requested ${equipment.name} from ${startDate} to ${endDate}.`,
      relatedRequest: newRequest._id,
      relatedEquipment: equipment._id
    });

    res.status(201).json({
      success: true,
      message: 'Rental request submitted successfully. Waiting for lab administrator approval.',
      request: newRequest
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/requests/my (Student Requests)
export const getMyRequests = async (req, res) => {
  try {
    const studentId = req.user ? (req.user._id || req.user.email) : 'demo-student-id';
    const requests = await RentalRequest.find({ student: studentId }).sort({ createdAt: -1 });
    res.json({ success: true, count: requests.length, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/requests/manage (Admin / Lab Manager Queue)
export const getManagedRequests = async (req, res) => {
  try {
    const college = req.query.college || (req.user ? req.user.college : 'SRM IST');
    if (typeof college !== 'string' || !college.trim() || college.length > 160) {
      return res.status(400).json({ success: false, message: 'Invalid college.' });
    }
    const requests = await RentalRequest.find({ equipmentCollege: { $eq: college } }).sort({ createdAt: -1 });
    res.json({ success: true, count: requests.length, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/requests/:id
export const getRequestById = async (req, res) => {
  try {
    const request = await RentalRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });
    res.json({ success: true, request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/requests/:id/approve (Manager Approval)
export const approveRequest = async (req, res) => {
  try {
    const request = await RentalRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });

    if (request.status !== 'PENDING') {
      return res.status(400).json({ success: false, message: `Cannot approve request with status '${request.status}'.` });
    }

    const { pickupDate, pickupStartTime, pickupEndTime, pickupLocation, pickupInstructions } = req.body;

    request.status = 'APPROVED';
    request.approval = {
      approvedBy: req.user ? req.user.email : 'labadmin@college.edu.in',
      approvedAt: new Date().toISOString()
    };
    request.pickup = {
      pickupDate: pickupDate || request.startDate,
      pickupStartTime: pickupStartTime || '09:30 AM',
      pickupEndTime: pickupEndTime || '04:30 PM',
      pickupLocation: pickupLocation || `${request.equipmentCollege} Engineering Block - Central Lab`,
      pickupInstructions: pickupInstructions || 'Present digital gate pass & student ID at checking counter.'
    };

    await request.save();

    // Create Notification
    await Notification.create({
      recipient: request.student,
      type: 'REQUEST_APPROVED',
      title: 'Borrowing Request Approved!',
      message: `Your access request for equipment has been approved by ${request.equipmentCollege} administration. Your digital pickup pass is ready.`,
      relatedRequest: request._id,
      relatedEquipment: request.equipment
    });

    res.json({ success: true, message: 'Request approved successfully.', request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/requests/:id/reject (Manager Rejection)
export const rejectRequest = async (req, res) => {
  try {
    const { rejectionReason } = req.body;
    if (!rejectionReason) {
      return res.status(400).json({ success: false, message: 'Please provide a valid rejection reason.' });
    }

    const request = await RentalRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });

    request.status = 'REJECTED';
    request.approval = {
      approvedBy: req.user ? req.user.email : 'admin',
      approvedAt: new Date().toISOString(),
      rejectionReason
    };

    await request.save();

    // Create Notification
    await Notification.create({
      recipient: request.student,
      type: 'REQUEST_REJECTED',
      title: 'Borrowing Request Rejected',
      message: `Your request was not approved: "${rejectionReason}".`,
      relatedRequest: request._id,
      relatedEquipment: request.equipment
    });

    res.json({ success: true, message: 'Request rejected.', request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/requests/:id/pickup (Security-Gated Pickup Details Endpoint)
export const getPickupDetails = async (req, res) => {
  try {
    const request = await RentalRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });

    if (request.status !== 'APPROVED' && request.status !== 'ACTIVE') {
      return res.status(403).json({
        success: false,
        message: 'Security Lock: Pickup details & digital gate pass become available only after administrator approval.'
      });
    }

    res.json({
      success: true,
      pickup: request.pickup,
      passId: `PASS-${request._id.toString().slice(-6).toUpperCase()}`,
      status: request.status
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/requests/:id/return (Process Equipment Return)
export const processReturn = async (req, res) => {
  try {
    const { returnCondition, returnNotes } = req.body;
    const request = await RentalRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });

    request.status = 'COMPLETED';
    request.return = {
      returnedAt: new Date().toISOString(),
      returnCondition: returnCondition || 'Excellent',
      returnNotes: returnNotes || 'Unit verified in good order. 100% deposit refunded.',
      returnApprovedBy: req.user ? req.user.email : 'admin'
    };

    await request.save();

    res.json({ success: true, message: 'Equipment return processed successfully.', request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/requests/:id/cancel (Student Cancel Request)
export const cancelRequest = async (req, res) => {
  try {
    const request = await RentalRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });

    if (request.status !== 'PENDING') {
      return res.status(400).json({ success: false, message: 'Only pending requests can be cancelled.' });
    }

    request.status = 'CANCELLED';
    await request.save();

    res.json({ success: true, message: 'Request cancelled successfully.', request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
