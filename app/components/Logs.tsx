"use client";

import React, { useState, useEffect } from "react";

import LogPoop from "@/app/api/logPoop";
import GetPoops, { Poop } from "@/app/api/getPoops";

interface LogsProps {
  dogId: string;
}

type NewLog = {
  timestamp: string;
  dog_id: string;
};

const Logs: React.FC<LogsProps> = ({ dogId }) => {
  const [logs, setLogs] = useState<Poop[]>([]);

  const [latestLog, setLatestLog] = useState<Poop | null>(null);
  const [latestIndex, setLatestIndex] = useState<number>(-1);

  const [message, setMessage] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  // function to add a log
  const handleAddItem = async () => {
    const timestamp = new Date().toLocaleString();

    // log our poop before displaying the new poop to the user
    // res.data will be our new log with the id attached
    const res = await LogPoop(dogId, timestamp);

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
    backgroundColor: "brown",
    transition: "border 0.5s ease",
  };

  const animationStyle = {
    color: "blue",
    fontWeight: "bold",
    marginTop: "10px",
  };

  return (
    <div id="logs-container" className="w-full p-6">
      <button
        className="w-full bg-brown-800 hover:bg-brown-900 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-6"
        onClick={handleAddItem}
      >
        Add Log
      </button>

      {latestLog && (
        <div style={animationStyle}>
          <span>💩 added!</span>
        </div>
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
              <span>{log.timestamp}</span>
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
