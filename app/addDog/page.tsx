import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export const metadata = {
  title: "Add a Dog",
};

import AddDogForm from "@/app/components/AddDogForm";
import { redirect } from "next/navigation";

export default async function AddDog() {
  const cookieStore = cookies();

  const supabase = createServerComponentClient({
    cookies: () => cookieStore,
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  return <main>{user && <AddDogForm />}</main>;
}
