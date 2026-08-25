import { BASE_URL } from "../utils";

const request = async (path, token, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || data.msg || "Error al sincronizar el carrito",
    );
  }

  return data.data;
};

export const getRemoteCart = (token) => request("/cart", token);

export const addRemoteCartItem = (token, productId, quantity = 1) =>
  request("/cart/add", token, {
    method: "POST",
    body: JSON.stringify({ productId, quantity }),
  });

export const updateRemoteCartItem = (token, productId, quantity) =>
  request("/cart/update", token, {
    method: "PUT",
    body: JSON.stringify({ productId, quantity }),
  });

export const removeRemoteCartItem = (token, productId) =>
  request(`/cart/remove/${productId}`, token, { method: "DELETE" });
