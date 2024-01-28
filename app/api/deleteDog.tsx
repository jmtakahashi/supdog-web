import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
const supabase = createClientComponentClient();

const DeleteDog = async (id: string) => {
  const { error } = await supabase.from("dogs").delete().eq("id", id);

  if (error) {
    return { error };
  }
};

export default DeleteDog;
