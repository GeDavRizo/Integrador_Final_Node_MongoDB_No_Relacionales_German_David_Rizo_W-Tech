// Este archivo contiene la logica de negocio para consultar y actualizar usuarios.

import User from "../models/User";
import { getOrdersService } from "./orders";

export const getUsersService = async () => {
  return await User.find().select("-password").sort({ createdAt: -1 });
};

export const getUsersWithOrdersService = async () => {
  const users = await getUsersService();

  return Promise.all(
    users.map(async (user) => ({
      user,
      orders: await getOrdersService(user._id.toString()),
    })),
  );
};

export const getUserByIdService = async (id: string) => {
  return await User.findById(id).select("-password");
};

export const updateUserService = async (id: string, payload: any) => {
  const allowedFields = [
    "name",
    "surname",
    "age",
    "email",
    "objetivoPrincipal",
    "nivelActividad",
    "deportes",
    "tipoCalzado",
    "dispositivosVision",
    "ecosistema",
    "accesorios",
    "marcas",
    "osTelefono",
    "deportesOtro",
    "tipoCalzadoOtro",
    "dispositivosVisionOtro",
    "ecosistemaOtro",
    "accesoriosOtro",
  ];
  const profileData = Object.fromEntries(
    allowedFields
      .filter((field) => payload[field] !== undefined)
      .map((field) => [field, payload[field]]),
  );

  if (profileData.age !== undefined) {
    const age = Number(profileData.age);
    if (!Number.isInteger(age) || age < 18 || age > 99) {
      throw new Error("La edad debe ser un número entero entre 18 y 99");
    }
    profileData.age = age;
  }

  return await User.findByIdAndUpdate(id, profileData, {
    new: true,
    runValidators: true,
  }).select("-password");
};

export const deleteUserService = async (id: string) => {
  return await User.findByIdAndDelete(id).select("-password");
};
