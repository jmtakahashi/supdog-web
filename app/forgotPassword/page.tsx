import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { cookies } from "next/headers";

import { redirect } from "next/navigation";

import SendLoginLinkEmailForm from "@/app/components/SendLoginLinkEmailForm";

export const metadata = {
  title: "Forgot Password",
};

export default async function ForgotPassword() {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) redirect("/");

  return (
    <main>
      <SendLoginLinkEmailForm />
    </main>
  );
}
