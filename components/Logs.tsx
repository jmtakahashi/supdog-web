'use client'

import React, { useState, useEffect } from 'react';

const Logs = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [latestLog, setLatestLog] = useState<string | null>(null);
  const [latestIndex, setLatestIndex] = useState<number>(-1);

  const handleAddItem = () => {
    const timestamp = new Date().toLocaleString();
    const newLog = `${timestamp} 💩`;

    setLatestLog(newLog);
    setLogs([newLog, ...logs]);
    setLatestIndex(0);
  };

  useEffect(() => {
    const highlightTimeout = setTimeout(() => {
      setLatestLog(null);
      setLatestIndex(-1);
    }, 2000);

    return () => clearTimeout(highlightTimeout);
  }, [latestLog]);

  const highlightStyle = {
    backgroundColor: 'yellow',
    transition: 'border 0.5s ease',
  };

  const animationStyle = {
    color: 'blue',
    fontWeight: 'bold',
    marginTop: '10px',
  };

  return (
    <div>
      <button onClick={handleAddItem}>add log</button>
      <ul>
        {logs.map((log, index) => (
          <li
           key={index}
           style={index === latestIndex ? highlightStyle : {}}
          >
            {log}
          </li>
        ))}
      </ul>
      {latestLog && <div style={animationStyle}>{latestLog} added!</div>}
    </div>
  );
};

export default Logs;
