import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

type NewUserData = {
  password: string;
  email: string;
};

const RegisterUser = async (newUserData: NewUserData) => {
  const supabase = createClientComponentClient();
  // signup user
  let { data, error } = await supabase.auth.signUp({
    email: newUserData.email,
    password: newUserData.password,
    options: {
      emailRedirectTo: `${location.origin}/auth/callback`,
    },
  });

  if (error) {
    return { error };
  }

  return { data };
};

export default RegisterUser;
