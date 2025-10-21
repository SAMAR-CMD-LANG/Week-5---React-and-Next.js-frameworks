"use client";
import styles from "./signup.module.css";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await signup(form.name, form.email, form.password);
  }

  return (
    <div className={styles.signupContainer}>
      <form onSubmit={handleSubmit} className={styles.regForm}>
        <h2 className={styles.regHeader}>Sign Up</h2>

        <input
          name="name"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className={styles.regInput}
          required
        />
        <br />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={styles.regInput}
          required
        />
        <br />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className={styles.regInput}
          required
        />
        <br />
        <button type="submit" className={styles.regBtn}>
          Sign Up
        </button>
      </form>
    </div>
  );
}
