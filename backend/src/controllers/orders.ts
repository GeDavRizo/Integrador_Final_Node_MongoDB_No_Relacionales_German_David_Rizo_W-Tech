// Este archivo contiene los controladores para consultar y crear ordenes de W-Tech.

import { Request, Response } from "express";
import fs from "node:fs";
import path from "node:path";

import {
  createOrderService,
  getAllOrdersService,
  getOrderByIdService,
  getOrdersService,
  updateOrderStatusService,
} from "../services/orders";
import { sendMail } from "../mailer/mailer";
import { OrderStatus } from "../models/Order";
import { waitUntil } from "@vercel/functions";

const orderStatuses: OrderStatus[] = [
  "pending",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const formatAmount = (value: number) => `${Number(value || 0).toFixed(2)} eTH`;

const buildOrderEmail = (order: any, greeting: string) => {
  const logoCid = "wtech-logo@w-tech";
  const attachments: Array<Record<string, unknown>> = [];
  const logoPath = path.resolve(process.cwd(), "assets/wtech-logo.svg");

  if (fs.existsSync(logoPath)) {
    attachments.push({
      filename: "wtech-logo.svg",
      path: logoPath,
      cid: logoCid,
    });
  }
  const purchaseDate = new Date(order.createdAt || Date.now());
  const date = purchaseDate.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const time = purchaseDate.toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const orderNumber = escapeHtml(order.orderNumber || "Sin número");

  const products = order.items
    .map((item: any) => {
      const imageName = item.image ? path.basename(item.image) : "";
      const imagePath = imageName
        ? path.resolve(process.cwd(), "../public/assets/img", imageName)
        : "";
      const imageCid = `product-${String(item.productId || item.name).replace(/[^a-z0-9]/gi, "-")}-${attachments.length}@w-tech`;
      const hasLocalImage = imagePath && fs.existsSync(imagePath);

      if (hasLocalImage) {
        attachments.push({
          filename: imageName,
          path: imagePath,
          cid: imageCid,
        });
      }

      const image = hasLocalImage
        ? `<img src="cid:${imageCid}" alt="${escapeHtml(item.name)}" width="96" style="display:block;width:96px;height:96px;object-fit:cover;border-radius:8px;" />`
        : `<div style="width:96px;height:96px;background:#eef0f5;border-radius:8px;text-align:center;padding-top:38px;box-sizing:border-box;color:#667085;">W-Tech</div>`;

      return `<tr>
        <td style="padding:16px 8px;vertical-align:top;">${image}</td>
        <td style="padding:16px 8px;vertical-align:top;">
          <strong style="font-size:16px;color:#172033;">${escapeHtml(item.name)}</strong>
          <p style="margin:8px 0;color:#667085;font-size:13px;line-height:1.5;">${escapeHtml(item.description || "Sin descripción disponible")}</p>
          <span style="color:#344054;font-size:13px;">Cantidad: ${escapeHtml(item.quantity)} x ${formatAmount(item.price)}</span>
        </td>
        <td style="padding:16px 8px;vertical-align:top;text-align:right;font-weight:700;color:#172033;">${formatAmount(Number(item.price) * Number(item.quantity))}</td>
      </tr>`;
    })
    .join("");

  const html = `<div style="margin:0;background:#f5f7fb;padding:24px;font-family:Arial,sans-serif;color:#172033;">
    <div style="max-width:680px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <div style="background:#090914;padding:22px 28px;color:#ffffff;">
        <table role="presentation" style="border-collapse:collapse;"><tr>
          <td style="width:54px;height:54px;vertical-align:middle;"><img src="cid:${logoCid}" alt="W-Tech" width="54" height="54" style="display:block;width:54px;height:54px;" /></td>
          <td style="padding-left:12px;vertical-align:middle;">
            <div style="font-size:24px;font-weight:800;letter-spacing:.5px;">W-TECH</div>
            <div style="margin-top:5px;color:#bcb5ee;font-size:13px;">Detalle de compra</div>
          </td>
        </tr></table>
      </div>
      <div style="padding:28px;">
        <p style="font-size:16px;">${greeting}</p>
        <div style="background:#f8f9fc;border-radius:8px;padding:14px 16px;margin:20px 0;">
          <p style="margin:4px 0;"><strong>Número de orden:</strong> ${orderNumber}</p>
          <p style="margin:4px 0;"><strong>Fecha de compra:</strong> ${date}</p>
          <p style="margin:4px 0;"><strong>Hora:</strong> ${time}</p>
        </div>
        <table style="width:100%;border-collapse:collapse;">
          <thead><tr style="border-bottom:1px solid #e5e7eb;">
            <th style="padding:10px 8px;text-align:left;font-size:12px;color:#667085;">PRODUCTO</th>
            <th style="padding:10px 8px;text-align:left;font-size:12px;color:#667085;">DETALLE</th>
            <th style="padding:10px 8px;text-align:right;font-size:12px;color:#667085;">IMPORTE</th>
          </tr></thead>
          <tbody>${products}</tbody>
        </table>
        <div style="border-top:1px solid #e5e7eb;margin-top:12px;padding-top:16px;text-align:right;">
          <p style="margin:6px 0;color:#667085;">Subtotal: ${formatAmount(order.subtotal)}</p>
          <p style="margin:6px 0;color:#667085;">Envío: ${formatAmount(order.shippingCost)}</p>
          <p style="margin:12px 0 0;font-size:20px;font-weight:700;color:#5b43d6;">Total pagado: ${formatAmount(order.total)}</p>
        </div>
        <p style="margin:28px 0 0;color:#667085;font-size:13px;">Gracias por comprar en W-Tech.</p>
      </div>
    </div>
  </div>`;

  return { html, attachments };
};

export const ordersController = {
  getAllAdmin: async (_req: Request, res: Response) => {
    const orders = await getAllOrdersService();

    res.status(200).json({
      ok: true,
      data: orders,
    });
  },

  getAll: async (req: Request, res: Response) => {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        ok: false,
        message: "Usuario no autenticado",
      });
    }

    const orders = await getOrdersService(userId);

    res.status(200).json({
      ok: true,
      data: orders,
    });
  },

  getById: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        ok: false,
        message: "Usuario no autenticado",
      });
    }

    const order = await getOrderByIdService(id, userId);

    res.status(200).json({
      ok: true,
      data: order,
    });
  },

  create: async (req: Request, res: Response) => {
    const order = await createOrderService({
      ...req.body,
      user: req.user?.id,
    });

    const adminEmail = process.env.CONTACT_EMAIL || process.env.EMAIL_USER;
    const customerEmailAddress = order.shippingDetails.email;
    const subject = `Confirmación de pedido ${order.orderNumber || "W-Tech"}`;
    const customerEmailContent = buildOrderEmail(
      order,
      `Hola ${escapeHtml(order.shippingDetails.name)}, recibimos tu pedido correctamente.`,
    );
    console.log("Preparando emails de orden:", {
      customer: customerEmailAddress,
      admin: adminEmail || "no configurado",
      attachments: customerEmailContent.attachments.length,
    });
    res.status(201).json({
      ok: true,
      message: "Pedido creado correctamente",
      data: order,
    });

    const emailJobs = [
      sendMail(
        customerEmailAddress,
        subject,
        customerEmailContent.html,
        customerEmailContent.attachments,
      ),
    ];

    if (adminEmail) {
      const adminEmailContent = buildOrderEmail(
        order,
        `Se recibió una nueva orden de ${escapeHtml(order.shippingDetails.name)} (${escapeHtml(customerEmailAddress)}).`,
      );
      emailJobs.push(
        sendMail(
          adminEmail,
          `Nueva orden ${order.orderNumber || "W-Tech"}`,
          adminEmailContent.html,
          adminEmailContent.attachments,
        ),
      );
    }

    waitUntil(
      Promise.allSettled(emailJobs).then((results) => {
        results.forEach((result, index) => {
          if (result.status === "fulfilled") {
            console.log(
              `Email de orden ${index === 0 ? "al cliente" : "al administrador"} enviado`,
            );
            return;
          }

          console.error("No se pudo enviar un correo de orden:", {
            recipient: index === 0 ? customerEmailAddress : adminEmail,
            error: result.reason,
          });
        });
      }),
    );
  },

  updateStatus: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const { status } = req.body as { status?: string };

    if (!status || !orderStatuses.includes(status as OrderStatus)) {
      res.status(400).json({
        ok: false,
        message: `Estado inválido. Usa: ${orderStatuses.join(", ")}`,
      });
      return;
    }

    const order = await updateOrderStatusService(id, status as OrderStatus);

    if (!order) {
      res.status(404).json({
        ok: false,
        message: "Orden no encontrada",
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: "Estado de la orden actualizado correctamente",
      data: order,
    });
  },
};
