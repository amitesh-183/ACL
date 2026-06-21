import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  slug: string;
  description: string;
  images: string[];
  currentPrice: number;
  oldPrice: number;
  discount: number;
  rating: number;
  affiliateUrl: string;
  source: string; // e.g., 'Amazon', 'Flipkart', 'Myntra', 'Ajio', 'Nykaa', 'Croma', 'Reliance Digital'
  categoryId: mongoose.Types.ObjectId;
  brand: string;
  tags: string[];
  featured: boolean;
  active: boolean;
  clickCount: number;
  highlights?: string[];
  pros?: string[];
  cons?: string[];
  specifications?: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    images: { type: [String], required: true },
    currentPrice: { type: Number, required: true },
    oldPrice: { type: Number, required: true },
    discount: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    affiliateUrl: { type: String, required: true },
    source: { type: String, required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    brand: { type: String, required: true },
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
    clickCount: { type: Number, default: 0 },
    highlights: { type: [String], default: [] },
    pros: { type: [String], default: [] },
    cons: { type: [String], default: [] },
    specifications: { type: Map, of: String, default: {} },
  },
  {
    timestamps: true,
  }
);

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
