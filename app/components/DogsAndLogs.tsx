"use client";

import { useState, useEffect, useContext } from "react";

import Logs from "@/app/components/Logs";
import Dogs from "@/app/components/Dogs";

type Dog = {
  id: string;
  name: string;
};

// context
import { AuthContext } from "../auth-provider";

// Define the Dogs component
const DogsAndLogs = () => {
  // context provider
  const [context, setContext] = useContext(AuthContext);
  const { token, username } = context;

  //{ dogId: string }
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

  return (
    <div
      id="mainContent-container"
      className="flex items-center justify-center flex-col"
    >
      <Dogs selectedDog={selectedDog} setSelectedDog={setSelectedDog} />

      {selectedDog ? <Logs dogId={selectedDog.id} /> : null}
    </div>
  );
};

export default DogsAndLogs;
