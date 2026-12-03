import type { LucideIcon } from "lucide-react";

export type SectionId =
  | "fundamentos"
  | "como-funciona"
  | "mineracao"
  | "carteiras"
  | "evolucao"
  | "seguranca";

export type Level = "iniciante" | "intermediario" | "avancado";

export type Section = {
  id: SectionId;
  order: number;
  title: string;
  kicker: string;
  description: string;
  icon: LucideIcon;
};

/**
 * Texto rico mínimo: strings comuns. Para ligar um termo ao glossário use
 * [[id-do-termo|texto visível]] ou [[id-do-termo]] (o texto vira o termo do glossário).
 * Ex.: "Cada bloco aponta para o [[hash|hash]] do anterior."
 */
export type RichText = string;

export type Concept = {
  /** kebab-case, único no catálogo inteiro */
  id: string;
  section: SectionId;
  title: string;
  level: Level;
  icon: LucideIcon;
  /** 1–2 frases, aparece no card. Máx. ~160 caracteres. */
  summary: string;
  /** 2–5 parágrafos curtos, didáticos, com analogias. */
  body: RichText[];
  /** 1–2 frases: por que o leitor deve se importar. */
  whyItMatters: string;
  /** 2–4 perguntas de aprofundamento (Accordion). */
  deepDive: { question: string; answer: RichText }[];
  /** 2–5 fatos curtos (DescriptionList). */
  facts: { term: string; value: string }[];
  /** ids de outros conceitos relacionados (de qualquer seção) */
  related?: string[];
  /** nota técnica opcional (Collapsible), pode conter código/valores exatos */
  technicalNote?: string;
};

export type GlossaryTerm = {
  /** kebab-case, único */
  id: string;
  term: string;
  /** definição curta, 1 frase, usada no Tooltip e no glossário */
  definition: string;
  section: SectionId;
};
