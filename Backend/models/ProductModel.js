const mongoose = require("mongoose");

// Brand schema for multiple brand support
const brandSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true
  },
  originalPrice: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  quantity: {
    type: Number,
    default: 0
  }
});

const productSchema = new mongoose.Schema({
  productId: {
    type: String,
    unique: true,
    default: function() {
      return 'PROD' + Date.now() + Math.floor(Math.random() * 1000);
    }
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ""
  },
  category: {
    type: String,
    required: true,
    enum: ['Vegetables', 'Fruits', 'Meat', 'Dairy', 'Spices', 'Grains', 'Beverages', 'Snacks', 'Canned', 'Frozen', 'Bakery', 'Other']
  },
  subCategory: {
    type: String,
    default: ""
  },
  // Legacy single price (for backward compatibility)
  price: {
    type: Number,
    min: 0,
    default: 0
  },
  originalPrice: {
    type: Number,
    default: 0
  },
  // Legacy single unit (for backward compatibility)
  unit: {
    type: String,
    default: ""
  },
  unitValue: {
    type: Number,
    default: 1
  },
  quantity: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    default: ""
  },
  store: {
    type: String,
    default: "Fresh Mart"
  },
  // Legacy single brand (for backward compatibility)
  brand: {
    type: String,
    default: "Generic"
  },
  // New multiple brands support
  brands: [brandSchema],
  defaultBrand: {
    type: String,
    default: ""
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  discount: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  tags: [String],
  keywords: [String],
  nutritionalInfo: {
    calories: Number,
    protein: String,
    carbs: String,
    fat: String
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

// Create indexes for faster search
productSchema.index({ name: 'text', description: 'text', tags: 'text', keywords: 'text' });
productSchema.index({ 'brands.name': 1 });

// Virtual for getting available brands
productSchema.virtual('availableBrands').get(function() {
  if (this.brands && this.brands.length > 0) {
    return this.brands;
  }
  // Return legacy brand as single option
  return [{
    name: this.brand,
    price: this.price,
    unit: this.unit,
    originalPrice: this.originalPrice,
    discount: this.discount,
    isAvailable: this.isAvailable,
    quantity: this.quantity
  }];
});

// Method to get brand by name
productSchema.methods.getBrand = function(brandName) {
  if (this.brands && this.brands.length > 0) {
    const found = this.brands.find(b => b.name === brandName);
    if (found) return found;
    return this.brands[0];
  }
  return {
    name: this.brand,
    price: this.price,
    unit: this.unit,
    originalPrice: this.originalPrice,
    discount: this.discount,
    isAvailable: this.isAvailable,
    quantity: this.quantity
  };
};

// Method to get product price (for backward compatibility)
productSchema.methods.getPrice = function(brandName) {
  if (brandName && this.brands && this.brands.length > 0) {
    const brand = this.brands.find(b => b.name === brandName);
    if (brand) return brand.price;
  }
  if (this.brands && this.brands.length > 0) {
    return this.brands[0].price;
  }
  return this.price;
};

// Method to get product unit (for backward compatibility)
productSchema.methods.getUnit = function(brandName) {
  if (brandName && this.brands && this.brands.length > 0) {
    const brand = this.brands.find(b => b.name === brandName);
    if (brand) return brand.unit;
  }
  if (this.brands && this.brands.length > 0) {
    return this.brands[0].unit;
  }
  return this.unit;
};

module.exports = mongoose.model("Product", productSchema);