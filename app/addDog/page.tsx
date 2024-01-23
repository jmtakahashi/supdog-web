"use client";

import { useContext } from "react";

import { redirect } from "next/navigation";
import Link from "next/link";

import AddDogForm from "@/components/AddDogForm";

// context
import { AuthContext } from "../auth-provider";

export default function AddDog() {
  // context provider
  const [context, setContext] = useContext(AuthContext);
  const { token, username } = context;

  console.log(token);

  return (
    <main>
      {token ? (
        <>
          <h1>Add a New Dog for {username}</h1>
          <AddDogForm />
          <Link href="/">Back to Home</Link>
        </>
      ) : (
        redirect("/")
      )}
    </main>
  );
}
