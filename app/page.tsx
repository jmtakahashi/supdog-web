"use client";

import { useState, useEffect, useContext } from "react";

import Image from "next/image";

import Header from "@/app/components/Header";
import LoginForm from "@/app/components/LoginForm";
import Logs from "@/app/components/Logs";
import Dogs from "@/app/components/Dogs";
import { Dog } from "@/app/api/getDogs";

// context
import { AuthContext } from "@/app/auth-provider";

export default function Home() {
  // context provider
  const [context, setContext] = useContext(AuthContext);
  const { token, username } = context;

  const [isLoading, setIsLoading] = useState<boolean>(true);

  //{ dogId: string }
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading ? (
        <main className="min-h-screen flex flex-col justify-center items-center">
          <Image
            priority
            src="/supdog-logo.png"
            alt="SupDog logo"
            width={200}
            height={211}
          />
        </main>
      ) : (
        <>
          {token ? <Header token={token} /> : null}
          <main>
            {token ? (
              <div
                id="mainContent-container"
                className="flex items-center justify-center flex-col"
              >
                <Dogs
                  selectedDog={selectedDog}
                  setSelectedDog={setSelectedDog}
                />

                {selectedDog ? <Logs dogId={selectedDog.id} /> : null}
              </div>
            ) : (
              <LoginForm setContext={setContext} />
            )}
          </main>
        </>
      )}
    </>
  );
}
