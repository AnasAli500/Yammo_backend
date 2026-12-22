const mongoose = require('mongoose');

const customItemSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true, trim: true },
    sellingPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    costPrice: { type: Number, min: 0, default: null },
    discount: { type: Number, default: 0, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
    isCustom: { type: Boolean, default: true },
  },
  { _id: true }
);

const saleSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    items: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SaleItem' }],
    // Embedded snapshot of unregistered custom products sold in this sale
    // (mirrored in SaleItem documents for unified querying & populate('items'))
    customItems: { type: [customItemSchema], default: [] },
    subtotal: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
    paid: { type: Number, required: true, min: 0 },
    debt: { type: Number, required: true, min: 0 },
    paymentStatus: { type: String, enum: ['Paid', 'Partial', 'Unpaid'], required: true },
    notes: { type: String, default: '' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

saleSchema.index({ date: -1 });
saleSchema.index({ customer: 1 });

module.exports = mongoose.model('Sale', saleSchema);
