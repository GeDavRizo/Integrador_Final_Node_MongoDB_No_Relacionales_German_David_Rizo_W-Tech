// Este archivo limpia los parametros de consulta antes de utilizarlos en la API.

export const parseQuery = (query: Record<string, string | undefined>) => {
  return Object.fromEntries(
    Object.entries(query).filter(([, value]) => value !== undefined),
  );
};
