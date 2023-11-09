"use client";

import { useState, useEffect } from "react";

import LoginForm from "@/components/LoginForm";

import LogoutUser from "@/api/logoutUser";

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
