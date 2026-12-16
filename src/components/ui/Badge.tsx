import { cn } from "@/libs/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline" | "subtle" | "success" | "warning";
}

export default function Badge({ children, className, variant = "default" }: BadgeProps) {
  const styles = {
    default: "bg-primary-soft text-primary-text border border-primary/20",
    outline: "border border-border-strong text-foreground/80 bg-surface",
    subtle: "bg-muted text-muted-foreground border border-border",
    success: "bg-success-soft text-success border border-success/25",
    warning: "bg-warning-soft text-warning border border-warning/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none transition-colors",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
