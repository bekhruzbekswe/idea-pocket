import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

export async function handler(event) {
  const { userId } = event.queryStringParameters;
  const { data } = await supabase
    .from("ideas")
    .select("id, text, url, category")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return { statusCode: 200, body: JSON.stringify(data || []) };
}
