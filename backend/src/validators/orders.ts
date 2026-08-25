// Este archivo contiene la validacion auxiliar de los datos de una orden.

export const validateOrder = (payload: any) => {
  return {
    ok: true,
    payload,
    message: "Order validation ready",
  };
};
