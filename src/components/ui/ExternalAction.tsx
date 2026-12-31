import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

export function ExternalAction({
  href,
  children,
  className = "",
  srHint,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  srHint?: string;
}) {
  return (
    <a href={href} className={`inline-flex items-center gap-1.5 ${className}`}>
      <span>{children}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      {srHint ? <span className="sr-only"> ({srHint})</span> : null}
    </a>
  );
}
