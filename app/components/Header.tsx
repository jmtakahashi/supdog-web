"use client";

import { useContext } from "react";

import Link from "next/link";
import Image from "next/image";

import LogoutUser from "@/app/api/logoutUser";

// context
import { AuthContext } from "@/app/auth-provider";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  const [context, setContext] = useContext(AuthContext);
  const { token, username } = context;

  const handleLogout = async (e: any) => {
    e.preventDefault();

    const res = await LogoutUser();

    if (res.loggedOut) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");

      setContext({ token: null, username: null });

      router.refresh();
    }
  };

  return (
    <>
      {token ? (
        <header className="flex justify-between items-center p-6">
          <Link href="/">
            <Image
              priority
              src="/supdog-logo.png"
              alt="SupDog logo"
              width={47}
              height={50}
            />
          </Link>

          <p className="text-white-500 font-semibold">Hello, {username}</p>

          <button
            className="bg-blue-500 hover:bg-blue-700 text-white text-xs py-1 px-2 rounded focus:outline-none focus:shadow-outline"
            onClick={(e) => handleLogout(e)}
          >
            Logout
          </button>
        </header>
      ) : null}
    </>
  );
}
