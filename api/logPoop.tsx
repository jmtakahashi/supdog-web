import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

let supabase: any;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

const LogPoop = async (dogId: string, timestamp: string) => {
  // add poop
  const { data, error } = await supabase
    .from("poops")
    .insert([{ dog_id: dogId, timestamp }])
    .select();

  if (error) {
    return error;
  }
  return data;
};

export default LogPoop;
