import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

type DogData = {
  name: string;
  breed?: string;
  birthday?: string;
};

const AddDog = async (dogData: DogData) => {
  const { data, error } = await supabase
    .from("dogs")
    .insert([
      {
        name: dogData.name,
        breed: dogData.breed,
        birthday: dogData.birthday,
      },
    ])
    .select();

  if (error) {
    return { error };
  }

  return { data };
};

export default AddDog;
