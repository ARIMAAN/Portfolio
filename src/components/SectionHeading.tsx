import type { ReactNode } from "react";
import { ScrambleText } from "./ScrambleText";

interface HeadingProps {
  id?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  icon?: ReactNode;
  scramble?: boolean;
  children: string;
}

export function SectionHeading({ id, as: Heading = "h2", className = Heading === "h3" ? undefined : "section-title", icon, scramble = false, children }: HeadingProps) {
  return (
    <Heading id={id} className={className}>
      {icon}
      {scramble ? <ScrambleText text={children} /> : children}
    </Heading>
  );
}
