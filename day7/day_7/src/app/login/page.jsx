"use client";
import styles from "./login.module.css";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await login(form.email, form.password);
  }

  return (
    <div className={styles.formContainer}>
      <form
        onSubmit={handleSubmit}
        className={styles.loginForm}
      >
        <h2 className={styles.loginTitle}>Login</h2>

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={styles.input}
          required
        />
          <br />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className={styles.input}
          required
        />
        <br />
        <button
          type="submit"
          className={styles.loginBtn}
        >
          Login
        </button>
      </form>
    </div>
  );
}
