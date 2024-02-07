"use client";

import { useState, useEffect, createContext } from "react";

export const AuthContext = createContext(
  {} as [any, React.Dispatch<React.SetStateAction<any>>]
);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [context, setContext] = useState(
    {} as [any, React.Dispatch<React.SetStateAction<any>>]
  );

  // get our initial vals from localStorage using useEffect. this only applies on app load!
  useEffect(() => {
    let token: string | null = localStorage.getItem('token') || null;
    let username: string | null = localStorage.getItem('username') || null;

    if (token) {
      const parsedToken: string = JSON.parse(token);
      setContext((prevContext) => ({ ...prevContext, token: parsedToken }));
    }

    if (username && username !== 'undefined') {
      const parsedUsername: string = JSON.parse(username);
      setContext((prevContext) => ({
        ...prevContext,
        username: parsedUsername,
      }));
    }
  }, []);

  return (
    <AuthContext.Provider value={[context, setContext]}>
      {children}
    </AuthContext.Provider>
  );
}
