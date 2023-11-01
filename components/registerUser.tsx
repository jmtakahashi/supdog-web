import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

let supabase: any;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

const RegisterUser = async (newUserData: object) => {
  let { data, error } = await supabase.auth.signUp(newUserData);
  if (error) {
    return error;
  }
  return { data, message: "User created!" };
};

export default RegisterUser;
