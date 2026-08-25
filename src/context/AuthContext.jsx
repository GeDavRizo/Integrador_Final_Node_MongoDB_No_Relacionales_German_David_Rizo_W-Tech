/*
  Descripción: Archivo fuente del proyecto AuthContext.
  Funciones:
    - Componente React AuthProvider.
    - useAuth
    - Componente React AuthContext.
  Requiere:
    - React
*/

// AuthContext guarda el usuario actual y simula login/registro.
// Los datos se guardan en localStorage para mantener la sesión al recargar.

import { createContext, useContext, useState, useEffect } from "react";
import { BASE_URL } from "../utils";

const AuthContext = createContext();

const parseStoredValue = (value, fallback) => {
  if (!value) return fallback;
  try {
    return JSON.parse(value);
  } catch (error) {
    console.warn("AuthContext: invalid localStorage data, resetting", error);
    return fallback;
  }
};

const request = async (path, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const validationError = data.errors?.[0]?.msg;
    throw new Error(
      validationError || data.msg || data.message || "Error en la API",
    );
  }

  return data;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("wtech-user");
    return localStorage.getItem("wtech-token")
      ? parseStoredValue(saved, null)
      : null;
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem("wtech-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("wtech-user");
    }
  }, [user]);

  useEffect(() => {
    const token = localStorage.getItem("wtech-token");
    if (!token) return;

    const loadProfile = async () => {
      try {
        const data = await request("/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(data.data);
      } catch (err) {
        localStorage.removeItem("wtech-token");
        setUser(null);
      }
    };

    loadProfile();
  }, []);

  const register = async (email, password, username) => {
    setIsLoading(true);
    setError(null);

    try {
      if (!email || !password || !username) {
        throw new Error("Todos los campos son requeridos");
      }

      if (password.length < 6) {
        throw new Error("La contraseña debe tener al menos 6 caracteres");
      }

      const data = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name: username, email, password }),
      });

      setIsLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
      throw err;
    }
  };

  const verify = async (email, verificationCode) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await request("/auth/verify", {
        method: "PATCH",
        body: JSON.stringify({ email, verificationCode }),
      });

      localStorage.setItem("wtech-token", data.token);
      setUser(data.usuario);
      setIsLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
      throw err;
    }
  };

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      if (!email || !password) {
        throw new Error("Email y contraseña son requeridos");
      }

      const data = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("wtech-token", data.token);
      const profileData = await request("/auth/profile", {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      setUser(profileData.data);
      setIsLoading(false);
      return profileData.data;
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
      throw err;
    }
  };

  const updateProfile = async (profileData) => {
    if (!user?.id) {
      throw new Error("No se encontró el usuario autenticado");
    }

    const token = localStorage.getItem("wtech-token");
    const data = await request(`/users/${user.id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(profileData),
    });

    setUser(data.data);
    return data.data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("wtech-token");
    setError(null);
  };

  const updateUser = (updates) => {
    setUser((prev) => {
      const next = { ...(prev || {}), ...updates };
      return next;
    });
  };

  const value = {
    user,
    isLoading,
    error,
    register,
    verify,
    login,
    logout,
    updateUser,
    updateProfile,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de AuthProvider");
  }
  return context;
}
