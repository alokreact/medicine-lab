import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "outline" | "ghost";
};

export default function Button({ variant = "solid", className = "", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition " +
    "focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-50";

  const variants: Record<string, string> = {
    solid: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-200 bg-white hover:bg-gray-50",
    ghost: "bg-transparent hover:bg-gray-100",
  };

  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}