"use client";

import { useState, useEffect } from "react";

// import RegisterForm from "@/components/RegisterForm";
import LoginForm from "@/components/LoginForm";

export default function Home() {
  const [token, setToken] = useState("");

  // get token from local storage if it exists
  useEffect(() => {
    let token: string | null = localStorage.getItem("token");

    if (token) {
      const parsedToken: string = JSON.parse(token);
      setToken(parsedToken);
    }
  }, []);

  return <>{!token ? <LoginForm /> : "sup"}</>;
}
