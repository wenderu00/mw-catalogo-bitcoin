import type { Concept, GlossaryTerm } from "./types";
import { fundamentos } from "./fundamentos";
import { comoFunciona } from "./como-funciona";
import { mineracao } from "./mineracao";
import { carteiras } from "./carteiras";
import { evolucao } from "./evolucao";
import { seguranca } from "./seguranca";
import { glossaryFundamentos } from "./glossary/fundamentos";
import { glossaryComoFunciona } from "./glossary/como-funciona";
import { glossaryMineracao } from "./glossary/mineracao";
import { glossaryCarteiras } from "./glossary/carteiras";
import { glossaryEvolucao } from "./glossary/evolucao";
import { glossarySeguranca } from "./glossary/seguranca";

export * from "./types";
export * from "./sections";

export const concepts: Concept[] = [...fundamentos, ...comoFunciona, ...mineracao, ...carteiras, ...evolucao, ...seguranca];

const allTerms: GlossaryTerm[] = [
  ...glossaryFundamentos,
  ...glossaryComoFunciona,
  ...glossaryMineracao,
  ...glossaryCarteiras,
  ...glossaryEvolucao,
  ...glossarySeguranca,
];

/** Termos repetidos entre seções: fica a primeira definição (na ordem das seções). */
export const glossary: GlossaryTerm[] = allTerms
  .filter((t, i) => allTerms.findIndex((o) => o.id === t.id) === i)
  .sort((a, b) => a.term.localeCompare(b.term, "pt-BR"));

export const conceptById = Object.fromEntries(concepts.map((c) => [c.id, c])) as Record<string, Concept>;
export const glossaryById = Object.fromEntries(glossary.map((g) => [g.id, g])) as Record<string, GlossaryTerm>;

export const levelLabel = { iniciante: "Iniciante", intermediario: "Intermediário", avancado: "Avançado" } as const;
