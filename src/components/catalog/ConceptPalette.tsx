"use client";

import { BookA } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CommandGroup, CommandSeparator } from "@/components/ui/command";
import { CommandPalette, CommandPaletteItem } from "@/components/ui/command-palette";
import { concepts, levelLabel, sections } from "@/content";
import { levelTone, scrollToAnchor } from "./shared";

export type ConceptPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpen: (id: string) => void;
};

export function ConceptPalette({ open, onOpenChange, onOpen }: ConceptPaletteProps) {
  return (
    <CommandPalette
      open={open}
      onOpenChange={onOpenChange}
      title="Buscar no catálogo"
      placeholder="Buscar conceito ou seção"
      emptyText="Nenhum conceito encontrado"
      listLabel="Conceitos e seções"
    >
      {sections.map((section) => {
        const items = concepts.filter((concept) => concept.section === section.id);
        if (items.length === 0) return null;
        return (
          <CommandGroup key={section.id} heading={section.title}>
            {items.map((concept) => {
              const Icon = concept.icon;
              return (
                <CommandPaletteItem
                  key={concept.id}
                  value={`conceito:${concept.id}`}
                  keywords={[concept.title, concept.summary, section.title, levelLabel[concept.level]]}
                  onSelect={() => onOpen(concept.id)}
                >
                  <Icon aria-hidden="true" className="text-ink-muted" />
                  <span className="min-w-0 flex-1 truncate">{concept.title}</span>
                  <Badge tone={levelTone[concept.level]} className="ml-auto">
                    {levelLabel[concept.level]}
                  </Badge>
                </CommandPaletteItem>
              );
            })}
          </CommandGroup>
        );
      })}

      <CommandSeparator />
      <CommandGroup heading="Ir para seção">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <CommandPaletteItem
              key={section.id}
              value={`secao:${section.id}`}
              keywords={[section.title, section.kicker, "seção"]}
              onSelect={() => scrollToAnchor(section.id)}
            >
              <Icon aria-hidden="true" className="text-ink-muted" />
              <span className="min-w-0 flex-1 truncate">{section.title}</span>
              <span className="ml-auto font-mono text-mono-xs text-ink-muted">{String(section.order).padStart(2, "0")}</span>
            </CommandPaletteItem>
          );
        })}
      </CommandGroup>

      <CommandSeparator />
      <CommandGroup heading="Glossário">
        <CommandPaletteItem value="glossario" keywords={["glossário", "termos", "definições"]} onSelect={() => scrollToAnchor("glossario")}>
          <BookA aria-hidden="true" className="text-ink-muted" />
          <span>Abrir glossário</span>
        </CommandPaletteItem>
      </CommandGroup>
    </CommandPalette>
  );
}
