import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { cookies } from "next/headers";

import SetUsernameForm from "@/app/components/SetUsernameForm";
import LoginForm from "@/app/components/LoginForm";
import DogsAndLogs from "@/app/components/DogsAndLogs";

export default async function Home() {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main>
      {session ? (
        <>
          {user?.user_metadata ? (
            <DogsAndLogs />
          ) : (
            <SetUsernameForm session={session} />
          )}
        </>
      ) : (
        <LoginForm />
      )}
    </main>
  );
}
