"use client";
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 


  useEffect(() => {
    try {
      const savedToken = localStorage.getItem("authToken");
      if (savedToken) {
        setToken(savedToken);
      }
    } catch (err) {
      console.error("Error reading auth token:", err);
      setError("Failed to read saved login.");
    } finally {
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    if (token) {
      localStorage.setItem("authToken", token);
    } else {
      localStorage.removeItem("authToken");
    }
  }, [token]);


  function logout() {
    setToken(null);
    setError(null);
  }

  const value = {
    token,
    setToken,
    logout,
    loading,
    error,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  return useContext(AuthContext);
}
