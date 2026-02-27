import React from "react";

export default function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-[11px] ${className}`}>
      {children}
    </span>
  );
}