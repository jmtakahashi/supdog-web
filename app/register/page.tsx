import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export const metadata = {
  title: "Register",
};

import RegisterForm from "@/app/components/RegisterForm";
import ReturnToMain from "../components/ReturnToMain";

export default async function Register() {
  const cookieStore = cookies();

  const supabase = createServerComponentClient({
    cookies: () => cookieStore,
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <main>{!user ? <RegisterForm /> : <ReturnToMain />}</main>;
}
