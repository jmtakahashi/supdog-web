import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const SetUsername = async (id: string, username: string) => {
  const supabase = createClientComponentClient();

  // add username to public users table
  const { data, error } = await supabase
    .from("users")
    .insert([{ id, username }])
    .select();

  // data will be an array of users (possible empty) or null
  const addToUsernameTableReturnData = { ...data };

  // handle add username error
  if (error) {
    return { error };
  } else {
    // if data comes back, the array could still be empty
    if (
      !addToUsernameTableReturnData ||
      addToUsernameTableReturnData.length === 0
    ) {
      return {
        error: { message: "An error occured while adding your username!" },
      };
    } else {
      // update user with metadata
      const { data, error } = await supabase.auth.updateUser({
        data: { username },
      });

      // data.user will contain id, email, user_metadata or be null
      const updateUserReturnData = { ...data };

      // handle update error
      if (error) {
        return { error };
      } else {
        if (!updateUserReturnData) {
          return {
            error: {
              message: "An error occured while updating your username!",
            },
          };
        } else {
          // on final success, add our token to the returned object
          return { data };
        }
      }
    }
  }
};

export default SetUsername;
