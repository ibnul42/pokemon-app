import React from "react";

interface StatusBarProps {
  progress: number; // should be between 0 and 100
}

export default function StatusBar({ progress }: StatusBarProps) {
  // Ensure the progress stays within 0-100
  const safeProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="bg-[#D9D9D9] relative h-1 w-full max-w-sm rounded-full overflow-hidden">
      <div
        className="absolute top-0 left-0 bg-[#30A7D7] h-1 rounded-full transition-all duration-300"
        style={{ width: `${safeProgress}%` }}
      />
    </div>
  );
}
