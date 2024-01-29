import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

type UserData = {
  email: string;
  password: string;
};

const LoginUser = async (userData: UserData) => {
  let { data, error } = await supabase.auth.signInWithPassword({
    email: userData.email,
    password: userData.password,
  });

  if (error) {
    return { error };
  }

  // signin returns {data: {session, user} || error}
  const token: string = data?.session?.access_token || "";
  const username = data?.user?.user_metadata.username || "";

  if (data.user) {
    // return success to page
    return { data: { token, username } };
  }
};

export default LoginUser;
