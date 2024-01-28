import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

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
