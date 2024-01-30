import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

type UserData = {
  email: string;
  password: string;
};

const LoginUser = async (userData: UserData) => {
  const supabase = createClientComponentClient();
  let { data, error } = await supabase.auth.signInWithPassword({
    email: userData.email,
    password: userData.password,
  });

  if (error) {
    return { error };
  }

  return { data };
};

export default LoginUser;
