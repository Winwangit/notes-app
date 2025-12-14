import React, { createContext, useContext, useState, ReactNode } from "react";
import Client from "../api/client";
import { User } from "../types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (emailOrUsername: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (data: Partial<User> & { password: string }) => Promise<void>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const login = async (emailOrUsername: string, password: string) => {
    const res = await Client.post<{ user: User; token: string }>("/auth/login", {
      emailOrUsername,
      password,
    });
    setUser(res.data.user);
    setToken(res.data.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const signup = async (data: Partial<User> & { password: string }) => {
    const res = await Client.post<{ user: User; token: string }>("/auth/signup", data);
    setUser(res.data.user);
    setToken(res.data.token);
  };

  const updateUser = (user: User) => setUser(user);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, signup, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
