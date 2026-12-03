import type { GlossaryTerm } from "../types";

export const glossaryEvolucao: GlossaryTerm[] = [
  { id: "linguagem-script", term: "Script", definition: "Linguagem simples, baseada em pilha e não Turing-completa, que define as condições para gastar cada saída de uma transação.", section: "evolucao" },
  { id: "opcode", term: "Opcode", definition: "Instrução elementar do Script, como OP_CHECKSIG ou OP_DUP, que manipula itens da pilha.", section: "evolucao" },
  { id: "witness", term: "Witness (testemunha)", definition: "Parte da transação, separada pelo SegWit, que guarda assinaturas e demais dados que provam o direito de gastar.", section: "evolucao" },
  { id: "maleabilidade", term: "Maleabilidade de transação", definition: "Problema antigo em que terceiros podiam alterar o identificador (txid) de uma transação sem invalidá-la; corrigido pelo SegWit.", section: "evolucao" },
  { id: "weight-unit", term: "Weight unit (WU)", definition: "Unidade de “peso” criada pelo SegWit; cada bloco pode ter no máximo 4 milhões de WU.", section: "evolucao" },
  { id: "vbyte", term: "vbyte", definition: "Byte virtual: o peso de uma transação dividido por 4, usado para calcular taxas em sat/vB.", section: "evolucao" },
  { id: "schnorr", term: "Assinatura Schnorr", definition: "Esquema de assinatura introduzido pelo Taproot (BIP340), mais simples e que permite agregar chaves de forma eficiente.", section: "evolucao" },
  { id: "mast", term: "MAST", definition: "Árvore de scripts alternativos em que só o caminho usado é revelado no momento do gasto.", section: "evolucao" },
  { id: "key-path", term: "Key path", definition: "Forma de gastar uma saída Taproot apenas com uma assinatura, sem revelar nenhum script.", section: "evolucao" },
  { id: "canal-de-pagamento", term: "Canal de pagamento", definition: "Acordo entre duas partes, travado em um endereço multisig 2-de-2 na blockchain, que permite trocar pagamentos fora dela.", section: "evolucao" },
  { id: "htlc", term: "HTLC", definition: "Contrato com hash e prazo: o pagamento só é liberado com um segredo dentro do tempo; senão, volta ao remetente.", section: "evolucao" },
  { id: "invoice", term: "Invoice (fatura Lightning)", definition: "Pedido de pagamento codificado (padrão BOLT11) com valor, destino, hash do pagamento e prazo de validade.", section: "evolucao" },
  { id: "liquidez", term: "Liquidez de canal", definition: "Quanto saldo cada lado de um canal Lightning tem disponível para enviar ou receber.", section: "evolucao" },
  { id: "watchtower", term: "Watchtower", definition: "Serviço que vigia a blockchain e reage se a outra parte de um canal tentar publicar um estado antigo.", section: "evolucao" },
  { id: "bip", term: "BIP", definition: "Bitcoin Improvement Proposal: documento público que descreve uma proposta de mudança ou padrão para o Bitcoin.", section: "evolucao" },
  { id: "sinalizacao-de-ativacao", term: "Sinalização de ativação", definition: "Mecanismo em que mineradores marcam bits nos blocos para indicar prontidão para um soft fork (BIP9, Speedy Trial).", section: "evolucao" },
  { id: "timelock", term: "Timelock", definition: "Trava de tempo que impede gastar bitcoins antes de certa altura de bloco ou data.", section: "evolucao" },
];
