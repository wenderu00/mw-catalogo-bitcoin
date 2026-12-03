"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Timeline, type TimelineItem } from "@/components/ui/timeline";

const milestones: TimelineItem[] = [
  {
    title: "Whitepaper publicado",
    date: "31/10/2008",
    dateTime: "2008-10-31",
    description: "Satoshi Nakamoto divulga “Bitcoin: A Peer-to-Peer Electronic Cash System”.",
  },
  {
    title: "Bloco gênese",
    date: "03/01/2009",
    dateTime: "2009-01-03",
    description: "Traz a manchete do The Times: “Chancellor on brink of second bailout for banks”.",
  },
  {
    title: "Primeira transação",
    date: "12/01/2009",
    dateTime: "2009-01-12",
    description: "Satoshi envia 10 BTC para Hal Finney.",
  },
  {
    title: "Dia da Pizza do Bitcoin",
    date: "22/05/2010",
    dateTime: "2010-05-22",
    description: "10.000 BTC pagam duas pizzas: a primeira compra conhecida com BTC.",
  },
  {
    title: "Bug de overflow corrigido",
    date: "ago/2010",
    dateTime: "2010-08",
    tone: "danger",
    description: "Uma falha criou bilhões de BTC do nada; corrigida em horas, com o bloco inválido descartado.",
  },
  {
    title: "1º halving",
    date: "nov/2012",
    dateTime: "2012-11",
    tone: "warning",
    description: "Recompensa cai de 50 para 25 BTC.",
  },
  {
    title: "2º halving",
    date: "jul/2016",
    dateTime: "2016-07",
    tone: "warning",
    description: "Recompensa cai para 12,5 BTC.",
  },
  {
    title: "SegWit ativado",
    date: "ago/2017",
    dateTime: "2017-08",
    tone: "info",
    description: "Separa as assinaturas dos dados da transação e abre caminho para camadas extras.",
  },
  {
    title: "Lightning na rede principal",
    date: "2018",
    dateTime: "2018",
    tone: "info",
    description: "Primeiras implementações liberadas para pagamentos rápidos fora da cadeia.",
  },
  {
    title: "3º halving",
    date: "mai/2020",
    dateTime: "2020-05",
    tone: "warning",
    description: "Recompensa cai para 6,25 BTC.",
  },
  {
    title: "Taproot ativado",
    date: "nov/2021",
    dateTime: "2021-11",
    tone: "info",
    description: "Assinaturas Schnorr e scripts mais privados e baratos.",
  },
  {
    title: "4º halving",
    date: "abr/2024",
    dateTime: "2024-04",
    tone: "warning",
    description: "Bloco 840.000: recompensa cai para 3,125 BTC.",
  },
];

const INITIAL = 5;

export function HistoryTimeline() {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const items = expanded ? milestones : milestones.slice(0, INITIAL);

  return (
    <Reveal className="flex flex-col gap-5">
      <Timeline id={listId} items={items} aria-label="Marcos da história do Bitcoin" />
      <Button
        variant="secondary"
        size="sm"
        className="w-fit"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded((open) => !open)}
      >
        {expanded ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
        {expanded ? "Mostrar menos" : `Ver todos (${milestones.length})`}
      </Button>
    </Reveal>
  );
}
