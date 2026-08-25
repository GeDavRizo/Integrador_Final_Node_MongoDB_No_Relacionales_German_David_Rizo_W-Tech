import { Request, Response } from "express";

import { sendMail } from "../mailer/mailer";
import Contact from "../models/Contact";

export const sendContactMessage = async (req: Request, res: Response) => {
  const { nombre, apellido, email, telefono, asunto, mensaje } = req.body;
  const contactName = `${nombre} ${apellido}`.trim();
  const adminEmail = process.env.CONTACT_EMAIL || process.env.EMAIL_USER;

  if (!adminEmail) {
    return res.status(500).json({
      ok: false,
      message: "No está configurado el correo de contacto del backend",
    });
  }

  const contact = await Contact.create({
    nombre,
    apellido,
    email,
    telefono,
    asunto,
    mensaje,
  });

  await sendMail(
    adminEmail,
    `Nuevo mensaje de contacto: ${asunto}`,
    `<p><strong>Nombre:</strong> ${contactName}</p>
     <p><strong>Email:</strong> ${email}</p>
     <p><strong>Teléfono:</strong> ${telefono}</p>
     <p><strong>Mensaje:</strong> ${mensaje}</p>`,
  );

  await sendMail(
    email,
    "Recibimos tu mensaje en W-Tech",
    `<p>Hola ${contactName},</p>
     <p>Recibimos tu consulta y nos pondremos en contacto pronto.</p>
     <p>Saludos,<br />W-Tech</p>`,
  );

  return res.status(201).json({
    ok: true,
    contact,
    message: "Mensaje enviado correctamente",
  });
};
