import { PostgrestError } from "@supabase/supabase-js";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const GetPoops = async (dogId: string) => {
  const supabase = createClientComponentClient();

  const { data, error } = await supabase
    .from("poops")
    .select("*")
    .eq("dog_id", dogId);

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

  return { data: data }; // Explicitly providing the 'data' property
};

export default GetPoops;
