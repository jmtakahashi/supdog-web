"use client";

import { useState, useEffect } from "react";

import LoginForm from "@/components/LoginForm";

export default function Home() {
  const [token, setToken] = useState("");

  useEffect(() => {
    let token: string | null = localStorage.getItem("token");

    if (token) {
      const parsedToken: string = JSON.parse(token);
      setToken(parsedToken);
    }
  }, []);

  return <>{!token ? <LoginForm /> : "sup"}</>;
}
