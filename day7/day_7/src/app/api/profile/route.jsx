import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);
const JWT_SECRET = process.env.JWT_SECRET;

async function getUserFromToken() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const { data: user } = await supabase
      .from("Users")
      .select("id, name, email")
      .eq("id", decoded.id)
      .single();
    return user || decoded;
  } catch (err) {
    console.error("JWT verification failed:", err);
    return null;
  }
}

export async function GET() {
  const user = await getUserFromToken();
  if (!user)
    return new Response(JSON.stringify({ error: "Not authorized" }), {
      status: 401, headers: { "Content-Type": "application/json" }
    });

  return new Response(JSON.stringify({ user }), {
    status: 200, headers: { "Content-Type": "application/json" }
  });
}
