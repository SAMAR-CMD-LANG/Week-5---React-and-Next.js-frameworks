import { createClient } from "@supabase/supabase-js";
import bcrypt from "bcryptjs";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    if (!name || !email || !password)
      return new Response(JSON.stringify({ error: "All fields required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });

    const { data: existingUser } = await supabase
      .from("Users")
      .select("id")
      .eq("email", email)
      .single();

    if (existingUser)
      return new Response(JSON.stringify({ error: "User already exists" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
      .from("Users")
      .insert([{ name, email, password: hashedPassword }])
      .select("id, name, email");

    if (error)
      return new Response(JSON.stringify({ error: error.message }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });

    return new Response(
      JSON.stringify({ message: "User registered", user: data[0] }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
