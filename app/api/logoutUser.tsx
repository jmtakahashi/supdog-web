import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

const LogoutUser = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error };
  }

  return { loggedOut: true };
};

export default LogoutUser;
