import { createClient } from "@supabase/supabase-js";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";


async function authenticate() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) throw new Error("Unauthorized");
  return jwt.verify(token, JWT_SECRET);
}


export async function GET() {
  try {
    await authenticate();

    const { data, error } = await supabase
      .from("Posts")
      .select("*")
      .order("id", { ascending: false });

    if (error) throw new Error(error.message);

    return Response.json({ posts: data });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 401 });
  }
}


export async function POST(req) {
  try {
    const decoded = await authenticate();
    const { title, body } = await req.json();
    if (!title || !body) throw new Error("Title and content required");

    const { data, error } = await supabase
      .from("Posts")
      .insert([{ title, body, user_id: decoded.id }])
      .select();

    if (error) throw new Error(error.message);

    return Response.json({ post: data[0] });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 401 });
  }
}


export async function PATCH(req) {
  try {
    const decoded = await authenticate();
    const { id, title, body } = await req.json();
    if (!id || !title || !body) throw new Error("All fields required");

    const { data, error } = await supabase
      .from("Posts")
      .update({ title, body })
      .eq("id", id)
      .eq("user_id", decoded.id)
      .select();

    if (error) throw new Error(error.message);

    return Response.json({ post: data[0] });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 401 });
  }
}


export async function DELETE(req) {
  try {
    const decoded = await authenticate();
    const { id } = await req.json();
    if (!id) throw new Error("ID required");

    const { error } = await supabase
      .from("Posts")
      .delete()
      .eq("id", id)
      .eq("user_id", decoded.id);

    if (error) throw new Error(error.message);

    return Response.json({ message: "Post deleted" });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 401 });
  }
}
