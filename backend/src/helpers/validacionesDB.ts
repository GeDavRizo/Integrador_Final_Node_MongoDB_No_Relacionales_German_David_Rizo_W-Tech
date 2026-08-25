// Este archivo valida emails existentes y reenvia codigos de verificacion cuando corresponde.

import User from "../models/User";
import { sendMail } from "../mailer/mailer";

export const existeEmail = async (email: string): Promise<void> => {
  const user = await User.findOne({ email });

  if (!user) {
    return;
  }

  if (user.verified) {
    throw new Error(`El correo ${email} ya está registrado`);
  }

  if (user.verificationCode) {
    await sendMail(
      email,
      "Código de verificación W-Tech",
      `<p>Tu código de verificación es: <strong>${user.verificationCode}</strong></p>`,
    );

    throw new Error(
      `El usuario ya está registrado. Se envió nuevamente el código de verificación a ${email}`,
    );
  }

  throw new Error(
    `El correo ${email} ya está registrado pero no tiene código de verificación`,
  );
};
