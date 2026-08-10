import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { authAPI } from "../api/services.js";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("VoltCart_token");
    const savedUser = localStorage.getItem("VoltCart_user");
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      authAPI
        .me()
        .then((res) => {
          setUser(res.data.data);
          localStorage.setItem("VoltCart_user", JSON.stringify(res.data.data));
        })
        .catch(() => {
          localStorage.removeItem("VoltCart_token");
          localStorage.removeItem("VoltCart_user");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const persistSession = (data) => {
    localStorage.setItem("VoltCart_token", data.token);
    localStorage.setItem(
      "VoltCart_user",
      JSON.stringify({ _id: data._id, name: data.name, email: data.email, role: data.role })
    );
    setUser({ _id: data._id, name: data.name, email: data.email, role: data.role });
  };

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    persistSession(res.data.data);
    toast.success(`Welcome back, ${res.data.data.name}!`);
    return res.data.data;
  };

  const register = async (payload) => {
    const res = await authAPI.register(payload);
    persistSession(res.data.data);
    toast.success("Account created successfully!");
    return res.data.data;
  };

const logout = () => {
  localStorage.removeItem("VoltCart_token");
  localStorage.removeItem("VoltCart_user");

  setUser(null);
  toast.success("Logged out successfully");
};
  const updateProfile = async (payload) => {
    const res = await authAPI.updateProfile(payload);
    persistSession(res.data.data);
    toast.success("Profile updated");
    return res.data.data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
