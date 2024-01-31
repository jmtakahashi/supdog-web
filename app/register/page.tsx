import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import RegisterForm from "@/app/components/RegisterForm";

export const metadata = {
  title: "Register",
};

export default async function Register() {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) redirect("/");

  return (
    <main>
      <RegisterForm />
    </main>
  );
}
