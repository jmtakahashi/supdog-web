import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { cookies } from "next/headers";

export const metadata = {
  title: "Reset Password",
};

import PasswordResetForm from "@/app/components/PasswordResetForm";

export default async function ResetPassword() {
  const cookieStore = cookies();

  const supabase = createServerComponentClient({
    cookies: () => cookieStore,
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log(user);

  return <main>{user && <PasswordResetForm />}</main>;
}
