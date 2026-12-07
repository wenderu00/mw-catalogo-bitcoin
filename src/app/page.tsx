"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, BookA, Calculator, History, LineChart } from "lucide-react";
import {
  AppShell,
  AppShellBody,
  AppShellHeader,
  AppShellMain,
  AppShellNav,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellSidebar,
} from "@/components/ui/app-shell";
import { Button } from "@/components/ui/button";
import { CommandPaletteTrigger } from "@/components/ui/command-palette";
import { DotField } from "@/components/ui/dot-field";
import { FeatureGrid } from "@/components/ui/feature-grid";
import { Footer } from "@/components/ui/footer";
import { GlitchText } from "@/components/ui/glitch-text";
import { Hero } from "@/components/ui/hero";
import { Kbd } from "@/components/ui/kbd";
import { LogoBlock } from "@/components/ui/logo-block";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { ScrambleText } from "@/components/ui/scramble-text";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SectionTitle } from "@/components/ui/section-title";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  ConceptPalette,
  ConceptSheet,
  GlossaryTable,
  LearningPath,
  SectionCatalog,
  useConceptHash,
} from "@/components/catalog";
import {
  AddressTypesTabs,
  HalvingProgress,
  HistoryTimeline,
  SatsConverter,
  StatsRow,
  SupplyChart,
  TxLifecycleStepper,
} from "@/components/catalog/interactive";
import { concepts, glossary, sections, type SectionId } from "@/content";

/** Um bloco interativo que aprofunda a seção logo acima dele. */
function Showcase({ id, index, title, description, children }: { id: string; index: string; title: string; description: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-6">
      <SectionTitle index={index} size="sm" as="h3">
        {title}
      </SectionTitle>
      <p className="max-w-measure text-ink-soft">{description}</p>
      <Reveal>{children}</Reveal>
    </section>
  );
}

const showcases: Partial<Record<SectionId, ReactNode>> = {
  fundamentos: (
    <>
      <Showcase
        id="emissao"
        index="// na prática"
        title="Quantos bitcoins existem, e quando param de surgir"
        description="A emissão cai pela metade a cada 210.000 blocos. Compare a oferta total com a recompensa paga por bloco em cada era."
      >
        <SupplyChart />
      </Showcase>
      <Showcase
        id="conversor"
        index="// experimente"
        title="De bitcoin para satoshis"
        description="Ninguém precisa comprar um bitcoin inteiro. Veja quantos satoshis cabem em qualquer valor."
      >
        <SatsConverter />
      </Showcase>
    </>
  ),
  "como-funciona": (
    <Showcase
      id="vida-de-uma-transacao"
      index="// passo a passo"
      title="A vida de uma transação"
      description="Do clique em “enviar” até a confirmação: avance pelas etapas para ver o que acontece em cada uma."
    >
      <TxLifecycleStepper />
    </Showcase>
  ),
  mineracao: (
    <Showcase
      id="ciclo-halving"
      index="// agora"
      title="Onde estamos no ciclo de halving"
      description="Cada ciclo dura 210.000 blocos, cerca de quatro anos. A barra mostra uma estimativa do quanto já passou."
    >
      <HalvingProgress />
    </Showcase>
  ),
  carteiras: (
    <Showcase
      id="tipos-de-endereco"
      index="// compare"
      title="Tipos de endereço"
      description="O começo do endereço diz qual tecnologia ele usa. Formatos mais novos costumam pagar taxas menores."
    >
      <AddressTypesTabs />
    </Showcase>
  ),
};

const howTo = [
  { title: "Comece pela trilha", description: "As seções seguem uma ordem: cada uma usa ideias da anterior. Se é sua primeira vez, vá de 01 a 06." },
  { title: "Abra só o que interessa", description: "Cada card traz um resumo. Clique para ler a explicação completa, os fatos-chave e as perguntas de aprofundamento." },
  { title: "Passe o mouse nos termos", description: "Palavras sublinhadas têm definição curta. O glossário completo fica no fim da página." },
];

