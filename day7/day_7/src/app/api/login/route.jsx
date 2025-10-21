import { createClient } from "@supabase/supabase-js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (!email || !password)
      return new Response(JSON.stringify({ error: "Email and password required" }), { 
        status: 400, headers: { "Content-Type": "application/json" } 
      });

    const { data, error } = await supabase
      .from("Users")
      .select("id, name, email, password")
      .eq("email", email)
      .single();

    if (error || !data)
      return new Response(JSON.stringify({ error: "Invalid credentials" }), {
        status: 401, headers: { "Content-Type": "application/json" }
      });

    const valid = await bcrypt.compare(password, data.password);
    if (!valid)
      return new Response(JSON.stringify({ error: "Invalid credentials" }), {
        status: 401, headers: { "Content-Type": "application/json" }
      });

    const token = jwt.sign({ id: data.id, email: data.email }, JWT_SECRET, { expiresIn: "7d" });

    cookies().set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return new Response(JSON.stringify({
      message: "Login successful",
      user: { id: data.id, name: data.name, email: data.email }
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500, headers: { "Content-Type": "application/json" }
    });
  }
}
