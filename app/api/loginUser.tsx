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

  // returned data will contain user, session, weakPassword, all of which could be null

  if (error) {
    return { error };
  } else {
    if (!data.user && !data.session) {
      return {
        error: {
          message: "There was an error signing you in!  Please try again!",
        },
      };
    } else {
      return { data };
    }
  }
};

export default LoginUser;
