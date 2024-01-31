"use client";

import { useContext } from "react";

import Link from "next/link";
import Image from "next/image";

import LogoutButton from "@/app/components/LogoutButton";

// context
import { AuthContext } from "@/app/auth-provider";

export default function Header() {
  const [context, setContext] = useContext(AuthContext);
  const { token, username } = context;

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

          <LogoutButton />
        </header>
      ) : null}
    </>
  );
}
