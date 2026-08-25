// Este archivo contiene la logica de negocio para las operaciones de productos.

import Product from "../models/Product";
import Category from "../models/Category";

const resolveCategory = async (category: unknown) => {
  if (typeof category !== "string" || !category.trim()) {
    return category;
  }

  const categoryDocument = await Category.findOne({
    $or: [{ slug: category.trim().toLowerCase() }, { name: category.trim() }],
  });

  return categoryDocument?._id ?? category;
};

const getNextProductId = async () => {
  const lastProduct = await Product.findOne({ id: { $exists: true } })
    .sort({ id: -1 })
    .select("id");

  return (lastProduct?.id ?? 0) + 1;
};

export const getProductsService = async () => {
  return await Product.find().populate("category").sort({ createdAt: -1 });
};

export const getProductByIdService = async (id: string) => {
  return await Product.findById(id).populate("category");
};

export const createProductService = async (payload: any) => {
  const productData = {
    ...payload,
    id: payload.id ?? (await getNextProductId()),
    currency: payload.currency ?? "eTH",
    category: await resolveCategory(payload.category),
  };

  return await Product.create(productData);
};

export const updateProductService = async (id: string, payload: any) => {
  const productData = {
    ...payload,
    ...(payload.category !== undefined
      ? { category: await resolveCategory(payload.category) }
      : {}),
  };

  return await Product.findByIdAndUpdate(id, productData, {
    new: true,
    runValidators: true,
  });
};

export const deleteProductService = async (id: string) => {
  return await Product.findByIdAndDelete(id);
};
