"use client";

import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "ghost";
}

export default function Button({ variant = "solid", className = "", ...props }: ButtonProps) {
  const base = variant === "ghost" ? "btn btn-ghost" : "btn";
  return <button className={`${base} ${className}`} {...props} />;
}
