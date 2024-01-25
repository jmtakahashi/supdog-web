import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

const DeleteDog = async (id: string) => {
  const { error } = await supabase.from("dogs").delete().eq("id", id);

  if (error) {
    return { error };
  }
};

export default DeleteDog;
