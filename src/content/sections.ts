import { BookOpen, Blocks, Pickaxe, KeyRound, Layers, ShieldCheck } from "lucide-react";
import type { Section } from "./types";

export const sections: Section[] = [
  { id: "fundamentos", order: 1, title: "Fundamentos", kicker: "01 · por onde começar", description: "O que é Bitcoin, por que ele existe e o que o torna diferente de qualquer dinheiro anterior.", icon: BookOpen },
  { id: "como-funciona", order: 2, title: "Como funciona", kicker: "02 · a máquina por dentro", description: "Blocos, transações, hashes e taxas: as peças que fazem a rede registrar quem tem o quê.", icon: Blocks },
  { id: "mineracao", order: 3, title: "Mineração e consenso", kicker: "03 · quem escreve o histórico", description: "Como milhares de computadores concordam sobre um único histórico sem chefe nenhum.", icon: Pickaxe },
  { id: "carteiras", order: 4, title: "Carteiras e custódia", kicker: "04 · suas chaves, seus bitcoins", description: "Chaves, seeds e endereços: o que é realmente “ter” bitcoin e como guardá-lo bem.", icon: KeyRound },
  { id: "evolucao", order: 5, title: "Evolução e camadas", kicker: "05 · o protocolo que melhora", description: "Script, SegWit, Taproot e Lightning: como o Bitcoin evolui sem quebrar o que já funciona.", icon: Layers },
  { id: "seguranca", order: 6, title: "Segurança e privacidade", kicker: "06 · proteja-se", description: "Golpes comuns, backups e privacidade: hábitos que separam quem guarda de quem perde.", icon: ShieldCheck },
];

export const sectionById = Object.fromEntries(sections.map((s) => [s.id, s])) as Record<Section["id"], Section>;
