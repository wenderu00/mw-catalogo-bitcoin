"use client";

import { Stepper } from "@/components/ui/stepper";
import { concepts, sections } from "@/content";
import { scrollToAnchor } from "./shared";

export type LearningPathProps = {
  /** Índice da etapa destacada como atual (padrão 0: "comece aqui"). */
  current?: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
};

export function LearningPath({ current = 0, orientation = "vertical", className }: LearningPathProps) {
  const ordered = [...sections].sort((a, b) => a.order - b.order);
  const steps = ordered.map((section) => {
    const count = concepts.filter((concept) => concept.section === section.id).length;
    return {
      title: (
        <a
          href={`#${section.id}`}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
            event.preventDefault();
            scrollToAnchor(section.id, 0);
          }}
          className="rounded-mark underline-offset-4 transition-colors duration-base hover:text-accent-text hover:underline"
        >
          {section.title}
        </a>
      ),
      description: (
        <span className="font-mono text-mono-xs">
          {count} {count === 1 ? "conceito" : "conceitos"}
        </span>
      ),
    };
  });

  return <Stepper aria-label="Trilha sugerida" steps={steps} current={current} orientation={orientation} className={className} />;
}
