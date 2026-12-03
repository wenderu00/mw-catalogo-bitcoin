import type { GlossaryTerm } from "../types";

export const glossaryComoFunciona: GlossaryTerm[] = [
  {
    id: "livro-razao",
    term: "Livro-razão",
    definition: "Registro contábil de todas as movimentações; no Bitcoin, é público e copiado por milhares de nós.",
    section: "como-funciona",
  },
  {
    id: "bloco",
    term: "Bloco",
    definition: "Pacote de transações confirmadas, adicionado à blockchain em média a cada ~10 minutos.",
    section: "como-funciona",
  },
  {
    id: "cabecalho-do-bloco",
    term: "Cabeçalho do bloco",
    definition: "Resumo de 80 bytes de um bloco, com o hash do bloco anterior, a raiz de Merkle, horário, alvo e nonce.",
    section: "como-funciona",
  },
  {
    id: "funcao-hash",
    term: "Função hash",
    definition: "Função que transforma qualquer dado numa “impressão digital” de tamanho fixo, impossível de reverter na prática.",
    section: "como-funciona",
  },
  {
    id: "sha-256",
    term: "SHA-256",
    definition: "Função hash usada pelo Bitcoin, que gera saídas de 256 bits (64 caracteres hexadecimais).",
    section: "como-funciona",
  },
  {
    id: "txid",
    term: "TXID",
    definition: "Identificador único de uma transação, calculado como o hash duplo SHA-256 dos seus dados.",
    section: "como-funciona",
  },
  {
    id: "entrada-de-transacao",
    term: "Entrada (input)",
    definition: "Parte da transação que aponta para uma saída anterior não gasta e prova o direito de gastá-la.",
    section: "como-funciona",
  },
  {
    id: "saida-de-transacao",
    term: "Saída (output)",
    definition: "Parte da transação que define um valor e a condição (normalmente um endereço) para gastá-lo depois.",
    section: "como-funciona",
  },
  {
    id: "troco",
    term: "Troco",
    definition: "Saída que devolve ao próprio remetente a diferença quando a entrada usada vale mais do que o pagamento.",
    section: "como-funciona",
  },
  {
    id: "assinatura-transacao",
    term: "Assinatura digital",
    definition: "Prova matemática, feita com a chave privada, de que o dono autorizou aquela transação.",
    section: "como-funciona",
  },
  {
    id: "sat-por-vbyte",
    term: "sat/vB",
    definition: "Unidade de preço da taxa: quantos satoshis se paga por byte virtual de espaço ocupado no bloco.",
    section: "como-funciona",
  },
  {
    id: "vbyte",
    term: "Byte virtual (vB)",
    definition: "Medida de tamanho de transação após o SegWit; equivale a 4 weight units.",
    section: "como-funciona",
  },
  {
    id: "confirmacao",
    term: "Confirmação",
    definition: "Cada bloco que entra na cadeia a partir do bloco que incluiu a transação, inclusive ele.",
    section: "como-funciona",
  },
  {
    id: "raiz-de-merkle",
    term: "Raiz de Merkle",
    definition: "Hash único que resume todas as transações de um bloco e fica gravado no cabeçalho.",
    section: "como-funciona",
  },
  {
    id: "nonce-do-bloco",
    term: "Nonce",
    definition: "Número no cabeçalho que os mineradores variam em busca de um hash abaixo do alvo.",
    section: "como-funciona",
  },
  {
    id: "reorganizacao",
    term: "Reorganização (reorg)",
    definition: "Quando os nós trocam os últimos blocos da sua cadeia por uma cadeia concorrente com mais trabalho acumulado.",
    section: "como-funciona",
  },
  {
    id: "rbf",
    term: "RBF (Replace-by-Fee)",
    definition: "Recurso que permite substituir uma transação ainda não confirmada por outra com taxa maior.",
    section: "como-funciona",
  },
];
