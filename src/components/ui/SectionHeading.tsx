import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</span>
      <h2 className={`display-title mt-5 ${align === "center" ? "mx-auto" : ""}`}>{title}</h2>
      {description ? <p className="mt-5 text-base leading-7 text-ink/65 sm:text-lg">{description}</p> : null}
    </div>
  );
}



