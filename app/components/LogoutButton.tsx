"use client";

import { useContext } from "react";

import { useRouter } from "next/navigation";

import LogoutUser from "@/app/api/logoutUser";

// context
import { AuthContext } from "@/app/auth-provider";

export default function LogoutButton() {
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
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white text-xs py-1 px-2 rounded focus:outline-none focus:shadow-outline"
      onClick={(e) => handleLogout(e)}
    >
      Logout
    </button>
  );
}
