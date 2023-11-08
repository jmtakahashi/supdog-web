import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

type DogData = {
  ownerId: string;
  name: string;
  breed: string;
  age: string;
};

const AddDog = async (dogData: DogData) => {
  console.log(dogData);

  const { data, error } = await supabase
    .from("dogs")
    .insert([
      {
        owner_id: dogData.ownerId,
        name: dogData.name,
        breed: dogData.breed,
        age: dogData.age,
      },
    ])
    .select();

  if (error) {
    return { error };
  }

  return { data };
};

export default AddDog;
