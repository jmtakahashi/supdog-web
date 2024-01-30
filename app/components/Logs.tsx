"use client";

import React, { useState, useEffect } from "react";

import AddPoop from "@/app/api/addPoop";
import GetPoops from "@/app/api/getPoops";

import PoopButton from "@/app/components/PoopButton";

export type Poop = {
  id: string;
  timestamp: string;
  dog_id: string;
};

interface LogsProps {
  dogId: string;
}

const Logs: React.FC<LogsProps> = ({ dogId }) => {
  const [logs, setLogs] = useState<Poop[]>([]);

  const [latestLog, setLatestLog] = useState<Poop | null>(null);
  const [latestIndex, setLatestIndex] = useState<number>(-1);

  const [message, setMessage] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  // function to add a log
  const handleAddPoop = async () => {
    const timestamp = new Date().toLocaleString();

    const newPoop = { dog_id: dogId, timestamp };
    // log our poop before displaying the new poop to the user
    // res.data will be our new log with the id attached
    const res = await AddPoop(newPoop);

    if (res.error) {
      setMessage(
        "There was an error logging your dog's poop.  Please try again!"
      );
    } else if (res.data && res.data.length > 0) {
      // setLatestLog("added to db");
      setLatestLog(res.data[0]);
      setLogs([res.data[0], ...logs]);

      setLatestIndex(0);
    }
  };

  // get past poops to display
  useEffect(() => {
    const getPoopsData = async (id: string) => {
      setIsLoading(true);
      try {
        const res = await GetPoops(id);

        // reverse the poop logs data
        const revRes: Poop[] | undefined = res.data?.reverse();

        setLogs(revRes || []); // Use an empty array if re is undefined
      } catch (error: any) {
        console.error("Error fetching poops:", error.message);
      }

      setIsLoading(false);
    };

    getPoopsData(dogId);
  }, [dogId]);

  // use effect for poop logging
  useEffect(() => {
    const highlightTimeout = setTimeout(() => {
      setLatestLog(null);
      setLatestIndex(-1);
    }, 2000);

    return () => clearTimeout(highlightTimeout);
  }, [latestLog]);

  // styles
  const highlightStyle = {
    backgroundColor: "#a18072",
    transition: "border 0.5s ease",
  };

  return (
    <div id="logs-container" className="w-full p-6">
      <PoopButton handleAddPoop={handleAddPoop} />

      {latestLog && (
        <p className="text-xl text-center text-brown-800 font-bold p-2">
          Log Added!
        </p>
      )}

      {message && <div>{message}</div>}

      {!isLoading ? (
        <ul>
          {logs.map((log, index) => (
            <li
              className="mb-2 bg-brown-300 p-2 rounded flex justify-between"
              key={log.id}
              style={index === latestIndex ? highlightStyle : {}}
            >
              <span id="emoji">💩</span>
              <span>{log.timestamp.split(",")[0]}</span>
              <span>{log.timestamp.split(",")[1]}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xl text-center text-brown-900 font-bold p-4">
          Loading poops...
        </p>
      )}
    </div>
  );
};

export default Logs;
