import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { cookies } from "next/headers";

import SendLoginLinkEmailForm from "@/app/components/SendLoginLinkEmailForm";

export const metadata = {
  title: "Forgot Password",
};

export default async function ForgotPassword() {
  const cookieStore = cookies();

  const supabase = createServerComponentClient({
    cookies: () => cookieStore,
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <main>{!user && <SendLoginLinkEmailForm />}</main>;
}
