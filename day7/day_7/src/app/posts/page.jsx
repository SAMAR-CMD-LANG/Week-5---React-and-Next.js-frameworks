"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./posts.module.css";

export default function PostsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      async function fetchPosts() {
        try {
          const res = await fetch("/api/posts", { credentials: "include" });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Failed to fetch posts");
          setPosts(data.posts);
        } catch (err) {
          setError(err.message);
        }
      }
      fetchPosts();
    }
  }, [user, loading, router]);

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      const res = await fetch("/api/posts", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete post");
      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <p className={styles.postLoad}>Loading posts...</p>;
  if (error) return <p className={styles.postError}>{error}</p>;

  return (
    <div className={styles.postsContainer}>
      <div className={styles.postPage}>
        <h1 className={styles.postHeader}>Your Posts</h1>
        <Link href="/posts/create" className={styles.createLink}>Create Post</Link>
      </div>

      {posts.length === 0 ? (
        <p>No posts found. Create your first post!</p>
      ) : (
        <ul className={styles.postListContainer}>
          {posts.map((post) => (
            <li key={post.id} className={styles.postList}>
              <div>
                <h2 className={styles.postTitle}>{post.title}</h2>
                <p className={styles.postBody}>{post.body}</p>
              </div>

              {user && post.user_id === user.id && (
                <div className={styles.editBtn}>
                  <Link href={`/posts/edit/${post.id}`} className={styles.editLink}>Edit</Link>
                  <button onClick={() => handleDelete(post.id)} className={styles.deleteBtn}>Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
