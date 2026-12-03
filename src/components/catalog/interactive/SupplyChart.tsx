"use client";

import { Chart, type ChartDatum } from "@/components/ui/chart";
import { CodeComment } from "@/components/ui/code-comment";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const supplyData: ChartDatum[] = [
  { Ano: "2009", oferta: 0 },
  { Ano: "2012", oferta: 10.5 },
  { Ano: "2016", oferta: 15.75 },
  { Ano: "2020", oferta: 18.375 },
  { Ano: "2024", oferta: 19.6875 },
  { Ano: "2028", oferta: 20.34 },
  { Ano: "2032", oferta: 20.67 },
  { Ano: "2036", oferta: 20.84 },
  { Ano: "2140", oferta: 21 },
];

const rewardData: ChartDatum[] = [
  { Era: "2009", recompensa: 50 },
  { Era: "2012", recompensa: 25 },
  { Era: "2016", recompensa: 12.5 },
  { Era: "2020", recompensa: 6.25 },
  { Era: "2024", recompensa: 3.125 },
  { Era: "2028", recompensa: 1.5625 },
  { Era: "2032", recompensa: 0.78125 },
];

export function SupplyChart() {
  return (
    <Tabs defaultValue="oferta">
      <TabsList aria-label="Escolha o gráfico">
        <TabsTrigger value="oferta">Oferta total</TabsTrigger>
        <TabsTrigger value="recompensa">Recompensa por bloco</TabsTrigger>
      </TabsList>
      <TabsContent value="oferta" className="flex flex-col gap-3">
        <Chart
          kind="area"
          title="Oferta acumulada de BTC"
          description="Milhões de BTC emitidos em cada ano de halving. A curva se achata rumo a 21 milhões."
          data={supplyData}
          categoryKey="Ano"
          series={[{ key: "oferta", label: "Oferta (milhões de BTC)" }]}
          unit="mi BTC"
          palette="sequencial"
        />
        <CodeComment>Eixo fora de escala: de 2036 salta para 2140, quando a emissão termina. Valores após 2024 são projeções.</CodeComment>
      </TabsContent>
      <TabsContent value="recompensa" className="flex flex-col gap-3">
        <Chart
          kind="bar"
          title="Recompensa por bloco em cada era"
          description="BTC criados por bloco. O valor cai pela metade a cada 210.000 blocos (~4 anos)."
          data={rewardData}
          categoryKey="Era"
          series={[{ key: "recompensa", label: "Recompensa (BTC por bloco)" }]}
          unit="BTC"
        />
        <CodeComment>Ano de início de cada era; 2028 e 2032 são estimativas.</CodeComment>
      </TabsContent>
    </Tabs>
  );
}
