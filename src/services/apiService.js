import { BASE_URL } from "../utils";

const request = async (path, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.msg || "Error en W-Tech_API_GeDavDev");
  }

  return data;
};

export const sendContactMessage = (formData) =>
  request("/contact", {
    method: "POST",
    body: JSON.stringify(formData),
  });

export const createApiOrder = (order, token) =>
  request("/orders", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(order),
  });

export const getApiOrders = (token) =>
  request("/orders", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getAdminOverview = (token) =>
  request("/users/admin/overview", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const createIssue = (issue, token) =>
  request("/issues", {
    method: "POST",
    headers: { "x-token": token },
    body: JSON.stringify(issue),
  });
