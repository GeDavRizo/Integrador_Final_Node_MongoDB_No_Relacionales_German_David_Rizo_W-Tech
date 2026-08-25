// Este archivo contiene la logica de negocio para consultar y modificar carritos.

import Cart from "../models/Cart";

export const getCartService = async (userId?: string) => {
  if (!userId) {
    return null;
  }

  return await Cart.findOne({ user: userId }).populate("items.product");
};

export const addToCartService = async (payload: any) => {
  const { userId, productId, quantity = 1 } = payload;

  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({
      user: userId,
      items: [{ product: productId, quantity }],
    });
    return cart;
  }

  const existingItem = cart.items.find(
    (item) => item.product.toString() === productId,
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }

  await cart.save();
  return cart;
};

export const updateCartService = async (payload: any) => {
  const { userId, productId, quantity } = payload;

  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    return null;
  }

  const item = cart.items.find(
    (cartItem) => cartItem.product.toString() === productId,
  );

  if (!item) {
    return null;
  }

  item.quantity = quantity;
  await cart.save();
  return cart;
};

export const removeFromCartService = async (
  productId: string,
  userId?: string,
) => {
  if (!userId) {
    return null;
  }

  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    return null;
  }

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId,
  );
  await cart.save();
  return cart;
};
