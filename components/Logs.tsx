"use client";

import React, { useState, useEffect } from "react";

import LogPoop from "@/api/logPoop";

interface LogsProps {
  dogId: string;
}

const Logs: React.FC<LogsProps> = ({ dogId }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [latestLog, setLatestLog] = useState<string | null>(null);
  const [latestIndex, setLatestIndex] = useState<number>(-1);

  const [message, setMessage] = useState<string | null>(null);

  const handleAddItem = async () => {
    const timestamp = new Date().toLocaleString();
    const newLog = `${timestamp} 💩`;

    setLatestLog(newLog);
    setLogs([newLog, ...logs]);
    setLatestIndex(0);

    const res = await LogPoop(dogId, timestamp);

    if (res.error) {
      setMessage(
        "There was an error logging your dog's poop.  Please try again!"
      );
    } else {
      setLatestLog("added to db");
    }
  };

  useEffect(() => {
    const highlightTimeout = setTimeout(() => {
      setLatestLog(null);
      setLatestIndex(-1);
    }, 2000);

    return () => clearTimeout(highlightTimeout);
  }, [latestLog]);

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
    <div>
      <button onClick={handleAddItem}>add log</button>
      {message && <div>message</div>}
      <ul>
        {logs.map((log, index) => (
          <li key={index} style={index === latestIndex ? highlightStyle : {}}>
            {log}
          </li>
        ))}
      </ul>
      {latestLog && <div style={animationStyle}>{latestLog} added!</div>}
    </div>
  );
};

export default Logs;
