import mongoose from 'mongoose';

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    images: [{ type: String }],
    college: { type: String, required: true, index: true },
    department: { type: String, required: true },
    lab: { type: String, required: true },
    provider: {
      name: { type: String, default: 'Dr. S. K. Raman' },
      role: { type: String, default: 'Senior Lab Administrator' },
      department: { type: String, default: 'Electrical Engineering' },
      email: { type: String, default: 'labadmin@college.edu.in' },
      phone: { type: String, default: '+91 98765 00000' }
    },
    condition: { type: String, enum: ['Excellent', 'Good', 'Fair'], default: 'Good' },
    availabilityStatus: {
      type: String,
      enum: ['AVAILABLE', 'LIMITED', 'UNAVAILABLE', 'MAINTENANCE'],
      default: 'AVAILABLE',
      index: true
    },
    accessPolicy: {
      type: String,
      enum: ['OPEN', 'PARTNER_ONLY', 'OWN_COLLEGE_ONLY'],
      default: 'OPEN',
      index: true
    },
    allowedColleges: [{ type: String }], // Partner college shortNames
    specifications: { type: Map, of: String },
    rentalPrice: { type: Number, required: true, default: 0 },
    securityDeposit: { type: Number, required: true, default: 0 },
    maxRentalDays: { type: Number, default: 7 },
    quantity: { type: Number, default: 1 },
    availableQuantity: { type: Number, default: 1 },
    location: { type: String, required: true },
    pickupInstructions: { type: String, default: 'Present student ID at lab counter' },
    lastInspection: { type: String, default: 'August 2026' },
    nextInspection: { type: String, default: 'December 2026' },
    isActive: { type: Boolean, default: true },
    createdBy: { type: String, default: 'system' }
  },
  { timestamps: true }
);

equipmentSchema.index({ name: 'text', description: 'text', category: 'text' });

export const Equipment = mongoose.model('Equipment', equipmentSchema);
