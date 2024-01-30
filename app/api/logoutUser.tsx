import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const LogoutUser = async () => {
  const supabase = createClientComponentClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error };
  }

  return { loggedOut: true };
};

export default LogoutUser;
