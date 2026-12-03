"use client";

import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";

/** Altura de referência fixa (aproximada). Ajuste aqui ao atualizar a página. */
const REFERENCE_HEIGHT = 977_000;
const CYCLE_START = 840_000;
const CYCLE_END = 1_050_000;
const MINUTES_PER_BLOCK = 10;

const number = new Intl.NumberFormat("pt-BR");
const percentFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

export function HalvingProgress() {
  const done = REFERENCE_HEIGHT - CYCLE_START;
  const total = CYCLE_END - CYCLE_START;
  const remaining = CYCLE_END - REFERENCE_HEIGHT;
  const percent = (done / total) * 100;
  const years = (remaining * MINUTES_PER_BLOCK) / (60 * 24 * 365);

  return (
    <Card className="gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-mono-xs tracking-kicker text-ink-muted uppercase">Ciclo do 5º halving</span>
          <Popover>
            <PopoverTrigger asChild>
              <IconButton variant="ghost" size="sm" aria-label="Sobre estes números">
                <Info aria-hidden="true" className="size-4" />
              </IconButton>
            </PopoverTrigger>
            <PopoverContent className="flex flex-col gap-2 text-sm text-ink-soft">
              <p>
                A altura usada aqui (~{number.format(REFERENCE_HEIGHT)}) é um <strong className="text-ink">valor aproximado e fixo</strong>, gravado na página. Ela não
                acompanha a rede em tempo real.
              </p>
              <p>O tempo restante supõe 10 minutos por bloco, a média que a dificuldade busca manter.</p>
            </PopoverContent>
          </Popover>
        </div>
        <Badge tone="warning" appearance="outline">
          aprox.
        </Badge>
      </div>

      <p className="font-display text-display-md font-extrabold text-ink">{percentFormat.format(percent)}%</p>

      <Progress
        value={done}
        max={total}
        label={`Bloco ~${number.format(REFERENCE_HEIGHT)}`}
        valueText={`${percentFormat.format(percent)}% do ciclo`}
        showValue
      />

      <div className="flex flex-wrap justify-between gap-3 font-mono text-mono-xs text-ink-muted">
        <span>{number.format(CYCLE_START)}</span>
        <span>{number.format(CYCLE_END)}</span>
      </div>

      <p className="text-sm text-ink-soft">
        <span className="font-mono text-mono-sm text-ink">~{number.format(remaining)}</span> blocos restantes (aprox.), cerca de{" "}
        {percentFormat.format(years)} anos. Depois, a recompensa cai de 3,125 para 1,5625 BTC.
      </p>
    </Card>
  );
}
