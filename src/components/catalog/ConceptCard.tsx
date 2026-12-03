"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon-tile";
import { Tilt } from "@/components/ui/tilt";
import { cn } from "@/lib/utils";
import { levelLabel, type Concept } from "@/content";
import { levelTone, sectionCategory } from "./shared";

export type ConceptCardProps = {
  concept: Concept;
  onOpen: (id: string) => void;
  /** Inclinação sutil com o mouse (ignorada com movimento reduzido e em toque). */
  tilt?: boolean;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
};

export function ConceptCard({ concept, onOpen, tilt = false, headingLevel = "h3", className }: ConceptCardProps) {
  const Icon = concept.icon;
  const card = (
    <Card interactive className={cn("h-full gap-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <IconTile category={sectionCategory(concept.section)}>
          <Icon />
        </IconTile>
        <Badge tone={levelTone[concept.level]}>{levelLabel[concept.level]}</Badge>
      </div>
      <CardHeader>
        <CardTitle as={headingLevel}>
          <CardAction onClick={() => onOpen(concept.id)} aria-haspopup="dialog">
            {concept.title}
          </CardAction>
        </CardTitle>
        <CardDescription className="text-sm">{concept.summary}</CardDescription>
      </CardHeader>
    </Card>
  );
  return tilt ? <Tilt className="h-full">{card}</Tilt> : card;
}
