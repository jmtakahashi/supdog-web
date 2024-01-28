import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

const AddPoop = async (dogId: string, timestamp: string) => {
  // add poop
  const { data, error } = await supabase
    .from("poops")
    .insert([{ dog_id: dogId, timestamp }])
    .select();

  if (error) {
    return { error };
  }
  return { data };
};

export default AddPoop;
