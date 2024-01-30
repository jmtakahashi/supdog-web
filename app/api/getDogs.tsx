import { PostgrestError } from "@supabase/supabase-js";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const GetDogs = async () => {
  const supabase = createClientComponentClient();

  const { data, error } = await supabase.from("dogs").select("*");

  if (error) {
    // Create a more accurate error object
    const customError: PostgrestError = {
      details: error.details,
      hint: error.hint,
      code: error.code,
      message: error.message,
    };

    return { error: customError };
  }

  return { data };
};

export default GetDogs;
