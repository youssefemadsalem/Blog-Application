import { createContext, useContext, useState } from "react";
import api from "../api/axios";

export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null"),
  );

  const register = async (name, email, password) => {
    const res = await api.post("/register", { name, email, password });
    const userData = { ...res.data.user, accessToken: res.data.accessToken };
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const login = async (email, password) => {
    const res = await api.post("/login", { email, password });
    const userData = { ...res.data.user, accessToken: res.data.accessToken };
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
