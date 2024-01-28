import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { cookies } from "next/headers";

import { redirect } from "next/navigation";

import PasswordResetForm from "@/app/components/PasswordResetForm";

export const metadata = {
  title: "Reset Password",
};

export default async function ResetPassword() {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  console.log("session: ", session);

  if (!session) redirect("/");

  return (
    <main>
      <PasswordResetForm />
    </main>
  );
}
