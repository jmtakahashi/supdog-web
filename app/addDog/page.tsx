import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import AddDogForm from "@/app/components/AddDogForm";

export const metadata = {
  title: "Add a Dog",
};

export default async function AddDog() {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) redirect("/");

  return (
    <main>
      <AddDogForm />
    </main>
  );
}
