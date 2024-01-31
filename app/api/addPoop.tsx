import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

type NewPoopData = {
  dog_id: string;
  timestamp: string;
};

const AddPoop = async (poopData: NewPoopData) => {
  const supabase = createClientComponentClient();

  const { data, error } = await supabase
    .from("poops")
    .insert([poopData])
    .select();

  if (error) {
    return { error };
  }
  return { data };
};

export default AddPoop;
