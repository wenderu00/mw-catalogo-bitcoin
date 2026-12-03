import type { GlossaryTerm } from "../types";

export const glossaryMineracao: GlossaryTerm[] = [
  { id: "nonce", term: "Nonce", section: "mineracao", definition: "Número de 32 bits no cabeçalho do bloco que o minerador vai trocando até encontrar um hash abaixo do alvo." },
  { id: "hash-alvo", term: "Hash-alvo", section: "mineracao", definition: "Valor máximo que o hash de um bloco pode ter para ser aceito; quanto menor o alvo, mais difícil minerar." },
  { id: "dificuldade-alvo", term: "Dificuldade", section: "mineracao", definition: "Medida de quão difícil é achar um bloco válido, recalculada a cada 2016 blocos para manter a média de ~10 minutos." },
  { id: "hashrate", term: "Hashrate", section: "mineracao", definition: "Quantidade de tentativas de hash por segundo que um minerador, ou a rede inteira, consegue fazer." },
  { id: "sha256-duplo", term: "SHA-256 duplo", section: "mineracao", definition: "Aplicar a função SHA-256 duas vezes seguidas; é assim que o Bitcoin calcula o hash do cabeçalho de cada bloco." },
  { id: "asic", term: "ASIC", section: "mineracao", definition: "Chip fabricado para uma única tarefa; no Bitcoin, calcular SHA-256 duplo o mais rápido e com a menor energia possível." },
  { id: "pool-de-mineracao", term: "Pool de mineração", section: "mineracao", definition: "Grupo de mineradores que soma poder de processamento e divide as recompensas proporcionalmente ao trabalho de cada um." },
  { id: "transacao-coinbase", term: "Transação coinbase", section: "mineracao", definition: "Primeira transação de cada bloco, que cria bitcoins novos e paga ao minerador o subsídio mais as taxas." },
  { id: "subsidio-de-bloco", term: "Subsídio de bloco", section: "mineracao", definition: "Quantidade de bitcoins novos que o minerador pode criar em cada bloco; cai pela metade a cada 210.000 blocos." },
  { id: "maturidade-da-coinbase", term: "Maturidade da coinbase", section: "mineracao", definition: "Regra que impede gastar a recompensa de um bloco antes que outros 100 blocos sejam construídos em cima dele." },
  { id: "no-completo", term: "Nó completo", section: "mineracao", definition: "Computador que baixa e verifica sozinho todos os blocos e transações, aplicando todas as regras do Bitcoin." },
  { id: "cadeia-com-mais-trabalho", term: "Cadeia com mais trabalho", section: "mineracao", definition: "Entre versões válidas do histórico, os nós seguem aquela que acumulou mais prova de trabalho no total." },
  { id: "reorganizacao-de-cadeia", term: "Reorganização (reorg)", section: "mineracao", definition: "Quando um nó troca os últimos blocos que conhecia por outra sequência válida com mais trabalho acumulado." },
  { id: "bloco-obsoleto", term: "Bloco obsoleto (órfão)", section: "mineracao", definition: "Bloco válido que ficou fora da cadeia principal porque outro bloco concorrente venceu a corrida." },
  { id: "gasto-duplo", term: "Gasto duplo", section: "mineracao", definition: "Tentativa de gastar os mesmos bitcoins duas vezes, revertendo um pagamento já feito." },
  { id: "sinalizacao-de-mineradores", term: "Sinalização de mineradores", section: "mineracao", definition: "Marcação nos blocos que mineradores usam para indicar que estão prontos para uma atualização de regras." },
];
