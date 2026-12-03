import { Code, Scissors, TreeDeciduous, Zap, Network, FileText, Clock } from "lucide-react";
import type { Concept } from "./types";

export const evolucao: Concept[] = [
  {
    id: "bitcoin-script",
    section: "evolucao",
    title: "Bitcoin Script",
    level: "intermediario",
    icon: Code,
    summary: "A pequena linguagem que diz em que condições um bitcoin pode ser gasto: simples, previsível e de propósito limitado.",
    body: [
      "Todo bitcoin fica “trancado” por uma pequena regra escrita em [[linguagem-script|Script]]. Para gastá-lo, quem quer movê-lo precisa apresentar algo que satisfaça essa regra — normalmente uma assinatura feita com a chave privada certa.",
      "Pense num cadeado de combinação acoplado a cada moeda. O cadeado (a regra) fica na saída da transação; a combinação (a prova) vem na transação que gasta. Cada nó da rede testa se a combinação abre o cadeado.",
      "O Script funciona com uma pilha, como uma pilha de pratos: cada [[opcode|instrução]] coloca ou retira itens do topo. No fim, se sobrar “verdadeiro” no topo, o gasto é válido.",
      "Ele é propositalmente limitado: não tem laços e não é Turing-completo. Isso garante que todo script termina rápido e que qualquer computador consegue verificá-lo sem surpresas — segurança antes de expressividade.",
    ],
    whyItMatters: "Multisig, timelocks, Lightning e Taproot são todos construídos sobre o Script. Entendê-lo é entender o que o Bitcoin pode (e não pode) programar.",
    deepDive: [
      {
        question: "Por que não ter uma linguagem mais poderosa?",
        answer: "Cada nó precisa validar cada script. Uma linguagem com laços poderia travar a validação ou esconder comportamentos inesperados. Limitar o Script reduz a superfície de ataque e mantém a verificação barata para quem roda um nó doméstico.",
      },
      {
        question: "Que tipos de regra dá para escrever?",
        answer: "Exigir uma ou mais assinaturas (como o multisig m-de-n), exigir a revelação de um segredo cujo hash é conhecido, ou impedir o gasto antes de certa data com um [[timelock|timelock]]. Combinando essas peças surgem contratos como canais Lightning.",
      },
      {
        question: "Onde fica o script dentro da transação?",
        answer: "A saída carrega o scriptPubKey (o cadeado). A entrada que gasta carrega o scriptSig ou, desde o SegWit, os dados de [[witness|witness]] (a combinação). O nó executa os dois em conjunto.",
      },
    ],
    facts: [
      { term: "Modelo", value: "Baseado em pilha (stack-based)" },
      { term: "Turing-completo?", value: "Não — sem laços, execução sempre termina" },
      { term: "Instrução clássica", value: "OP_CHECKSIG (verifica uma assinatura)" },
      { term: "Quem executa", value: "Todo nó completo, ao validar transações" },
    ],
    related: ["transacao", "utxo", "multisig", "timelocks", "taproot"],
    technicalNote: "P2PKH clássico — scriptPubKey: OP_DUP OP_HASH160 <hash160(pubkey)> OP_EQUALVERIFY OP_CHECKSIG. scriptSig: <assinatura> <pubkey>.",
  },
  {
    id: "segwit",
    section: "evolucao",
    title: "SegWit",
    level: "intermediario",
    icon: Scissors,
    summary: "Atualização de 2017 que separou as assinaturas do resto da transação, corrigiu a maleabilidade e criou a medida de peso dos blocos.",
    body: [
      "SegWit significa Segregated Witness — “testemunha separada”. A ideia foi tirar as assinaturas (a [[witness|witness]]) do corpo principal da transação e guardá-las numa área à parte.",
      "Imagine um contrato em que a assinatura fica num anexo grampeado. O número de protocolo do contrato passa a ser calculado só sobre o texto, não sobre o anexo. Assim ninguém consegue mudar o “número de protocolo” mexendo na assinatura — isso resolveu a [[maleabilidade|maleabilidade]] de transações.",
      "O SegWit também trocou o limite de tamanho dos blocos por um limite de peso: 4 milhões de [[weight-unit|weight units]]. Dados de witness pesam menos, então cabe mais transação no mesmo bloco e as taxas passaram a ser cobradas em [[vbyte|vbytes]].",
      "Tudo isso foi feito como soft fork: nós antigos continuam aceitando os blocos novos, só não enxergam os detalhes da witness.",
    ],
    whyItMatters: "Sem a correção da maleabilidade, a Lightning Network não seria segura. E usar endereços SegWit (bc1q…) costuma deixar suas transações mais baratas.",
    deepDive: [
      {
        question: "Por que a maleabilidade era um problema?",
        answer: "Se o identificador de uma transação pode mudar antes de ela entrar num bloco, qualquer transação que dependa dela (ainda não confirmada) fica inválida. Contratos encadeados, como canais de pagamento, precisam de txids estáveis.",
      },
      {
        question: "O que é peso e vbyte, na prática?",
        answer: "Bytes comuns valem 4 WU; bytes de witness valem 1 WU. O peso dividido por 4 dá o tamanho virtual em [[vbyte|vbytes]]. Carteiras mostram a taxa em sat/vB, e transações SegWit ocupam menos vbytes.",
      },
      {
        question: "Como reconhecer um endereço SegWit?",
        answer: "Endereços SegWit nativos começam com bc1q (formato bech32). Existe também o SegWit “embrulhado” em endereços que começam com 3, usado na transição.",
      },
    ],
    facts: [
      { term: "Proposta", value: "BIP141 (e BIPs 143, 144)" },
      { term: "Ativação", value: "Agosto de 2017, bloco 481.824" },
      { term: "Limite de bloco", value: "4.000.000 weight units" },
      { term: "Tipo de mudança", value: "Soft fork" },
    ],
    related: ["soft-fork-e-hard-fork", "taxas", "enderecos", "lightning-network", "bips"],
    technicalNote: "weight = tamanho_base × 3 + tamanho_total. vsize = ceil(weight / 4). O txid exclui a witness; o wtxid a inclui.",
  },
  {
    id: "taproot",
    section: "evolucao",
    title: "Taproot",
    level: "avancado",
    icon: TreeDeciduous,
    summary: "Atualização de 2021 que trouxe assinaturas Schnorr e permite esconder condições complexas atrás de um gasto que parece comum.",
    body: [
      "Taproot é o pacote de melhorias ativado em novembro de 2021. Ele combina três propostas: [[schnorr|assinaturas Schnorr]], uma nova forma de construir saídas e regras novas de Script.",
      "A ideia central: uma saída Taproot pode ser gasta de dois jeitos. No [[key-path|key path]], basta uma assinatura — e ninguém fica sabendo se havia outras condições. No script path, você revela apenas o ramo da árvore de condições ([[mast|MAST]]) que realmente usou.",
      "Pense num cofre com uma porta principal e várias portas de emergência escondidas. No dia a dia, todos usam a porta principal e ninguém vê as outras. Se precisar de uma porta de emergência, você mostra só aquela, não a planta inteira.",
      "Resultado: mais privacidade, porque contratos complexos ficam parecidos com pagamentos simples, e mais eficiência, porque menos dados vão para a blockchain.",
    ],
    whyItMatters: "Taproot torna multisig e contratos mais baratos e discretos, e abre espaço para carteiras e protocolos mais sofisticados no futuro.",
    deepDive: [
      {
        question: "O que Schnorr tem de melhor que a assinatura antiga?",
        answer: "É matematicamente mais simples e permite agregar várias chaves em uma só. Um grupo pode produzir uma única assinatura que, para quem observa, é igual à de uma pessoa sozinha.",
      },
      {
        question: "Como a MAST economiza espaço?",
        answer: "As condições ficam nas folhas de uma árvore de hashes. Para gastar, você revela só a folha usada e uma prova curta de que ela pertence à árvore. As demais condições continuam ocultas.",
      },
      {
        question: "Como identificar um endereço Taproot?",
        answer: "Endereços Taproot começam com bc1p (formato bech32m). Eles são do tipo SegWit versão 1.",
      },
    ],
    facts: [
      { term: "Propostas", value: "BIP340 (Schnorr), BIP341 (Taproot), BIP342 (Tapscript)" },
      { term: "Ativação", value: "Novembro de 2021, bloco 709.632" },
      { term: "Endereços", value: "Começam com bc1p" },
      { term: "Mecanismo de ativação", value: "Speedy Trial" },
    ],
    related: ["segwit", "multisig", "bitcoin-script", "bips", "privacidade"],
    technicalNote: "A chave de saída Q = P + t·G, onde t = hash_tapTweak(P || raiz_da_árvore). Key path: assinatura Schnorr de 64 bytes para Q. Script path: script + control block (chave interna P e caminho Merkle).",
  },
  {
    id: "lightning-network",
    section: "evolucao",
    title: "Lightning Network",
    level: "iniciante",
    icon: Zap,
    summary: "Uma camada sobre o Bitcoin para pagamentos rápidos e baratos, liquidados fora da blockchain e garantidos por ela.",
    body: [
      "A blockchain do Bitcoin registra poucas transações por segundo, e cada uma paga taxa. A Lightning é uma segunda camada: as pessoas abrem [[canal-de-pagamento|canais de pagamento]] e trocam valores entre si sem gravar cada pagamento na blockchain.",
      "É como abrir uma comanda num bar. Você deposita um valor no início, vai consumindo ao longo da noite e só acerta a conta final ao fechar. Só a abertura e o fechamento do canal vão para a blockchain.",
      "Os pagamentos podem atravessar vários canais até o destino, como uma encomenda passando por várias transportadoras. Para pagar, você normalmente escaneia uma [[invoice|invoice]] (fatura) e o valor chega em segundos.",
      "A segurança vem do próprio Bitcoin: se alguém trapacear, a outra parte pode recorrer à blockchain e recuperar o que é seu.",
    ],
    whyItMatters: "Lightning torna viável usar bitcoin para pagamentos pequenos e do dia a dia, sem disputar espaço caro nos blocos.",
    deepDive: [
      {
        question: "Preciso confiar na outra ponta do canal?",
        answer: "Não no sentido tradicional. Cada atualização do canal é uma transação assinada que pode ser publicada a qualquer momento. Se alguém publicar um estado antigo, a vítima tem um prazo para punir a fraude — e um [[watchtower|watchtower]] pode vigiar isso por ela.",
      },
      {
        question: "O que é liquidez e por que às vezes o pagamento falha?",
        answer: "Cada canal tem um saldo fixo dividido entre os dois lados. Para pagar, precisa haver [[liquidez|liquidez]] suficiente na direção certa em todos os canais da rota. Se não houver, a carteira tenta outra rota ou o pagamento falha — sem perder dinheiro.",
      },
      {
        question: "Lightning é uma moeda diferente?",
        answer: "Não. Os valores na Lightning são bitcoins de verdade, travados em canais. A unidade comum é o satoshi, e até frações de satoshi podem ser roteadas internamente.",
      },
    ],
    facts: [
      { term: "Tipo", value: "Rede de segunda camada" },
      { term: "Na blockchain", value: "Apenas abertura e fechamento de canais" },
      { term: "Formato de fatura", value: "BOLT11 (começa com lnbc)" },
      { term: "Velocidade típica", value: "Segundos" },
    ],
    related: ["canais-e-htlc", "segwit", "taxas", "transacao", "timelocks"],
  },
  {
    id: "canais-e-htlc",
    section: "evolucao",
    title: "Canais e HTLCs",
    level: "avancado",
    icon: Network,
    summary: "Por dentro da Lightning: canais multisig 2-de-2 e contratos com hash e prazo que fazem pagamentos cruzarem a rede sem confiança.",
    body: [
      "Um [[canal-de-pagamento|canal]] nasce com uma transação de financiamento que trava bitcoins num endereço multisig 2-de-2. Nada sai dali sem a assinatura das duas partes.",
      "A cada pagamento, as duas pontas assinam uma nova versão do saldo e invalidam a anterior com chaves de revogação. É como reescrever o placar a lápis, com cada um guardando uma prova de que o placar velho não vale mais.",
      "Para pagar alguém sem canal direto, entra o [[htlc|HTLC]]. O destinatário gera um segredo e entrega só o hash dele na [[invoice|invoice]]. Cada intermediário promete repassar o valor a quem mostrar o segredo antes de um prazo.",
      "Quando o destinatário revela o segredo para receber, ele percorre a rota de volta e cada intermediário usa o mesmo segredo para cobrar o anterior. Ou todos recebem, ou ninguém — e, se o prazo vencer, o valor volta.",
    ],
    whyItMatters: "O HTLC é o que permite pagar um desconhecido através de outros desconhecidos sem que nenhum deles consiga roubar no meio do caminho.",
    deepDive: [
      {
        question: "Por que o prazo diminui a cada salto?",
        answer: "Cada intermediário precisa de tempo para cobrar do anterior depois de pagar o próximo. Por isso o [[timelock|timelock]] do HTLC mais perto do pagador é maior que o mais perto do recebedor.",
      },
      {
        question: "O que acontece se a outra parte sumir?",
        answer: "Você pode fechar o canal sozinho publicando o último estado assinado. Seu saldo fica travado por um período (via CSV) para dar à outra parte a chance de contestar, e depois é liberado.",
      },
      {
        question: "O que é o preimage do pagamento?",
        answer: "É o segredo cujo hash aparece na invoice. Revelá-lo funciona como um recibo: prova que o destinatário recebeu.",
      },
    ],
    facts: [
      { term: "Financiamento", value: "Multisig 2-de-2" },
      { term: "HTLC", value: "Hash Time-Locked Contract" },
      { term: "Prova de pagamento", value: "Preimage do hash da invoice" },
      { term: "Proteção contra fraude", value: "Chaves de revogação + watchtowers" },
    ],
    related: ["lightning-network", "multisig", "timelocks", "hash", "bitcoin-script"],
    technicalNote: "Saída HTLC (simplificada): se <preimage> com SHA256(preimage) = H e assinatura do recebedor → paga ao recebedor; senão, após CLTV de altura T e assinatura do remetente → reembolso.",
  },
  {
    id: "bips",
    section: "evolucao",
    title: "BIPs e ativação de mudanças",
    level: "intermediario",
    icon: FileText,
    summary: "Como alguém propõe uma mudança no Bitcoin e como a rede decide, sem chefe, quando ela passa a valer.",
    body: [
      "Uma [[bip|BIP]] (Bitcoin Improvement Proposal) é um documento público que descreve uma ideia: uma regra de consenso nova, um padrão de carteira, um formato de endereço. Qualquer pessoa pode escrever uma.",
      "A proposta é discutida abertamente, revisada, testada e reescrita muitas vezes. Ter um número de BIP não significa ter sido aceita — significa apenas que está documentada.",
      "Mudanças nas regras de consenso precisam de um caminho de ativação seguro. Com a [[sinalizacao-de-ativacao|sinalização]], mineradores marcam nos blocos que estão prontos; ao atingir um limiar num período, a regra passa a valer numa altura definida.",
      "Mesmo assim, quem decide de fato são os usuários que rodam nós: se uma mudança não for aceita pelo software que as pessoas escolhem rodar, ela não acontece.",
    ],
    whyItMatters: "Entender o processo mostra por que o Bitcoin muda devagar — e por que isso é uma característica, não um defeito.",
    deepDive: [
      {
        question: "O que é o BIP9?",
        answer: "Um método de ativação em que cada proposta ganha um bit de versão no cabeçalho do bloco. Se 95% dos blocos num período de 2.016 blocos sinalizarem, a mudança é travada e ativada no período seguinte. Foi usado no SegWit.",
      },
      {
        question: "E o Speedy Trial?",
        answer: "Uma variação com janela curta de sinalização (90% dos blocos num período) e uma altura mínima de ativação. Se não atingisse o limiar a tempo, a tentativa simplesmente expirava. Foi usado no Taproot.",
      },
      {
        question: "Toda BIP muda o consenso?",
        answer: "Não. Muitas são padrões opcionais, como a BIP39 (palavras da seed). Só as de consenso exigem ativação coordenada.",
      },
    ],
    facts: [
      { term: "Sigla", value: "Bitcoin Improvement Proposal" },
      { term: "Primeira BIP", value: "BIP1, de 2011, define o próprio processo" },
      { term: "BIP9", value: "Ativação por sinalização de mineradores" },
      { term: "Exemplos", value: "BIP39 (seed), BIP141 (SegWit), BIP341 (Taproot)" },
    ],
    related: ["soft-fork-e-hard-fork", "regras-de-consenso", "nos-completos", "segwit", "taproot"],
  },
  {
    id: "timelocks",
    section: "evolucao",
    title: "Timelocks",
    level: "avancado",
    icon: Clock,
    summary: "Travas de tempo que impedem um bitcoin de ser gasto antes de uma data ou de um número de blocos.",
    body: [
      "Um [[timelock|timelock]] é como um cofre com fechadura temporizada: mesmo com a chave certa, ele só abre depois de um certo momento.",
      "No Bitcoin existem travas absolutas (“não antes do bloco 900.000” ou de uma data) e relativas (“não antes de 144 blocos depois que esta moeda foi confirmada”).",
      "O nLockTime vale para a transação inteira: ela não pode entrar num bloco antes do prazo. Já CLTV e CSV são [[opcode|opcodes]] do Script, que travam uma saída específica.",
      "Timelocks são peças essenciais de contratos: reembolsos automáticos, planos de herança, recuperação de multisig e a segurança de canais Lightning.",
    ],
    whyItMatters: "Com timelocks, o tempo vira uma condição programável — algo que permite criar planos de recuperação sem depender de terceiros.",
    deepDive: [
      {
        question: "Qual a diferença entre CLTV e CSV?",
        answer: "CLTV (OP_CHECKLOCKTIMEVERIFY) exige um prazo absoluto: altura de bloco ou data. CSV (OP_CHECKSEQUENCEVERIFY) exige um prazo relativo: um tempo mínimo desde que a moeda gasta foi confirmada.",
      },
      {
        question: "Como o tempo é medido?",
        answer: "Em altura de bloco ou em tempo medido pela mediana dos horários dos últimos 11 blocos. Usar a mediana evita que um minerador manipule o relógio com facilidade.",
      },
      {
        question: "Um exemplo prático?",
        answer: "Uma carteira pode exigir duas chaves para gastar, mas permitir que uma única chave de recuperação gaste depois de um ano sem movimento. Isso protege contra a perda de uma das chaves.",
      },
    ],
    facts: [
      { term: "nLockTime", value: "Trava absoluta da transação inteira" },
      { term: "CLTV", value: "BIP65, trava absoluta em script" },
      { term: "CSV", value: "BIP112, trava relativa em script (com BIP68)" },
      { term: "Limiar de unidade", value: "Valores abaixo de 500.000.000 = altura de bloco" },
    ],
    related: ["bitcoin-script", "canais-e-htlc", "multisig", "plano-de-heranca"],
    technicalNote: "Exemplo: <expiração> OP_CHECKLOCKTIMEVERIFY OP_DROP <pubkey> OP_CHECKSIG. Para CSV: <n_blocos> OP_CHECKSEQUENCEVERIFY OP_DROP ...; o nSequence da entrada precisa refletir o prazo.",
  },
];
