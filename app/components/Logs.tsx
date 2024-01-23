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
      try {
        const res = await GetPoops(id);

        // reverse the poop logs data
        const revRes: Poop[] | undefined = res.data?.reverse();

        setLogs(revRes || []); // Use an empty array if re is undefined
      } catch (error: any) {
        console.error("Error fetching poops:", error.message);
      }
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
    backgroundColor: "yellow",
    transition: "border 0.5s ease",
  };

  const animationStyle = {
    color: "blue",
    fontWeight: "bold",
    marginTop: "10px",
  };

  return (
    <div className="w-full max-w-md p-6">
      <button onClick={handleAddItem}>add log</button>

      {latestLog && <div style={animationStyle}>💩 added!</div>}

      {message && <div>{message}</div>}

      <ul>
        {logs.map((log, index) => (
          <li key={log.id} style={index === latestIndex ? highlightStyle : {}}>
            💩 {log.timestamp}
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Logs;
