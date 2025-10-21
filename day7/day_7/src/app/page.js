"use client";
import Link from "next/link";

export default function Home() {
  return (
    <main className="main">
      <h1>Welcome to the Next JS Blog</h1>
      <Link href="/signup">Signup</Link> | <Link href="/login">Login</Link>
    </main>
  );
}
