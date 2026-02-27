import React from "react";

export default function Input({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`h-10 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none
      focus:ring-2 focus:ring-blue-500/30 ${className}`}
      {...props}
    />
  );
}