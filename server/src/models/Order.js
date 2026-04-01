const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true
  },
  username: {
    type: String,
    required: true
  },
  serviceType: {
    type: String,
    required: true,
    enum: ['Followers', 'Reel Views', 'Likes', 'Story Views']
  },
  package: {
    type: String,
    required: true
  },
  contentLink: {
    type: String
  },
  notes: {
    type: String
  },
  paymentScreenshot: {
    type: String
  },
  transactionId: {
    type: String
  },
  status: {
    type: String,
    enum: ['Pending', 'Payment Submitted', 'Approved', 'In Progress', 'Completed', 'Rejected'],
    default: 'Pending'
  },
  adminNotes: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
