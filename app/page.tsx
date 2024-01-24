"use client";

import { useState, useContext } from "react";

import Header from "@/app/components/Header";
import LoginForm from "@/app/components/LoginForm";
import Logs from "@/app/components/Logs";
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

  return (
    <>
      {token ? <Header token={token} /> : null}
      <main>
        {token ? (
          <div
            id="mainContent-container"
            className="flex items-center justify-center flex-col"
          >
            <Dogs selectedDog={selectedDog} setSelectedDog={setSelectedDog} />

            {selectedDog ? <Logs dogId={selectedDog.id} /> : null}
          </div>
        ) : (
          <LoginForm setContext={setContext} />
        )}
      </main>
    </>
  );
}
