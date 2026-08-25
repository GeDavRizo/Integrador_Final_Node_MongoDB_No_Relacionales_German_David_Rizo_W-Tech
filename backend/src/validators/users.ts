// Este archivo contiene la validacion auxiliar de los datos de un usuario.

export const validateUser = (payload: any) => {
  return {
    ok: true,
    payload,
    message: "User validation ready",
  };
};
