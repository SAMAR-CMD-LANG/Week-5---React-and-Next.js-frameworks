"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
  const { token } = useAuth();

  return (
    <div className="title1">
      <h1>Welcome to Samar's Homepage</h1>

      {!token ? (
        <div className="link">
          <Link href="/signup">Go to Signup page</Link>
          <br />
          <Link href="/login">Go to Login page</Link>
        </div>
      ) : (
        <div className="link">
          <Link href="/dashboard">Go to Dashboard page</Link>
        </div>
      )}
    </div>
  );
}
