"use client";

import { useState, useContext } from "react";

import LoginForm from "@/app/components/LoginForm";

import Logs from "@/app/components/Logs";

import LogoutUser from "@/app/api/logoutUser";
import Dogs from "@/app/components/Dogs";
import { Dog } from "@/app/api/getDogs";

// context
import { AuthContext } from "./auth-provider";

export default function Home() {
  // context provider
  const [context, setContext] = useContext(AuthContext);
  const { token, username } = context;

  //{ dogId: string }
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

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
    <main>
      {token ? (
        <>
          <h1>Hello {username}</h1>

          <button onClick={(e) => handleLogout(e)}>Logout</button>

          <Dogs setSelectedDog={setSelectedDog} />

          {selectedDog ? (
            <>
              {selectedDog.name}
              <Logs dogId={selectedDog.id} />
            </>
          ) : (
            "no dog selected"
          )}
        </>
      ) : (
        <LoginForm setContext={setContext} />
      )}
    </main>
  );
}
