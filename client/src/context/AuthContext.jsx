import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("pavithra_user")) || null
  );

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("pavithra_user", JSON.stringify(userData));
    localStorage.setItem("pavithra_token", token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("pavithra_user");
    localStorage.removeItem("pavithra_token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
