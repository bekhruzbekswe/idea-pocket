import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

export async function handler(event) {
  const body = JSON.parse(event.body);
  const { userId, text, category, url } = body;

  // find or create category
  let { data: cat } = await supabase
    .from("categories")
    .select("*")
    .eq("user_id", userId)
    .eq("name", category)
    .single();

  if (!cat) {
    const { data: newCat } = await supabase
      .from("categories")
      .insert([{ user_id: userId, name: category }])
      .select()
      .single();
    cat = newCat;
  }

  await supabase.from("ideas").insert([
    { user_id: userId, category_id: cat.id, category: category, text, url }
  ]);

  return { statusCode: 200, body: JSON.stringify({ success: true }) };
}
