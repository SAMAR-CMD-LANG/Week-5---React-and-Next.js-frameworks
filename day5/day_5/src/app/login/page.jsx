"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { setToken } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); 
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try { 
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Invalid credentials"); 
      }

     
      setToken(data.token);

      alert(" Login successful!");
      router.push("/dashboard");
    } catch (err) { 
      setError(err.message);
    } finally { 
      setLoading(false);
    }
  }

  return (
    <div className="title" style={{ padding: "30px" }}> 
      <h2>Login Page</h2>

      <form
        onSubmit={handleSubmit}
        className="form"
        style={{ display: "flex", flexDirection: "column", width: "250px", gap: "10px" }} 
      >
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required 
        />

        <input
          type="password" 
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required // 🟢 added
        />

        <button type="submit" disabled={loading}> 
          {loading ? "Logging in..." : "Login"} 
        </button>

        {error && <p className="para" style={{ color: "red" }}>{error}</p>} 
      </form>
    </div>
  );
}
