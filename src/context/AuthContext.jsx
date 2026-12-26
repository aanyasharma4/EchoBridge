import { createContext, useContext, useState } from "react";
import {
  loginUser as apiLogin,
  registerUser as apiRegister,
  getProfile,
} from "../services/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    sessionStorage.getItem("token")
  );
  const [loading, setLoading] = useState(false);

  const login = async (credentials) => {
    const data = await apiLogin(credentials);

    sessionStorage.setItem("token", data.access_token);
    setToken(data.access_token);
    setUser(data.user);

    return data;
  };

  const register = async (userData) => {
    return await apiRegister(userData);
  };

  const logout = () => {
    sessionStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const refreshProfile = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const profile = await getProfile(token);
      setUser(profile);
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}