import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

type NewUserData = {
  username: string;
  password: string;
  email: string;
};

const RegisterUser = async (newUserData: NewUserData) => {
  let response = await supabase.auth.signUp({
    email: newUserData.email,
    password: newUserData.password,
    options: {
      emailRedirectTo: `${location.origin}/auth/callback`,
    },
  });

  if (response.data.user) {
    let userId: string = response.data.user.id;
    let username: string = newUserData.username;

    const { data, error } = await supabase
      .from("users")
      .insert([{ id: userId, username: username }])
      .select();

    if (data) {
      return { response, data };
    } else {
      return { error };
    }
  } else {
    return { error: response.error };
  }
};

export default RegisterUser;
