const mongoose = require('mongoose');

const SubscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  category: {
    type: String,
    enum: ['Renforcement', 'Endurance', 'Bien-être', 'Arts Martiaux'],
    required: true
  },
  level: {
    type: String,
    enum: ['starter', 'pro', 'elite'],
    required: true
  },
  price: Number, 
  currency: { type: String, default: 'EUR' },
  stripePaymentIntentId: String,
  status: {
    type: String,
    enum: ['pending', 'active', 'cancelled'],
    default: 'pending'
  },
  startDate: { type: Date, default: Date.now },
  endDate: Date 
});

module.exports = mongoose.model('Subscription', SubscriptionSchema);