import { supabase } from "@/utils/supabaseClient";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return new Response(
        JSON.stringify({ error: "Name, email, and password are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    
    const { data: existingUser, error: checkError } = await supabase
      .from("Users")
      .select("*")
      .eq("email", email)
      .single();

    if (checkError && checkError.code !== "PGRST116") throw checkError; // ignore "no row found"
    if (existingUser) {
      return new Response(JSON.stringify({ error: "User already exists" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

   
    const { data, error: insertError } = await supabase
      .from("Users")
      .insert([{ name, email, password }]);

    if (insertError) throw insertError;

    return new Response(JSON.stringify({ message: "Signup successful" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Signup failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
