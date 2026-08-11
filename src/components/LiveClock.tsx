"use client";

import { useEffect, useState } from "react";

export default function LiveClock() {
  const [timeStr, setTimeStr] = useState<string>("DHAKA / 00:00:00 GMT+6");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Dhaka",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      };
      const formattedStr = now.toLocaleTimeString("en-US", options);
      setTimeStr(`DHAKA / ${formattedStr} GMT+6`);
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="font-mono text-[11px] text-[#d0c6af] uppercase tracking-widest">
      {timeStr}
    </span>
  );
}
