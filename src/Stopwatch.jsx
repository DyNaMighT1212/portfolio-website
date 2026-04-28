import React, { useState, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }

    
    return () => clearInterval(timer);

  }, [isRunning]);

  
  const handleStart = () => {
    setTime(0);
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleResume = () => {
    setIsRunning(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Stopwatch</h2>

      <h3>{time} seconds</h3>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop} style={{ marginLeft: "10px" }}>
        Stop
      </button>
      <button onClick={handlePause} style={{ marginLeft: "10px" }}>
        Pause
      </button>
      <button onClick={handleResume} style={{ marginLeft: "10px" }}>
        Resume
      </button>
    </div>
  );
}

export default Stopwatch;