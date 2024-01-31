import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const DeleteDog = async (id: string) => {
  const supabase = createClientComponentClient();

  const { error } = await supabase.from("dogs").delete().eq("id", id);

  if (error) {
    return { error };
  }
};

export default DeleteDog;
