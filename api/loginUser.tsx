import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

let supabase: any;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

const LoginUser = async (userData: object) => {
  let { data, error } = await supabase.auth.signInWithPassword(userData);

  if (error) {
    return error;
  }

  localStorage.setItem("token", JSON.stringify(data.session.access_token));

  return { data, message: "Successfully logged in!" };
};

export default LoginUser;
