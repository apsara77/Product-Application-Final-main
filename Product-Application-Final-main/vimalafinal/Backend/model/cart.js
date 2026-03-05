const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user', // match your user collection name
    required: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'product', // match your product collection name
    required: true
  }
});

module.exports = mongoose.model('cart', cartSchema);
