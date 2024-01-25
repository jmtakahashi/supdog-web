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
  // format dogData
  const newDogData: DogData = { name: dogData.name };
  if (dogData.breed) newDogData.breed = dogData.breed;
  if (dogData.birthday) newDogData.birthday = dogData.birthday;

  const { data, error } = await supabase
    .from("dogs")
    .insert([newDogData])
    .select();

  if (error) {
    return { error };
  }

  return { data };
};

export default AddDog;
