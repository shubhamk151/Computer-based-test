import { useEffect, useState } from "react";

export default function Timer() {
  const [time, setTime] = useState(3600);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <div>{time}</div>;
}
