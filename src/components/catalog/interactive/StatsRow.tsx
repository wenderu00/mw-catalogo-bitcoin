"use client";

import { Info } from "lucide-react";
import { IconButton } from "@/components/ui/icon-button";
import { StatCard } from "@/components/ui/stat-card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type Stat = { label: string; value: string; detail: string; tip: string };

const stats: Stat[] = [
  {
    label: "Oferta máxima",
    value: "21 mi",
    detail: "BTC, no total",
    tip: "Nunca existirão mais de 21 milhões de BTC. O limite está nas regras de emissão seguidas por todos os nós.",
  },
  {
    label: "Tempo de bloco",
    value: "~10 min",
    detail: "em média",
    tip: "A dificuldade se ajusta para que um novo bloco seja encontrado, em média, a cada 10 minutos.",
  },
  {
    label: "Ajuste de dificuldade",
    value: "2.016",
    detail: "blocos (~2 semanas)",
    tip: "A cada 2.016 blocos a rede recalcula a dificuldade da mineração com base no tempo real gasto.",
  },
  {
    label: "Recompensa atual",
    value: "3,125",
    detail: "BTC por bloco",
    tip: "Valor vigente desde o halving de abril de 2024, no bloco 840.000. Cai pela metade a cada 210.000 blocos.",
  },
  {
    label: "Sats por BTC",
    value: "100 mi",
    detail: "satoshis",
    tip: "1 BTC = 100.000.000 sats. O satoshi é a menor unidade registrada na blockchain.",
  },
];

export function StatsRow() {
  return (
    <TooltipProvider>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            detail={
              <span className="flex items-center justify-between gap-2">
                <span>{stat.detail}</span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <IconButton variant="ghost" size="sm" aria-label={`Sobre: ${stat.label}`}>
                      <Info aria-hidden="true" className="size-4" />
                    </IconButton>
                  </TooltipTrigger>
                  <TooltipContent>{stat.tip}</TooltipContent>
                </Tooltip>
              </span>
            }
          />
        ))}
      </div>
    </TooltipProvider>
  );
}
