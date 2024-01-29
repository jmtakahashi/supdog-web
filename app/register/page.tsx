import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export const metadata = {
  title: "Register",
};

import RegisterForm from "@/app/components/RegisterForm";
import { redirect } from "next/navigation";

export default async function Register() {
  const cookieStore = cookies();

  const supabase = createServerComponentClient({
    cookies: () => cookieStore,
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  return <main>{!user && <RegisterForm />}</main>;
}
