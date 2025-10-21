"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useParams } from "next/navigation";
import styles from "./editPage.module.css";

export default function EditPostPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const params = useParams(); 
  const postId = params.id;    

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [loadingPost, setLoadingPost] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }

    async function fetchPost() {
      try {
        const res = await fetch("/api/posts", { credentials: "include" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch posts");

        const post = data.posts.find((p) => p.id === parseInt(postId));
        if (!post) throw new Error("Post not found");
        if (user && post.user_id !== user.id) throw new Error("Unauthorized");

        setTitle(post.title); 
        setBody(post.body);   
      } catch (err) {
        setError(err.message);
      } finally {
        setLoadingPost(false);
      }
    }

    if (user && postId) fetchPost();
  }, [user, loading, postId, router]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Title and body cannot be empty");
      return;
    }

    try {
      const res = await fetch("/api/posts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: postId, title, body }),
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update post");
      router.push("/posts");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading || loadingPost) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Edit Post</h1>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          required
          className={styles.input}
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Content"
          className={styles.textarea}
          required
        />
        <button type="submit" className={styles.button}>Update</button>
      </form>
    </div>
  );
}
