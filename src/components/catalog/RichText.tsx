"use client";

import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { glossaryById, type RichText as RichTextValue } from "@/content";

const termPattern = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;

type Segment = { kind: "text"; text: string } | { kind: "term"; id: string; text: string };

export function parseRichText(value: RichTextValue): Segment[] {
  const segments: Segment[] = [];
  let last = 0;
  for (const match of value.matchAll(termPattern)) {
    const index = match.index ?? 0;
    if (index > last) segments.push({ kind: "text", text: value.slice(last, index) });
    const id = match[1].trim();
    const label = match[2]?.trim() || glossaryById[id]?.term || id;
    segments.push(glossaryById[id] ? { kind: "term", id, text: label } : { kind: "text", text: label });
    last = index + match[0].length;
  }
  if (last < value.length) segments.push({ kind: "text", text: value.slice(last) });
  return segments;
}

/** Remove a marcação [[id|texto]] e devolve só o texto visível. */
export function plainText(value: RichTextValue): string {
  return parseRichText(value)
    .map((segment) => segment.text)
    .join("");
}

export type GlossaryTermProps = { id: string; children: ReactNode; className?: string };

export function GlossaryTerm({ id, children, className }: GlossaryTermProps) {
  const entry = glossaryById[id];
  if (!entry) return <>{children}</>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          data-slot="glossary-term"
          aria-label={`${typeof children === "string" ? children : entry.term}: ${entry.definition}`}
          className={cn(
            "inline cursor-help rounded-mark text-inherit underline decoration-ink-muted decoration-dotted decoration-1 underline-offset-4 transition-colors duration-base hover:text-accent-text hover:decoration-accent-line",
            className,
          )}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent className="font-sans text-sm">
        <strong className="font-semibold">{entry.term}</strong>
        {" — "}
        {entry.definition}
      </TooltipContent>
    </Tooltip>
  );
}

export type RichTextProps = {
  value: RichTextValue;
  /** Elemento que envolve o texto. Padrão: span (use "p" para parágrafos). */
  as?: "span" | "p" | "div";
  className?: string;
};

export function RichText({ value, as: Tag = "span", className }: RichTextProps) {
  const segments = parseRichText(value);
  const hasTerms = segments.some((segment) => segment.kind === "term");
  const content = segments.map((segment, index) =>
    segment.kind === "term" ? (
      <GlossaryTerm key={index} id={segment.id}>
        {segment.text}
      </GlossaryTerm>
    ) : (
      <Fragment key={index}>{segment.text}</Fragment>
    ),
  );
  return <Tag className={className}>{hasTerms ? <TooltipProvider>{content}</TooltipProvider> : content}</Tag>;
}
