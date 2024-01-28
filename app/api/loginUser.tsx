import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

type UserData = {
  email: string;
  password: string;
};

const LoginUser = async (userData: UserData) => {
  let response = await supabase.auth.signInWithPassword({
    email: userData.email,
    password: userData.password,
  });

  if (response.data.user) {
    let userId: string = response.data.user.id;

    let { data: users, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId);

    if (users) {
      return { response, users };
    } else {
      return { error };
    }
  } else {
    return { error: response.error };
  }
};

export default LoginUser;
