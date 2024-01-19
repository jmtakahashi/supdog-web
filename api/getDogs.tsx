import {
  createClient,
  PostgrestError,
  PostgrestResponse,
} from "@supabase/supabase-js";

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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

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
