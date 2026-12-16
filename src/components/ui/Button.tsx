import React from "react";
import { cn } from "@/libs/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm hover:shadow-md border border-transparent",
    secondary:
      "bg-primary-soft text-primary-text hover:bg-primary hover:text-primary-foreground border border-primary/25",
    outline:
      "border border-border-strong bg-surface text-foreground hover:border-primary/60 hover:bg-primary-soft hover:text-primary-text",
    ghost: "text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent",
  };

  const sizes = {
    sm: "min-h-10 px-4 py-2 text-sm gap-1.5",
    md: "min-h-11 px-5 py-2.5 text-sm sm:text-base gap-2",
    lg: "min-h-12 px-7 py-3 text-base gap-2.5",
  };

  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
