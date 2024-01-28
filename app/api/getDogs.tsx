import { PostgrestError, PostgrestResponse } from "@supabase/supabase-js";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

// Assuming your Dog data has an 'id' property
export type Dog = {
  id: string;
  // Add other properties based on your actual data structure
  name: string;
  breed?: string;
  age?: string;
};

type DogsResponse = {
  data?: Dog[];
  error?: PostgrestError;
};

const GetDogs = async (): Promise<DogsResponse> => {
  const { data, error }: PostgrestResponse<Dog> = await supabase
    .from("dogs")
    .select("*");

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
