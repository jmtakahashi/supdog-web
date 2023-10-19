'use client'

import React, { useState } from 'react';

const Logs = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [latestLog, setLatestLog] = useState<string | null>(null);

  const handleAddItem = () => {
    const timestamp = new Date().toLocaleString();
    const newLog = `${timestamp} 💩`;

    setLatestLog(newLog);
    setLogs([newLog, ...logs]);
  };

  return (
    <div>
      <button onClick={handleAddItem}>add log</button>
      <ul>
        {logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
      {latestLog && <div className="animation">{latestLog} added!</div>}
    </div>
  );
};

export default Logs;
