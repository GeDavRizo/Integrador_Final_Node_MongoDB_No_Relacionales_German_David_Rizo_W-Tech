// Este archivo proporciona un formato comun para las respuestas exitosas de la API.

export const responseHandler = <T>(data: T, message = "Success") => ({
  ok: true,
  message,
  data,
});
