// Este archivo define el modelo MongoDB de usuarios, roles y verificacion de email.

import mongoose, { Schema, Document } from "mongoose";

import { ROLES } from "../helpers/constants";

export interface IUser extends Document {
  name: string;
  surname?: string;
  age?: number;
  email: string;
  password: string;
  role: "user" | "admin";
  verificationCode?: string; // Código de verificación para la verificación del correo electrónico
  verified: boolean;
  objetivoPrincipal?: string;
  nivelActividad?: string;
  deportes?: string;
  tipoCalzado?: string;
  dispositivosVision?: string;
  ecosistema?: string;
  accesorios?: string;
  marcas?: string;
  osTelefono?: string;
  deportesOtro?: string;
  tipoCalzadoOtro?: string;
  dispositivosVisionOtro?: string;
  ecosistemaOtro?: string;
  accesoriosOtro?: string;
  createdAt: Date; // Fecha de creación del usuario
  updatedAt: Date; // Fecha de última actualización del usuario
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
    },
    surname: { type: String, trim: true },
    age: { type: Number, min: 18, max: 99, validate: Number.isInteger },
    email: {
      type: String,
      required: [true, "El correo es obligatorio"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
    },
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.user,
    },
    verificationCode: {
      type: String,
      default: null,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    objetivoPrincipal: { type: String, default: "" },
    nivelActividad: { type: String, default: "" },
    deportes: { type: String, default: "" },
    tipoCalzado: { type: String, default: "" },
    dispositivosVision: { type: String, default: "" },
    ecosistema: { type: String, default: "" },
    accesorios: { type: String, default: "" },
    marcas: { type: String, default: "" },
    osTelefono: { type: String, default: "" },
    deportesOtro: { type: String, default: "" },
    tipoCalzadoOtro: { type: String, default: "" },
    dispositivosVisionOtro: { type: String, default: "" },
    ecosistemaOtro: { type: String, default: "" },
    accesoriosOtro: { type: String, default: "" },
  },
  {
    timestamps: true,
  },
);

userSchema.methods.toJSON = function () {
  // base de datos no devuelve el password ni el verificationCode, ni el _id, devuelve id en su lugar .json
  const { __v, password, verificationCode, _id, ...user } = this.toObject();
  return { ...user, id: _id };
};

const User = mongoose.model<IUser>("User", userSchema);

export default User;
