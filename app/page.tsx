"use client";

import { useState, useEffect } from "react";

import LoginForm from "@/components/LoginForm";

import AddDogForm from "@/components/AddDogForm";

export default function Home() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    let token: string | null = localStorage.getItem("token");

    if (token) {
      const parsedToken: string = JSON.parse(token);
      setToken(parsedToken);
    }
  }, []);

  const handleLogout = (e: any): void => {
    e.preventDefault();
    localStorage.removeItem("token");
    setToken("");
    setUsername("");
  };

  return (
    <>
      {token ? (
        <>
          <h1>Hello {username}</h1>
          <button onClick={(e) => handleLogout(e)}>Logout</button>
          <AddDogForm userId={userId} />
        </>
      ) : (
        <LoginForm
          setToken={setToken}
          setUsername={setUsername}
          setUserId={setUserId}
        />
      )}
    </>
  );
}
