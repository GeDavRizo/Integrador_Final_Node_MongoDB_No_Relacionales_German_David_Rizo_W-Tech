// Este archivo contiene la logica de negocio para registrar, autenticar y consultar usuarios.

import bcrypt from "bcryptjs";

import User from "../models/User";
import { generateJWT } from "../helpers/generateJWT";

export const registerUserService = async (payload: any) => {
  const { name, email, password, role } = payload;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || "user",
  });

  const token = await generateJWT({
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

export const loginUserService = async (payload: any) => {
  const { email, password } = payload;

  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    throw new Error("Invalid credentials");
  }

  const token = await generateJWT({
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

export const getProfileService = async (payload: any) => {
  if (!payload?.id) {
    return null;
  }

  return await User.findById(payload.id).select("-password");
};
