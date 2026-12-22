const mongoose = require('mongoose');

const saleItemSchema = new mongoose.Schema(
  {
    sale: { type: mongoose.Schema.Types.ObjectId, ref: 'Sale', required: true },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: function () {
        return !this.isCustom;
      },
      default: null,
    },
    isCustom: { type: Boolean, default: false },
    productName: { type: String, required: true, trim: true },
    sku: {
      type: String,
      required: function () {
        return !this.isCustom;
      },
      default: '',
    },
    quantity: { type: Number, required: true, min: 1 },
    sellingPrice: { type: Number, required: true, min: 0 },
    costPrice: { type: Number, min: 0, default: null },
    purchasePrice: { type: Number, min: 0, default: null },
    discount: { type: Number, default: 0, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

saleItemSchema.pre('save', function (next) {
  if (this.isCustom) {
    if (this.costPrice !== undefined && this.costPrice !== null) {
      this.purchasePrice = this.costPrice;
    } else {
      this.costPrice = null;
      this.purchasePrice = null;
    }
  } else {
    if (this.costPrice === undefined || this.costPrice === null) {
      this.costPrice = this.purchasePrice ?? 0;
    }
    if (this.purchasePrice === undefined || this.purchasePrice === null) {
      this.purchasePrice = this.costPrice ?? 0;
    }
  }
  next();
});

module.exports = mongoose.model('SaleItem', saleItemSchema);
