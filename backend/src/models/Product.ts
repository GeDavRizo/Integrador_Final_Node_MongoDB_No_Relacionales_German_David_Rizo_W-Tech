// Este archivo define el modelo y esquema MongoDB de los productos de W-Tech.

import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  id?: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: mongoose.Types.ObjectId;
  stock: number;
  featured?: boolean;
  currency?: string;
  gradient?: string;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    id: {
      type: Number,
      unique: true,
      sparse: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    currency: {
      type: String,
      default: "eTH",
    },
    gradient: {
      type: String,
      default: "card-grad-1",
    },
  },
  {
    timestamps: true,
  },
);

productSchema.set("toJSON", {
  transform: (_document, product: any) => {
    if (product.category && typeof product.category === "object") {
      product.category = product.category.slug ?? product.category;
    }

    delete product.__v;
    return product;
  },
});

const Product = mongoose.model<IProduct>("Product", productSchema);

export default Product;
