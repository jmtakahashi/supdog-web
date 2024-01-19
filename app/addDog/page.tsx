"use client";

import { useState, useEffect } from "react";

import { redirect } from "next/navigation";

import AddDogForm from "@/components/AddDogForm";

export default function AddDog() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    let token: string | null = localStorage.getItem("token");
    let username: string | null = localStorage.getItem("username");

    if (token) {
      const parsedToken: string = JSON.parse(token);
      setToken(parsedToken);
    }
    if (username) {
      const parsedUsername: string = JSON.parse(username);
      setUsername(parsedUsername);
    }
  }, []);

  return (
    <main>
      {token ? (
        <>
          <h1>Add a New Dog for {username}</h1>
          <AddDogForm />
        </>
      ) : (
        redirect("/")
      )}
    </main>
  );
}
