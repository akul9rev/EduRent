import mongoose from 'mongoose';

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, unique: true, uppercase: true, trim: true },
    logo: { type: String, default: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80' },
    city: { type: String, required: true },
    state: { type: String, required: true },
    address: { type: String, required: true },
    description: { type: String, default: 'Demonstration educational institution partner.' },
    contactEmail: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    partnerColleges: [{ type: String }], // Array of partner college IDs / shortNames
  },
  { timestamps: true }
);

export const College = mongoose.model('College', collegeSchema);
