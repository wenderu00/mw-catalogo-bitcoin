"use client";

import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Stepper } from "@/components/ui/stepper";

const steps = [
  {
    title: "Criar e assinar",
    detail: "A carteira escolhe as moedas (UTXOs), define destino e taxa, e assina com a chave privada. A chave nunca sai da carteira.",
  },
  {
    title: "Transmitir",
    detail: "A transação assinada é enviada a nós da rede, que conferem as regras e a repassam aos vizinhos em segundos.",
  },
  {
    title: "Mempool",
    detail: "Ela espera na fila de transações pendentes. Quem paga mais sats por vbyte tende a sair primeiro.",
  },
  {
    title: "Entrar no bloco",
    detail: "Um minerador inclui a transação no bloco que está montando e, ao encontrar a prova de trabalho, o publica.",
  },
  {
    title: "Confirmações",
    detail: "Cada bloco seguinte soma uma confirmação. Quanto mais confirmações, mais difícil reverter o pagamento.",
  },
];

export function TxLifecycleStepper() {
  const [current, setCurrent] = useState(0);
  const last = steps.length - 1;
  const step = steps[current];

  return (
    <div className="flex flex-col gap-6">
      <Stepper
        aria-label="Vida de uma transação"
        steps={steps.map(({ title }) => ({ title }))}
        current={current}
        onStepChange={setCurrent}
      />
      <Progress value={current + 1} max={steps.length} size="sm" aria-label="Progresso" valueText={`Passo ${current + 1} de ${steps.length}`} />
      <Card className="gap-3 p-5" aria-live="polite">
        <p className="font-mono text-mono-xs tracking-kicker text-ink-muted uppercase">
          Passo {current + 1} de {steps.length}
        </p>
        <p className="font-medium text-ink">{step.title}</p>
        <p className="text-ink-soft">{step.detail}</p>
      </Card>
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent((index) => Math.max(0, index - 1))}>
          <ArrowLeft aria-hidden="true" />
          Anterior
        </Button>
        {current < last ? (
          <Button onClick={() => setCurrent((index) => Math.min(last, index + 1))}>
            Próximo
            <ArrowRight aria-hidden="true" />
          </Button>
        ) : (
          <Button variant="ghost" onClick={() => setCurrent(0)}>
            <RotateCcw aria-hidden="true" />
            Recomeçar
          </Button>
        )}
      </div>
    </div>
  );
}
