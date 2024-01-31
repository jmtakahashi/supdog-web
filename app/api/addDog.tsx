import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

type NewDogData = {
  name: string;
  breed?: string;
  birthday?: string;
};

const AddDog = async (dogData: NewDogData) => {
  const supabase = createClientComponentClient();

  // format dogData
  const newDogData: NewDogData = { name: dogData.name };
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
