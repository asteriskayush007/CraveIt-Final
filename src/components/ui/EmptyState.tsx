import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button, buttonStyles } from "./Button";
import { ErrorPotArt } from "./Illustrations";
import { cn } from "@/lib/cn";

interface EmptyProps {
  art: ReactNode;
  title: string;
  text?: string;
  action?: { label: string; to?: string; onClick?: () => void };
  className?: string;
}

export function EmptyState({ art, title, text, action, className }: EmptyProps) {
  return (
    <div className={cn("mx-auto flex max-w-sm flex-col items-center px-4 py-12 text-center", className)}>
      {art}
      <h2 className="mt-6 text-h2">{title}</h2>
      {text && <p className="mt-2 text-muted">{text}</p>}
      {action &&
        (action.to ? (
          <Link to={action.to} className={buttonStyles({ className: "mt-6" })}>
            {action.label}
          </Link>
        ) : (
          <Button onClick={action.onClick} className="mt-6">
            {action.label}
          </Button>
        ))}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message?: string; onRetry: () => void }) {
  return (
    <EmptyState
      art={<ErrorPotArt />}
      title="Kuch ulta pulta ho gaya"
      text={message ?? "Network ne dhokha de diya. Ek baar aur try karo?"}
      action={{ label: "Phir se try karo", onClick: onRetry }}
    />
  );
}
