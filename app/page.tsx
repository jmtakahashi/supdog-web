import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

import LoginForm from "@/app/components/LoginForm";
import DogsAndLogs from "@/app/components/DogsAndLogs";

export default async function Home() {
  const cookieStore = cookies();

  const supabase = createServerComponentClient({
    cookies: () => cookieStore,
  });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  return <main>{session ? <DogsAndLogs /> : <LoginForm />}</main>;
}
