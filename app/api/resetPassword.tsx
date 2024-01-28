import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const ResetPassword = async (password: string) => {
  const supabase = createClientComponentClient();

  const { data, error } = await supabase.auth.updateUser({
    password: password,
  });

  if (error) {
    return { error };
  }

  return { data };
};

export default ResetPassword;
