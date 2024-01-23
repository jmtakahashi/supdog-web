"use client";

import { useContext } from "react";

import Link from "next/link";

import LogoutUser from "../api/logoutUser";

// context
import { AuthContext } from "../auth-provider";

export default function Header() {
  // context provider
  const [context, setContext] = useContext(AuthContext);
  const { token, username } = context;

  const handleLogout = async (e: any) => {
    e.preventDefault();

    const res = await LogoutUser();

    if (res.loggedOut) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");

      setContext({ token: null, username: null });
    }
  };

  return (
    <header className="flex flex-row">
      <Link href="/">
        <h1>SupDog</h1>
      </Link>

      <h1>Hello {username}</h1>
      <button onClick={(e) => handleLogout(e)}>Logout</button>
    </header>
  );
}
