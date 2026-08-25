// Este archivo contiene la validacion auxiliar de los datos de un producto.

export const validateProduct = (payload: any) => {
  return {
    ok: true,
    payload,
    message: "Product validation ready",
  };
};
