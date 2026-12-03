"use client";

import { Badge, type BadgeProps } from "@/components/ui/badge";
import { CodeComment } from "@/components/ui/code-comment";
import { DescriptionList } from "@/components/ui/description-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type AddressType = {
  id: string;
  name: string;
  nickname: string;
  prefix: string;
  year: string;
  fee: { label: string; tone: BadgeProps["tone"] };
  note: string;
};

const types: AddressType[] = [
  {
    id: "p2pkh",
    name: "P2PKH",
    nickname: "Legacy",
    prefix: "1…",
    year: "2009",
    fee: { label: "Alta", tone: "danger" },
    note: "O formato original. Ainda funciona, mas ocupa mais espaço no bloco.",
  },
  {
    id: "p2sh",
    name: "P2SH",
    nickname: "Script",
    prefix: "3…",
    year: "2012",
    fee: { label: "Média", tone: "warning" },
    note: "Esconde um script atrás de um hash; comum em multisig e no SegWit compatível.",
  },
  {
    id: "p2wpkh",
    name: "P2WPKH",
    nickname: "SegWit nativo",
    prefix: "bc1q…",
    year: "2017",
    fee: { label: "Baixa", tone: "success" },
    note: "Formato bech32: menos erros de digitação e taxas menores.",
  },
  {
    id: "p2tr",
    name: "P2TR",
    nickname: "Taproot",
    prefix: "bc1p…",
    year: "2021",
    fee: { label: "Baixa", tone: "success" },
    note: "Usa assinaturas Schnorr; gastos complexos parecem pagamentos simples.",
  },
];

export function AddressTypesTabs() {
  return (
    <Tabs defaultValue={types[0]?.id}>
      <TabsList aria-label="Tipos de endereço">
        {types.map((type) => (
          <TabsTrigger key={type.id} value={type.id}>
            {type.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {types.map((type) => (
        <TabsContent key={type.id} value={type.id} className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-display-sm font-extrabold text-ink">{type.nickname}</span>
            <Badge tone="accent" appearance="outline">
              {type.name}
            </Badge>
          </div>
          <DescriptionList
            columns={3}
            items={[
              { term: "Prefixo", description: <span className="font-mono text-mono-sm text-accent-text">{type.prefix}</span> },
              { term: "Desde", description: <span className="font-mono text-mono-sm">{type.year}</span> },
              { term: "Taxa relativa", description: <Badge tone={type.fee.tone}>{type.fee.label}</Badge> },
            ]}
          />
          <p className="text-ink-soft">{type.note}</p>
          <CodeComment>Prefixos ilustrativos; um endereço real é bem mais longo.</CodeComment>
        </TabsContent>
      ))}
    </Tabs>
  );
}