export default function Home() {
  const { conceptId, open, onOpenChange } = useConceptHash();
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <AppShell>
      <AppShellSidebar
        brand={
          <a href="#topo" className="flex items-center gap-3 no-underline">
            <LogoBlock size="sm">₿</LogoBlock>
            <span className="font-display text-lg font-extrabold text-ink">Catálogo Bitcoin</span>
          </a>
        }
        mobileTitle="Seções do catálogo"
        footer={<ThemeToggle className="w-full justify-between" />}
      >
        <AppShellNav aria-label="Seções do catálogo">
          <AppShellNavGroup label="Trilha">
            {sections.map((s) => (
              <AppShellNavItem key={s.id} href={`#${s.id}`} label={`${String(s.order).padStart(2, "0")} ${s.title}`} icon={<s.icon />} />
            ))}
          </AppShellNavGroup>
          <AppShellNavGroup label="Explorar">
            <AppShellNavItem href="#numeros" label="Números-chave" icon={<LineChart />} />
            <AppShellNavItem href="#emissao" label="Emissão e conversor" icon={<Calculator />} />
            <AppShellNavItem href="#historia" label="Linha do tempo" icon={<History />} />
            <AppShellNavItem href="#glossario" label="Glossário" icon={<BookA />} />
          </AppShellNavGroup>
        </AppShellNav>
      </AppShellSidebar>

      <AppShellBody>
        <AppShellHeader className="flex-wrap">
          <span className="font-mono text-mono-xs text-ink-muted max-sm:hidden">
            {concepts.length} conceitos · {glossary.length} termos
          </span>
          <div className="ml-auto flex items-center gap-3">
            <CommandPaletteTrigger label="Buscar conceito" onClick={() => setPaletteOpen(true)} className="max-sm:[&>span:nth-child(2)]:hidden" />
          </div>
          <ScrollProgress className="absolute inset-x-0 bottom-0" />
        </AppShellHeader>

        <AppShellMain className="px-0 py-0 md:px-0">
          <div id="topo" className="relative isolate">
            <DotField className="opacity-60" />
            <Hero
              decorated={false}
              kicker="só bitcoin · do zero ao avançado"
              title={
                <>
                  Entenda <GlitchText>Bitcoin</GlitchText>, um conceito por vez.
                </>
              }
              description="Um catálogo explicado em linguagem simples: o que é, como funciona por dentro, como guardar com segurança e por que ele foi desenhado assim."
              typing="não confie, verifique."
              actions={
                <>
                  <Magnetic>
                    <Button size="lg" asChild>
                      <a href="#fundamentos">
                        Começar do zero <ArrowRight aria-hidden="true" />
                      </a>
                    </Button>
                  </Magnetic>
                  <Button size="lg" variant="secondary" asChild>
                    <a href="#glossario">Ver glossário</a>
                  </Button>
                </>
              }
              aside={
                <div className="rounded-card border border-line bg-band p-6">
                  <LearningPath />
                </div>
              }
            />
          </div>

          <div className="mx-auto flex max-w-content flex-col gap-20 px-6 pb-20">
            <section aria-labelledby="como-usar" className="flex flex-col gap-6">
              <SectionTitle id="como-usar" index="// como usar" size="sm">
                Pouca informação por vez
              </SectionTitle>
              <FeatureGrid items={howTo} columns={3} />
              <p className="font-mono text-mono-xs text-ink-muted">
                Atalho: <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> abre a busca em qualquer lugar.
              </p>
            </section>

            <section id="numeros" className="flex scroll-mt-24 flex-col gap-6">
              <SectionTitle index="// em números" size="sm">
                <ScrambleText text="Bitcoin em cinco números" trigger="mount" />
              </SectionTitle>
              <StatsRow />
            </section>

            {sections.map((s) => (
              <div key={s.id} className="flex flex-col gap-16">
                <Separator />
                <SectionCatalog sectionId={s.id} onOpen={open} />
                {showcases[s.id]}
              </div>
            ))}

            <Separator />
            <section id="historia" className="flex scroll-mt-24 flex-col gap-6">
              <SectionTitle index="// história" size="md">
                Linha do tempo
              </SectionTitle>
              <p className="max-w-measure text-ink-soft">Os marcos que levaram de um artigo de nove páginas até a rede que funciona hoje, sem parar desde 2009.</p>
              <HistoryTimeline />
            </section>

            <Separator />
            <GlossaryTable />
          </div>

          <Footer
            title="Não confie, verifique."
            description="Este catálogo é educativo e não é recomendação de investimento. Os números são aproximados e fixos; para dados ao vivo, consulte seu próprio nó."
            actions={
              <Button variant="secondary" onClick={() => setPaletteOpen(true)}>
                Buscar um conceito
              </Button>
            }
            groups={[
              { title: "Trilha", links: sections.slice(0, 3).map((s) => ({ href: `#${s.id}`, label: s.title })) },
              { title: "Continuação", links: sections.slice(3).map((s) => ({ href: `#${s.id}`, label: s.title })) },
              {
                title: "Explorar",
                links: [
                  { href: "#numeros", label: "Números-chave" },
                  { href: "#historia", label: "Linha do tempo" },
                  { href: "#glossario", label: "Glossário" },
                ],
              },
              {
                title: "Leia na fonte",
                links: [{ href: "https://bitcoin.org/bitcoin.pdf", label: "Whitepaper (2008)" }],
              },
            ]}
            copyright="// feito com o design system MWDS"
            backToTop={{ href: "#topo" }}
          >
            <p className="max-w-prose text-sm text-ink-muted">
              Este site não usa cookies. Usa o Microsoft Clarity, que registra cliques, rolagem e uma gravação da navegação, para entender como a página
              é usada; esses dados vão para a Microsoft.
            </p>
          </Footer>
        </AppShellMain>
      </AppShellBody>

      <ConceptSheet conceptId={conceptId} onOpenChange={onOpenChange} onNavigate={open} />
      <ConceptPalette open={paletteOpen} onOpenChange={setPaletteOpen} onOpen={open} />
    </AppShell>
  );
}
