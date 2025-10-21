"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { token, logout } = useAuth();
  const router = useRouter();


  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  }, [token]);

  if (!token) return null; 

  return (
    <div className="dash">
      <h1>Dashboard</h1>
      <p>Authenticated successfully</p>

      <p>
        Your Token: <strong>{token}</strong>
      </p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}
