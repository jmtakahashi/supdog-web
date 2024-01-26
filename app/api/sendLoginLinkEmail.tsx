import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

const SendLoginLinkEmail = async (emailAddress: string) => {
  let { data, error } = await supabase.auth.resetPasswordForEmail(emailAddress);

  if (error) {
    return { error };
  }

  return { data };
};

export default SendLoginLinkEmail;
