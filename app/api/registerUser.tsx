import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

type NewUserData = {
  username: string;
  password: string;
  email: string;
};

const RegisterUser = async (newUserData: NewUserData) => {
  const username: string = newUserData.username;

  // signup user
  let { data, error } = await supabase.auth.signUp({
    email: newUserData.email,
    password: newUserData.password,
  });

  // handle signup error
  if (error) {
    return { error };
  }

  // signup returns {data: {session, user} || error}
  const token: string = data?.session?.access_token || "";
  const id: string = data?.user?.id || "";

  // on signup success...
  if (data) {
    // update user with metadata
    const { data, error } = await supabase.auth.updateUser({
      data: { username },
    });

    // handle update error
    if (error) {
      return { error };
    }

    // on update success...
    if (data) {
      // add username to public users table
      const { data, error } = await supabase
        .from("users")
        .insert([{ id, username }])
        .select();

      // handle add username error
      if (error) {
        return { error };
      }

      // on add username success...
      if (data) {
        // return success to page
        return { data: { token, username } };
      }
    }
  }
};

export default RegisterUser;
