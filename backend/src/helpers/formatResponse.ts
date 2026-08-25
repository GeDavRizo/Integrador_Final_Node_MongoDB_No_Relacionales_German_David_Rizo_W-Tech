// Este archivo contiene una funcion para unificar el formato de respuestas de la API.

export const formatResponse = <T>(data: T, message = "Success") => ({
  ok: true,
  message,
  data,
});
