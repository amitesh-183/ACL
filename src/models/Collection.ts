import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICollection extends Document {
  title: string;
  slug: string;
  description: string;
  products: mongoose.Types.ObjectId[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CollectionSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    products: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    featured: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const Collection: Model<ICollection> =
  mongoose.models.Collection || mongoose.model<ICollection>('Collection', CollectionSchema);

export default Collection;
