'use client'
import { useState, useEffect } from "react";

export default function ChevronPattern({ direction = "right", classes = "" }) {
  const [clipPath, setClipPath] = useState("");

  const getClipPath = () => {
    const width = window.innerWidth;

    if (direction === "right") {
      if (width >= 1024) return "polygon(50% 0%, 100% 50%, 50% 100%, 0% 100%, 50% 50%, 0% 0%)";
      return "polygon(20% 0%, 100% 50%, 20% 100%, 0% 100%, 50% 50%, 0% 0%)";
    } else {
      if (width >= 1024) return "polygon(50% 0%, 100% 0%, 50% 50%, 100% 100%, 50% 100%, 0% 50%)";
      return "polygon(80% 0%, 100% 0%, 50% 50%, 100% 100%, 80% 100%, 0% 50%)";
    }
  };

  useEffect(() => {
    const handleResize = () => setClipPath(getClipPath());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <div className={`absolute ${classes}`} style={{ clipPath }} />;
}
