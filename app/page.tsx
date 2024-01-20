"use client";

import { useState, useEffect } from "react";

import LoginForm from "@/components/LoginForm";

import Logs from "@/components/Logs";

import LogoutUser from "@/api/logoutUser";
import Dogs from "@/components/Dogs";
import { Dog } from "@/api/getDogs";

export default function Home() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  //{ dogId: string }
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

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

  const handleLogout = async (e: any) => {
    e.preventDefault();

    const res = await LogoutUser();

    if (res.loggedOut) {
      localStorage.removeItem("token");

      setToken("");
      setUsername("");
    }
  };

  return (
    <>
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
        <LoginForm setToken={setToken} setUsername={setUsername} />
      )}
    </>
  );
}
