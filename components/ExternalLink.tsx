import { ArrowUpRight } from "lucide-react";

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}
