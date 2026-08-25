import { addToCart, clearCart, removeFromCart } from "./cartSlice";
import {
  addRemoteCartItem,
  removeRemoteCartItem,
  updateRemoteCartItem,
} from "../../services/cartService";

const getToken = () => localStorage.getItem("wtech-token");

export const cartSyncMiddleware =
  ({ getState }) =>
  (next) =>
  (action) => {
    const previousItems = getState().cart.cartItems;
    const result = next(action);
    const token = getToken();

    if (!token) return result;

    if (addToCart.match(action)) {
      const productId = action.payload._id;
      if (productId) {
        addRemoteCartItem(token, productId).catch((error) =>
          console.warn("No se pudo sincronizar el carrito:", error.message),
        );
      }
    }

    if (removeFromCart.match(action)) {
      const previousItem = previousItems.find(
        (item) => item.id === action.payload,
      );
      const productId = previousItem?._id;
      if (productId) {
        const currentItem = getState().cart.cartItems.find(
          (item) => item.id === action.payload,
        );
        const syncRequest = currentItem
          ? updateRemoteCartItem(token, productId, currentItem.quantity)
          : removeRemoteCartItem(token, productId);
        syncRequest.catch((error) =>
          console.warn("No se pudo sincronizar el carrito:", error.message),
        );
      }
    }

    if (clearCart.match(action)) {
      previousItems
        .filter((item) => item._id)
        .forEach((item) => {
          removeRemoteCartItem(token, item._id).catch((error) =>
            console.warn("No se pudo sincronizar el carrito:", error.message),
          );
        });
    }

    return result;
  };
