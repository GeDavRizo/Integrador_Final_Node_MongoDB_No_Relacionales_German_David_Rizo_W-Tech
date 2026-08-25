// Este archivo contiene los controladores para el registro, inicio de sesión, verificación de usuario y obtención del perfil del usuario. Se utilizan varias dependencias como bcryptjs para el hash de contraseñas, jsonwebtoken para la generación de tokens JWT, y nodemailer para el envío de correos electrónicos de verificación. Además, se utiliza randomstring para generar códigos de verificación aleatorios.

import { Request, Response } from "express";
import bcryptjs from "bcryptjs";

import User from "../models/User";
import { ROLES } from "../helpers/constants";
import { generateJWT } from "../helpers/generateJWT";
import { sendEmail } from "../mailer/mailer";

import randomstring from "randomstring";

export const register = async (req: Request, res: Response) => {
  try {
    const nombre = req.body.name ?? req.body.nombre;
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const password = req.body.password;
    const rol =
      email ===
      String(process.env.ADMIN_EMAIL || "")
        .trim()
        .toLowerCase()
        ? ROLES.admin
        : ROLES.user;

    console.log("Datos recibidos:", { nombre, email, rol });

    if (!nombre || !email || !password) {
      return res.status(400).json({
        ok: false,
        msg: "Faltan datos obligatorios",
      });
    }

    const usuarioExiste = await User.findOne({ email });

    if (usuarioExiste) {
      return res.status(400).json({
        ok: false,
        msg: "El email ya está registrado",
      });
    }

    const usuario = new User({
      name: nombre,
      email,
      password,
      role: rol,
    });

    const salt = bcryptjs.genSaltSync();
    usuario.password = bcryptjs.hashSync(password, salt);

    const newCode = randomstring.generate({ length: 6, charset: "numeric" });
    usuario.verificationCode = newCode;

    await usuario.save();
    await sendEmail(email, newCode);

    const token = await generateJWT({
      id: usuario._id.toString(),
      email: usuario.email,
      role: usuario.role,
    });

    return res.status(201).json({
      ok: true,
      msg: "Cuenta creada. Revisa tu correo e ingresa el código de 6 dígitos para verificarla.",
      usuario: {
        id: usuario._id,
        name: usuario.name,
        email: usuario.email,
        role: usuario.role,
        verified: usuario.verified,
      },
    });
  } catch (error: any) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error en el servidor",
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const password = req.body.password;

    const usuario = await User.findOne({ email });

    if (!usuario) {
      res.status(404).json({
        ok: false,
        msg: "No se encontró el email en la base de datos",
      });
      return;
    }

    const validarPassword = bcryptjs.compareSync(password, usuario.password); // comparar la contraseña ingresada con la almacenada en la base de datos

    if (!validarPassword) {
      res.status(401).json({
        //contraseña no válida, no autorizado
        ok: false,
        msg: "La contraseña es incorrecta",
      });
      return;
    }

    if (!usuario.verified) {
      res.status(403).json({
        ok: false,
        msg: "Debes verificar tu correo con el código de 6 dígitos antes de iniciar sesión",
      });
      return;
    }

    const token = await generateJWT({
      // acá se genera el token JWT con la información del usuario y puede logearse
      id: usuario._id.toString(),
      email: usuario.email,
      role: usuario.role,
    });

    res.status(202).json({
      // 202 Accepted
      ok: true,
      msg: "Inicio de sesión exitoso",
      usuario: {
        id: usuario._id,
        name: usuario.name,
        email: usuario.email,
        role: usuario.role,
        verified: usuario.verified,
      },
      token,
    });
    return;
  } catch (error) {
    console.log(error);
    res.status(500).json({
      // 500 Internal Server Error
      ok: false,
      msg: "Error en el servidor",
    });
  }
};

export const verifyUser = async (req: Request, res: Response) => {
  try {
    const { email, verificationCode } = req.body;
    const usuario = await User.findOne({ email });

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        msg: "No se encontró el email en la base de datos",
      });
    }

    if (usuario.verified) {
      return res.status(400).json({
        // 400 mala solicitud
        ok: false,
        msg: "El usuario ya está verificado correctamente",
      });
    }

    if (verificationCode !== usuario.verificationCode) {
      return res.status(401).json({
        // 401 no autorizado
        ok: false,
        msg: "El código ingresado no es correcto",
      });
    }

    const usuarioVerificado = await User.findOneAndUpdate(
      { email },
      { verified: true, $unset: { verificationCode: 1 } },
      { new: true },
    );

    const token = await generateJWT({
      id: usuario._id.toString(),
      email: usuario.email,
      role: usuario.role,
    });

    return res.status(200).json({
      ok: true,
      msg: `Usuario verificado con éxito. ¡Bienvenido ${usuario.name}!`,
      usuario: {
        id: usuarioVerificado?._id,
        name: usuarioVerificado?.name,
        email: usuarioVerificado?.email,
        role: usuarioVerificado?.role,
        verified: usuarioVerificado?.verified,
      },
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error en el servidor",
    });
  }
};

export const profile = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user?.id).select("-password");

    if (!user) {
      return res.status(404).json({
        // 404 no encontrado
        ok: false,
        msg: "Usuario no encontrado",
      });
    }

    return res.status(200).json({
      ok: true,
      data: user,
    });
  } catch (error: any) {
    return res.status(500).json({
      ok: false,
      msg: error.message || "Error al cargar el perfil",
    });
  }
};
