"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { normalizeSearch } from "@/components/ui/command";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/search-input";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/utils";
import { glossary, sectionById, type GlossaryTerm } from "@/content";

const columns: DataTableColumn<GlossaryTerm>[] = [
  {
    id: "term",
    header: "Termo",
    cell: (row) => <span className="font-semibold text-ink">{row.term}</span>,
    sortValue: (row) => row.term,
    className: "align-top whitespace-nowrap",
  },
  {
    id: "definition",
    header: "Definição",
    cell: (row) => <span className="text-ink-soft">{row.definition}</span>,
    className: "align-top min-w-64",
  },
  {
    id: "section",
    header: "Seção",
    cell: (row) => <Badge>{sectionById[row.section]?.title ?? row.section}</Badge>,
    sortValue: (row) => sectionById[row.section]?.order ?? 0,
    className: "align-top",
  },
];

export type GlossaryTableProps = {
  pageSize?: number;
  className?: string;
};

export function GlossaryTable({ pageSize = 12, className }: GlossaryTableProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const rows =
    terms.length === 0
      ? glossary
      : glossary.filter((entry) => {
          const haystack = normalizeSearch(`${entry.term} ${entry.definition}`);
          return terms.every((term) => haystack.includes(term));
        });

  function search(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <section id="glossario" aria-labelledby="glossario-titulo" className={cn("flex scroll-mt-24 flex-col gap-6", className)}>
      <div className="flex flex-col gap-3">
        <SectionTitle id="glossario-titulo" index="glossário">
          Termos do catálogo
        </SectionTitle>
        <p className="max-w-measure text-lead text-ink-soft">Cada termo sublinhado nos conceitos está aqui, com uma definição curta.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          size="sm"
          value={query}
          onValueChange={search}
          placeholder="Buscar termo ou definição"
          aria-label="Buscar no glossário"
          className="min-w-0 flex-[1_1_16rem] sm:max-w-sm"
        />
        <p aria-live="polite" className="ml-auto font-mono text-mono-xs text-ink-muted">
          {query ? `${rows.length} de ${glossary.length} termos` : `${glossary.length} termos`}
        </p>
      </div>

      <DataTable
        data={rows}
        columns={columns}
        getRowId={(row) => row.id}
        pageSize={pageSize}
        page={page}
        onPageChange={setPage}
        defaultSort={{ column: "term", direction: "asc" }}
        paginationLabel="Páginas do glossário"
        footer={(range) => (
          <span className="font-mono text-mono-xs text-ink-muted">
            {range.first}–{range.last} de {range.total}
          </span>
        )}
        empty={
          <EmptyState
            headingLevel="h3"
            icon={<SearchX aria-hidden="true" />}
            title="Nenhum termo encontrado"
            description={query ? "Tente outra palavra ou limpe a busca." : "O glossário ainda está sendo escrito."}
            actions={
              query ? (
                <Button variant="secondary" onClick={() => search("")}>
                  Limpar busca
                </Button>
              ) : undefined
            }
          />
        }
      />
    </section>
  );
}
