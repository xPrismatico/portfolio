import { cn } from "@/libs/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export default function Card({ children, className, hoverEffect = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        hoverEffect ? "surface-card-interactive hover:-translate-y-0.5" : "surface-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
