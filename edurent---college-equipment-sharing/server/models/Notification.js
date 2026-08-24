import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: [
        'REQUEST_SUBMITTED',
        'REQUEST_APPROVED',
        'REQUEST_REJECTED',
        'PICKUP_READY',
        'RETURN_REMINDER',
        'REQUEST_CANCELLED',
        'SYSTEM'
      ],
      default: 'SYSTEM'
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    relatedRequest: { type: String },
    relatedEquipment: { type: String },
    isRead: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);
