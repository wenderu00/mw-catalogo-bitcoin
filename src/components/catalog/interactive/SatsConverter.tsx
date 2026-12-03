"use client";

import { ArrowDownUp } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { NumberInput } from "@/components/ui/number-input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const SATS_PER_BTC = 100_000_000;
const MAX_SATS = 21_000_000 * SATS_PER_BTC;

const presets = [
  { id: "1-sat", label: "1 sat", sats: 1 },
  { id: "1000-sats", label: "1.000 sats", sats: 1_000 },
  { id: "0001-btc", label: "0,001 BTC", sats: 100_000 },
  { id: "1-btc", label: "1 BTC", sats: SATS_PER_BTC },
];

const btcFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 8 });
const satsFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });

export function SatsConverter() {
  const [sats, setSats] = useState<number | null>(100_000);
  const btc = sats === null ? null : sats / SATS_PER_BTC;
  const activePreset = presets.find((preset) => preset.sats === sats)?.id ?? "";

  return (
    <Card className="gap-5">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-mono-xs tracking-kicker text-ink-muted uppercase">Exemplos</span>
        <ToggleGroup
          type="single"
          size="sm"
          aria-label="Valores de exemplo"
          value={activePreset}
          onValueChange={(id) => {
            const preset = presets.find((item) => item.id === id);
            if (preset) setSats(preset.sats);
          }}
          className="h-auto flex-wrap"
        >
          {presets.map((preset) => (
            <ToggleGroupItem key={preset.id} value={preset.id} className="h-8">
              {preset.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="grid items-end gap-5 sm:grid-cols-[1fr_auto_1fr]">
        <FormField label="BTC">
          <NumberInput
            value={btc}
            onValueChange={(value) => setSats(value === null ? null : Math.round(value * SATS_PER_BTC))}
            min={0}
            max={MAX_SATS / SATS_PER_BTC}
            step={0.00000001}
            formatOptions={{ minimumFractionDigits: 0, maximumFractionDigits: 8 }}
            decrementLabel="Diminuir 1 sat"
            incrementLabel="Aumentar 1 sat"
          />
        </FormField>
        <ArrowDownUp aria-hidden="true" className="mb-3 size-5 justify-self-center text-ink-muted sm:rotate-90" />
        <FormField label="Satoshis (sats)">
          <NumberInput
            value={sats}
            onValueChange={(value) => setSats(value === null ? null : Math.round(value))}
            min={0}
            max={MAX_SATS}
            step={1}
            formatOptions={{ maximumFractionDigits: 0 }}
            decrementLabel="Diminuir 1 sat"
            incrementLabel="Aumentar 1 sat"
          />
        </FormField>
      </div>
      <p aria-live="polite" className="rounded-control border border-line bg-ground px-4 py-3 font-mono text-mono-sm text-ink [overflow-wrap:anywhere]">
        {sats === null || btc === null ? (
          <span className="text-ink-muted">Digite um valor</span>
        ) : (
          <>
            {btcFormat.format(btc)} BTC <span className="text-ink-muted">=</span>{" "}
            <span className="text-accent-text">{satsFormat.format(sats)} sats</span>
          </>
        )}
      </p>
    </Card>
  );
}
