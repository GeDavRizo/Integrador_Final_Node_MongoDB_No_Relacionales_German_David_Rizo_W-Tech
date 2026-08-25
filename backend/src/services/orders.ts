// Este archivo contiene la logica de negocio para consultar y crear ordenes.

import Order from "../models/Order";
import { OrderStatus } from "../models/Order";

export const getOrdersService = async (userId: string) => {
  return await Order.find({ user: userId })
    .populate("user")
    .populate("items.product")
    .sort({ createdAt: -1 });
};

export const getAllOrdersService = async () => {
  return await Order.find()
    .populate("user")
    .populate("items.product")
    .sort({ createdAt: -1 });
};

export const getOrderByIdService = async (id: string, userId: string) => {
  return await Order.findOne({ _id: id, user: userId })
    .populate("user")
    .populate("items.product");
};

export const createOrderService = async (payload: any) => {
  return await Order.create(payload);
};

export const updateOrderStatusService = async (
  id: string,
  status: OrderStatus,
) => {
  return await Order.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true },
  )
    .populate("user")
    .populate("items.product");
};
