import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

import Image from "next/image";

import LoginForm from "@/app/components/LoginForm";
import DogsAndLogs from "@/app/components/DogsAndLogs";

export default async function Home() {
  const cookieStore = cookies();

  const supabase = createServerComponentClient({
    cookies: () => cookieStore,
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <main>{user ? <DogsAndLogs /> : <LoginForm />}</main>;
}
