// Este archivo configura Nodemailer y envia correos de verificacion por Gmail.

import nodemailer from "nodemailer";

const validateEmailConfig = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Falta configurar EMAIL_USER y EMAIL_PASS en backend/.env");
  }
};

const createTransporter = () => {
  validateEmailConfig();

  return nodemailer.createTransport({
    service: "gmail",
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendEmail = async (to: string, code: string): Promise<void> => {
  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to,
    subject: "Código de verificación para W-Tech_API_GeDavDev",
    text: `Llegó tu código para W-Tech_API_GeDavDev. El código es ${code}`,
  };

  try {
    await createTransporter().sendMail(mailOptions);
    console.log("Correo electrónico enviado");
  } catch (error) {
    console.error("Error al enviar el correo electrónico:", error);
    throw new Error("No se pudo enviar el correo de verificación");
  }
};

export const sendMail = async (
  to: string,
  subject: string,
  html: string,
  attachments: Array<Record<string, unknown>> = [],
) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to,
    subject,
    html,
    attachments,
  };

  try {
    await createTransporter().sendMail(mailOptions);
    return {
      ok: true,
      to,
      subject,
      message: "Correo enviado correctamente",
    };
  } catch (error) {
    console.error("Error al enviar el correo electrónico:", error);
    throw new Error("No se pudo enviar el correo electrónico");
  }
};
