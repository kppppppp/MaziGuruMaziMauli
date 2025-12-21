import { createContext, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(
    localStorage.getItem("admin-token") ? true : false
  );

  const API_BASE = "https://mgmabackend-production.up.railway.app";

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_BASE}/api/admin/login`, {
        email,
        password,
      });

      localStorage.setItem("admin-token", res.data.token);
      setAdmin(true);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        msg: err.response?.data?.msg || "Login failed",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("admin-token");
    setAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
