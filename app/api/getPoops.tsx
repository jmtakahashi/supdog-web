import { PostgrestError, PostgrestResponse } from "@supabase/supabase-js";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

// Assuming your Dog data has an 'id' property
export type Poop = {
  id: string;
  // Add other properties based on your actual data structure
  timestamp: string;
  dog_id: string;
};

type PoopsResponse = {
  data?: Poop[];
  error?: PostgrestError;
};

const GetPoops = async (dogId: string): Promise<PoopsResponse> => {
  const { data, error }: PostgrestResponse<Poop> = await supabase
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
