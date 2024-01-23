import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

const LogoutUser = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error };
  }

  return { loggedOut: true };
};

export default LogoutUser;
