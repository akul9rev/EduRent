import { editableFields } from './editableFields.js';
import { Equipment } from '../models/Equipment.js';

// GET /api/equipment
export const getEquipment = async (req, res) => {
  try {
    const {
      college,
      category,
      search,
      availability,
      condition,
      accessPolicy,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 20
    } = req.query;

    const filters = [college, category, search, availability, condition, accessPolicy, minPrice, maxPrice, sort, page, limit];
    if (filters.some(value => value !== undefined && typeof value !== 'string' && typeof value !== 'number')
        || filters.some(value => typeof value === 'string' && value.length > 200)
        || !Number.isSafeInteger(Number(page)) || Number(page) < 1
        || !Number.isSafeInteger(Number(limit)) || Number(limit) < 1 || Number(limit) > 200
        || [minPrice, maxPrice].some(value => value !== undefined && !Number.isFinite(Number(value)))) {
      return res.status(400).json({ success: false, message: 'Invalid search or pagination.' });
    }
    const query = { isActive: true };

    if (college) query.college = { $eq: college };
    if (category && category !== 'ALL') query.category = { $eq: category };
    if (availability) query.availabilityStatus = { $eq: availability };
    if (condition) query.condition = { $eq: condition };
    if (accessPolicy) query.accessPolicy = { $eq: accessPolicy };

    if (minPrice || maxPrice) {
      query.rentalPrice = {};
      if (minPrice) query.rentalPrice.$gte = Number(minPrice);
      if (maxPrice) query.rentalPrice.$lte = Number(maxPrice);
    }

    if (search) {
      const literal = String(search).replace(/[.*+?^$()|[\]\\]/g, '\\$&');
      query.$or = [
        { name: { $regex: literal, $options: 'i' } },
        { description: { $regex: literal, $options: 'i' } },
        { category: { $regex: literal, $options: 'i' } },
        { department: { $regex: literal, $options: 'i' } }
      ];
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { rentalPrice: 1 };
    if (sort === 'price_desc') sortOption = { rentalPrice: -1 };
    if (sort === 'name') sortOption = { name: 1 };

    const total = await Equipment.countDocuments(query);
    const equipment = await Equipment.find(query).sort(sortOption).skip(skip).limit(limitNum);

    res.json({
      success: true,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      equipment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/equipment/:id
export const getEquipmentById = async (req, res) => {
  try {
    const item = await Equipment.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Equipment not found.' });
    }
    res.json({ success: true, equipment: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/equipment (Admin / Lab Manager)
export const createEquipment = async (req, res) => {
  try {
    const newEq = await Equipment.create({
      ...req.body,
      createdBy: req.user ? req.user.email : 'admin'
    });
    res.status(201).json({ success: true, equipment: newEq });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/equipment/:id
export const updateEquipment = async (req, res) => {
  try {
    const changes = editableFields(req.body, ['name', 'description', 'category', 'images', 'department', 'lab', 'provider', 'condition', 'availabilityStatus', 'accessPolicy', 'allowedColleges', 'specifications', 'rentalPrice', 'securityDeposit', 'maxRentalDays', 'quantity', 'availableQuantity', 'location', 'pickupInstructions', 'lastInspection', 'nextInspection']);
    if (!changes) return res.status(400).json({ success: false, message: 'Invalid update fields.' });
    const updated = await Equipment.findByIdAndUpdate(req.params.id, { $set: changes }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, message: 'Equipment not found.' });
    res.json({ success: true, equipment: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/equipment/:id
export const deleteEquipment = async (req, res) => {
  try {
    const deleted = await Equipment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Equipment not found.' });
    res.json({ success: true, message: 'Equipment deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/equipment/:id/status
export const updateEquipmentStatus = async (req, res) => {
  try {
    const { availabilityStatus } = req.body;
    const item = await Equipment.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Equipment not found.' });

    item.availabilityStatus = availabilityStatus;
    await item.save();

    res.json({ success: true, equipment: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
