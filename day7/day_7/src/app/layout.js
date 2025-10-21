"use client";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./RootLayout.module.css";

function NavBar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <div className={styles.navLeft}>
        <Link
          href="/"
          className={`${styles.navLink} ${
            pathname === "/" ? styles.activeLink : ""
          }`}
        >
          Home
        </Link>

        {user && (
          <>
            <Link
              href="/profile"
              className={`${styles.navLink} ${
                pathname === "/profile" ? styles.activeLink : ""
              }`}
            >
              Profile
            </Link>
            <Link
              href="/posts"
              className={`${styles.navLink} ${
                pathname.startsWith("/posts") ? styles.activeLink : ""
              }`}
            >
              Posts
            </Link>
          </>
        )}
      </div>

      <div className={styles.navRight}>
        {!user ? (
          <>
            <Link
              href="/login"
              className={`${styles.navLink} ${
                pathname === "/login" ? styles.activeLink : ""
              }`}
            >
              Login
            </Link>
            <Link
              href="/signup"
              className={`${styles.navLink} ${
                pathname === "/signup" ? styles.activeLink : ""
              }`}
            >
              Signup
            </Link>
          </>
        ) : (
          <button onClick={logout} className={styles.logoutBtn}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={styles.body}>
        <AuthProvider>
          <NavBar />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
