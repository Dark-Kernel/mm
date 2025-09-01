import { supabase } from "@/lib/supabaseClient";


export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { sql } = req.body;

  try {
    const { data, error } = await supabase.rpc("exec_sql", { query: sql });
    if (error) throw error;
    console.log(data, error)
    return res.status(200).json({ data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

