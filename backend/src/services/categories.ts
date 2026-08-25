// Este archivo contiene la logica de negocio para las operaciones de categorias.

import Category from "../models/Category";

export const getCategoriesService = async () => {
  return await Category.find().sort({ createdAt: -1 });
};

export const getCategoryByIdService = async (id: string) => {
  return await Category.findById(id);
};

export const createCategoryService = async (payload: any) => {
  const category = await Category.create(payload);
  return category;
};

export const updateCategoryService = async (id: string, payload: any) => {
  return await Category.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
};

export const deleteCategoryService = async (id: string) => {
  return await Category.findByIdAndDelete(id);
};
