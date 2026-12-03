"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { normalizeSearch } from "@/components/ui/command";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/ui/reveal";
import { SearchInput } from "@/components/ui/search-input";
import { SectionTitle } from "@/components/ui/section-title";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { concepts, levelLabel, sectionById, type Level, type SectionId } from "@/content";
import { ConceptCard } from "./ConceptCard";

type LevelFilter = Level | "todos";

const levelOptions: { value: LevelFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  ...(Object.keys(levelLabel) as Level[]).map((level) => ({ value: level, label: levelLabel[level] })),
];

export type SectionCatalogProps = {
  sectionId: SectionId;
  onOpen: (id: string) => void;
  /** Inclinação sutil nos cards. */
  tilt?: boolean;
  className?: string;
};

export function SectionCatalog({ sectionId, onOpen, tilt = false, className }: SectionCatalogProps) {
  const section = sectionById[sectionId];
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<LevelFilter>("todos");

  const all = concepts.filter((concept) => concept.section === sectionId);
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const visible = all.filter((concept) => {
    if (level !== "todos" && concept.level !== level) return false;
    if (terms.length === 0) return true;
    const haystack = normalizeSearch(`${concept.title} ${concept.summary}`);
    return terms.every((term) => haystack.includes(term));
  });
  const filtered = query !== "" || level !== "todos";
  const headingId = `${sectionId}-titulo`;

  function clearFilters() {
    setQuery("");
    setLevel("todos");
  }

  if (!section) return null;

  return (
    <section id={sectionId} aria-labelledby={headingId} className={cn("flex scroll-mt-24 flex-col gap-6", className)}>
      <div className="flex flex-col gap-3">
        <SectionTitle index={section.kicker} id={headingId}>
          {section.title}
        </SectionTitle>
        <p className="max-w-measure text-lead text-ink-soft">{section.description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          size="sm"
          value={query}
          onValueChange={setQuery}
          placeholder="Filtrar conceitos"
          aria-label={`Filtrar conceitos de ${section.title}`}
          className="min-w-0 flex-[1_1_16rem] sm:max-w-xs"
        />
        <ToggleGroup
          type="single"
          size="sm"
          aria-label="Filtrar por nível"
          value={level}
          onValueChange={(value) => setLevel((value || "todos") as LevelFilter)}
          className="max-w-full overflow-x-auto"
        >
          {levelOptions.map((option) => (
            <ToggleGroupItem key={option.value} value={option.value}>
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p aria-live="polite" className="ml-auto font-mono text-mono-xs text-ink-muted">
          {filtered ? `${visible.length} de ${all.length} conceitos` : `${all.length} ${all.length === 1 ? "conceito" : "conceitos"}`}
        </p>
      </div>

      {visible.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((concept, index) => (
            <Reveal key={concept.id} as="li" index={Math.min(index, 8)} distance="md" className="h-full">
              <ConceptCard concept={concept} onOpen={onOpen} tilt={tilt} />
            </Reveal>
          ))}
        </ul>
      ) : (
        <EmptyState
          headingLevel="h3"
          icon={<SearchX aria-hidden="true" />}
          title="Nenhum conceito encontrado"
          description={filtered ? "Nada casa com a busca e o nível escolhidos nesta seção." : "Os conceitos desta seção ainda estão sendo escritos."}
          actions={
            filtered ? (
              <Button variant="secondary" onClick={clearFilters}>
                Limpar filtros
              </Button>
            ) : undefined
          }
        />
      )}
    </section>
  );
}
