"use client";

import { useState, useEffect } from "react";

import LoginForm from "@/components/LoginForm";

export default function Home() {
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
        </>
      ) : (
        <LoginForm setToken={setToken} setUsername={setUsername} />
      )}
    </>
  );
}
