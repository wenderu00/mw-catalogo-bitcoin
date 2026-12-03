import type { GlossaryTerm } from "../types";

export const glossaryCarteiras: GlossaryTerm[] = [
  {
    id: "secp256k1",
    term: "secp256k1",
    definition: "Curva elíptica padronizada usada pelo Bitcoin para gerar chaves públicas a partir de chaves privadas e para criar e verificar assinaturas.",
    section: "carteiras",
  },
  {
    id: "chave-publica",
    term: "Chave pública",
    definition: "Número derivado da chave privada por uma operação de mão única na curva secp256k1; pode ser compartilhado e serve para verificar assinaturas.",
    section: "carteiras",
  },
  {
    id: "assinatura-digital",
    term: "Assinatura digital",
    definition: "Prova matemática, criada com a chave privada, de que o dono autorizou exatamente aquela transação, sem revelar a chave.",
    section: "carteiras",
  },
  {
    id: "entropia",
    term: "Entropia",
    definition: "Aleatoriedade usada para gerar chaves e seeds; quanto mais imprevisível a fonte, mais difícil é alguém adivinhar o resultado.",
    section: "carteiras",
  },
  {
    id: "frase-semente",
    term: "Frase-semente (seed)",
    definition: "Sequência de 12 ou 24 palavras, no padrão BIP39, que codifica a origem de todas as chaves de uma carteira e serve como backup.",
    section: "carteiras",
  },
  {
    id: "lista-bip39",
    term: "Lista de palavras BIP39",
    definition: "Lista fixa de 2048 palavras da qual são escolhidas as palavras da seed; as quatro primeiras letras já identificam cada palavra.",
    section: "carteiras",
  },
  {
    id: "passphrase",
    term: "Passphrase (25ª palavra)",
    definition: "Senha opcional somada à seed BIP39; cada passphrase diferente gera uma carteira totalmente diferente a partir das mesmas palavras.",
    section: "carteiras",
  },
  {
    id: "carteira-determinista-hierarquica",
    term: "Carteira HD",
    definition: "Carteira hierárquica determinística (BIP32): deriva, de uma única seed, uma árvore organizada de chaves sempre na mesma ordem.",
    section: "carteiras",
  },
  {
    id: "caminho-de-derivacao",
    term: "Caminho de derivação",
    definition: "Endereço de uma chave dentro da árvore HD, escrito como m/84'/0'/0'/0/0, que indica padrão, moeda, conta, tipo e índice.",
    section: "carteiras",
  },
  {
    id: "xpub",
    term: "xpub (chave pública estendida)",
    definition: "Chave pública com dados extras que permite gerar todos os endereços de uma conta sem poder gastar; variantes como zpub indicam o tipo de endereço.",
    section: "carteiras",
  },
  {
    id: "endereco-bitcoin",
    term: "Endereço Bitcoin",
    definition: "Texto curto derivado de uma chave pública ou script, como bc1q… ou bc1p…, que você passa a quem vai lhe enviar bitcoin.",
    section: "carteiras",
  },
  {
    id: "hot-wallet",
    term: "Hot wallet",
    definition: "Carteira cujas chaves ficam em um aparelho conectado à internet, prática para o dia a dia, porém mais exposta a ataques.",
    section: "carteiras",
  },
  {
    id: "cold-wallet",
    term: "Cold wallet",
    definition: "Forma de guardar chaves em um ambiente que nunca toca a internet, ideal para reservas de longo prazo.",
    section: "carteiras",
  },
  {
    id: "hardware-wallet",
    term: "Hardware wallet",
    definition: "Pequeno aparelho dedicado que gera e guarda as chaves e assina transações internamente, sem expor a chave ao computador.",
    section: "carteiras",
  },
  {
    id: "multisig-m-de-n",
    term: "Multisig (m-de-n)",
    definition: "Arranjo em que gastar exige m assinaturas de um grupo de n chaves, como 2-de-3, eliminando o ponto único de falha.",
    section: "carteiras",
  },
  {
    id: "custodiante",
    term: "Custodiante",
    definition: "Empresa ou pessoa que guarda as chaves privadas em nome de outra; quem tem a chave tem o controle real dos bitcoins.",
    section: "carteiras",
  },
];
