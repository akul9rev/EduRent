import mongoose from 'mongoose';

const rentalRequestSchema = new mongoose.Schema(
  {
    student: { type: String, required: true, index: true },
    equipment: { type: String, required: true, index: true },
    studentCollege: { type: String, required: true },
    equipmentCollege: { type: String, required: true },
    startDate: { type: String, required: true, index: true },
    endDate: { type: String, required: true, index: true },
    purpose: { type: String, required: true },
    courseOrProject: { type: String, default: 'Capstone Project' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'ACTIVE', 'RETURN_PENDING', 'COMPLETED'],
      default: 'PENDING',
      index: true
    },
    pricing: {
      rentalFee: { type: Number, required: true },
      securityDeposit: { type: Number, required: true },
      totalAmount: { type: Number, required: true }
    },
    approval: {
      approvedBy: { type: String },
      approvedAt: { type: String },
      rejectionReason: { type: String }
    },
    pickup: {
      pickupDate: { type: String },
      pickupStartTime: { type: String },
      pickupEndTime: { type: String },
      pickupLocation: { type: String },
      pickupInstructions: { type: String }
    },
    return: {
      returnedAt: { type: String },
      returnCondition: { type: String },
      returnNotes: { type: String },
      returnApprovedBy: { type: String }
    }
  },
  { timestamps: true }
);

export const RentalRequest = mongoose.model('RentalRequest', rentalRequestSchema);
