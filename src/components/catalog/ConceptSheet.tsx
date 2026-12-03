"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Link2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { DescriptionList } from "@/components/ui/description-list";
import { IconButton } from "@/components/ui/icon-button";
import { IconTile } from "@/components/ui/icon-tile";
import { Kicker } from "@/components/ui/kicker";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import { conceptById, levelLabel, sectionById, type Concept } from "@/content";
import { RichText } from "./RichText";
import { conceptHash, levelTone, scrollToAnchor, sectionCategory } from "./shared";

export type ConceptSheetProps = {
  conceptId: string | null;
  onOpenChange: (open: boolean) => void;
  /** Troca o conceito aberto (usado por "Relacionados"). */
  onNavigate: (id: string) => void;
};

function BlockHeading({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={id} className="font-mono text-mono-xs font-medium tracking-kicker text-ink-muted uppercase">
      {children}
    </h3>
  );
}

export function ConceptSheet({ conceptId, onOpenChange, onNavigate }: ConceptSheetProps) {
  const concept = conceptId ? conceptById[conceptId] : undefined;
  const contentRef = useRef<HTMLDivElement>(null);
  const [technicalOpen, setTechnicalOpen] = useState(false);
  const [shownId, setShownId] = useState(conceptId);

  // Ao trocar de conceito, a nota técnica volta fechada (ajuste de estado durante o render).
  if (shownId !== conceptId) {
    setShownId(conceptId);
    setTechnicalOpen(false);
  }

  // Ao trocar de conceito, o painel volta ao topo.
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [conceptId]);

  function leaveTo(anchor: string | null) {
    onOpenChange(false);
    scrollToAnchor(anchor);
  }

  async function copyLink() {
    if (!concept) return;
    const url = `${window.location.origin}${window.location.pathname}${conceptHash(concept.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copiado", description: concept.title, tone: "success" });
    } catch {
      toast({ title: "Não foi possível copiar o link", description: url, tone: "danger" });
    }
  }

  const section = concept ? sectionById[concept.section] : undefined;
  const related = (concept?.related ?? [])
    .map((id) => conceptById[id])
    .filter((item): item is Concept => item !== undefined && item.id !== concept?.id);
  const Icon = concept?.icon;

  return (
    <Sheet open={Boolean(concept)} onOpenChange={onOpenChange}>
      <SheetContent ref={contentRef} side="right" className="w-[calc(100vw-1.5rem)] max-w-xl gap-6 sm:p-8">
        {concept && section && Icon && (
          <>
            <SheetHeader className="gap-4 pr-20">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href="#"
                      onClick={(event) => {
                        event.preventDefault();
                        leaveTo(null);
                      }}
                    >
                      Catálogo
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator>›</BreadcrumbSeparator>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href={`#${section.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        leaveTo(section.id);
                      }}
                    >
                      {section.title}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator>›</BreadcrumbSeparator>
                  <BreadcrumbItem>
                    <BreadcrumbPage>{concept.title}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <div className="flex items-center gap-3">
                <IconTile category={sectionCategory(concept.section)}>
                  <Icon />
                </IconTile>
                <div className="flex flex-col gap-1">
                  <Kicker className="text-mono-xs">{section.title}</Kicker>
                  <Badge tone={levelTone[concept.level]}>{levelLabel[concept.level]}</Badge>
                </div>
              </div>
              <SheetTitle>{concept.title}</SheetTitle>
              <SheetDescription>{concept.summary}</SheetDescription>
            </SheetHeader>

            <IconButton aria-label="Copiar link" title="Copiar link" size="sm" onClick={copyLink} className="absolute top-4 right-14 enabled:hover:bg-band">
              <Link2 aria-hidden="true" />
            </IconButton>

            <div className="flex max-w-measure flex-col gap-4 text-ink">
              {concept.body.map((paragraph, index) => (
                <RichText key={index} as="p" value={paragraph} />
              ))}
            </div>

            <Alert tone="info" title="Por que importa">
              {concept.whyItMatters}
            </Alert>

            {concept.facts.length > 0 && (
              <>
                <Separator />
                <section className="flex flex-col gap-3" aria-labelledby="concept-facts">
                  <BlockHeading id="concept-facts">Em resumo</BlockHeading>
                  <DescriptionList orientation="horizontal" items={concept.facts.map((fact) => ({ term: fact.term, description: fact.value }))} />
                </section>
              </>
            )}

            {concept.deepDive.length > 0 && (
              <>
                <Separator />
                <section className="flex flex-col gap-1" aria-labelledby="concept-deepdive">
                  <BlockHeading id="concept-deepdive">Aprofundar</BlockHeading>
                  <Accordion key={concept.id} type="single" collapsible>
                    {concept.deepDive.map((item, index) => (
                      <AccordionItem key={index} value={String(index)}>
                        <AccordionTrigger>{item.question}</AccordionTrigger>
                        <AccordionContent>
                          <RichText as="p" value={item.answer} />
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </section>
              </>
            )}

            {concept.technicalNote && (
              <>
                <Separator />
                <Collapsible open={technicalOpen} onOpenChange={setTechnicalOpen} className="flex flex-col gap-3">
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-fit px-2 [&[data-state=open]>svg]:rotate-180">
                      Nota técnica
                      <ChevronDown aria-hidden="true" className="transition-transform duration-base" />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <pre className="overflow-x-auto rounded-control border border-line bg-band p-4 font-mono text-mono-xs whitespace-pre-wrap text-ink-soft">
                      {concept.technicalNote}
                    </pre>
                  </CollapsibleContent>
                </Collapsible>
              </>
            )}

            {related.length > 0 && (
              <>
                <Separator />
                <nav className="flex flex-col gap-3" aria-labelledby="concept-related">
                  <BlockHeading id="concept-related">Relacionados</BlockHeading>
                  <ul className="flex flex-wrap gap-2">
                    {related.map((item) => {
                      const RelatedIcon = item.icon;
                      return (
                        <li key={item.id}>
                          <Button variant="secondary" size="sm" onClick={() => onNavigate(item.id)}>
                            <RelatedIcon aria-hidden="true" />
                            {item.title}
                          </Button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
