"use client";

import { useEffect, useState } from "react";

/** Live local time in Adelaide. Renders nothing until mounted to avoid a hydration mismatch. */
export default function Clock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-AU", {
      timeZone: "Australia/Adelaide",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setNow(fmt.format(new Date()));
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">{now ?? "--:--"}</span>;
}
