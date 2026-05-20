import React, { useState, useEffect } from "react";

export default function TimerApp() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [currentDate, setCurrentDate] = useState("");

  // Timer logic
  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  // Date logic
  useEffect(() => {
    const updateDate = () => {
      const today = new Date();
      setCurrentDate(today.toDateString());
    };

    updateDate();
    const interval = setInterval(updateDate, 1000 * 60); // update every minute

    return () => clearInterval(interval);
  }, []);

  // Format time
  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    return [
      hrs.toString().padStart(2, "0"),
      mins.toString().padStart(2, "0"),
      secs.toString().padStart(2, "0"),
    ].join(" : ");
  };

  // Toggle button
  const handleToggle = () => {
    setIsRunning(!isRunning);
  };

  return (
    <div style={styles.container}>
      <h1>Chybe Timer</h1>

      <h2>{formatTime(seconds)}</h2>

      <button onClick={handleToggle} style={styles.button}>
        {isRunning ? "Stop" : "Start"}
      </button>

      <div style={styles.date}>
        <h3>Today's Date</h3>
        <p>{currentDate}</p>
      </div>
    </div>
  );
}

const styles = {
  body: {},

  container: {
    background: "linear-gradient(135deg, #121236, #2d0f63)",
    textAlign: "center",
    margin: "50px auto",
    padding: "40px 30px",
    maxWidth: "420px",
    borderRadius: "28px",
    color: "#f8f8ff",
    fontFamily: "Inter, Roboto, Arial, sans-serif",
    boxShadow: "0 24px 60px rgba(5, 6, 33, 0.35)",
    border: "1px solid rgba(255,255,255,0.08)",
  },

  button: {
    border: "none",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #6f5cff, #88f7ff)",
    color: "#08101f",
    padding: "14px 34px",
    fontSize: "17px",
    fontWeight: 700,
    cursor: "pointer",
    marginTop: "26px",
    transition: "transform 180ms ease, box-shadow 180ms ease",
    boxShadow: "0 14px 30px rgba(0, 0, 0, 0.18)",
  },

  date: {
    marginTop: "32px",
    padding: "18px 22px",
    background: "rgba(255,255,255,0.07)",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "#e7e8ff",
  },
};