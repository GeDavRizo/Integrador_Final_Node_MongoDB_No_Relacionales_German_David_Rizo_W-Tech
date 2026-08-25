// Este archivo contiene la validacion auxiliar de los datos de autenticacion.

export const validateRegister = (payload: any) => {
  return {
    ok: true,
    payload,
    message: "Register validation ready",
  };
};

export const validateLogin = (payload: any) => {
  return {
    ok: true,
    payload,
    message: "Login validation ready",
  };
};
