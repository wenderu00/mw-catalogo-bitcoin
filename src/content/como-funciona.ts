import { Link, Box, Fingerprint, ArrowRightLeft, Wallet, Hourglass, Receipt, CheckCheck, ListTree } from "lucide-react";
import type { Concept } from "./types";

export const comoFunciona: Concept[] = [
  {
    id: "blockchain",
    section: "como-funciona",
    title: "Blockchain",
    level: "iniciante",
    icon: Link,
    summary: "Uma corrente de blocos em que cada um aponta para o anterior: o histórico público de todas as transações do Bitcoin.",
    body: [
      "A blockchain é o [[livro-razao|livro-razão]] do Bitcoin: um registro de todas as transações desde 2009. Em vez de páginas, ela é organizada em [[bloco|blocos]], e um novo bloco entra em média a cada ~10 minutos.",
      "Cada bloco carrega a “impressão digital” (o [[funcao-hash|hash]]) do bloco anterior. É como um caderno em que cada página traz um carimbo calculado a partir da página de trás: alterar uma página antiga muda o carimbo e quebra todas as seguintes.",
      "Para reescrever o passado, alguém teria de refazer o trabalho de mineração do bloco alterado e de todos os que vieram depois, mais rápido que o restante da rede. Quanto mais antigo o bloco, mais caro isso fica.",
      "Milhares de nós guardam cópias idênticas dessa corrente. Se surgirem versões concorrentes, os nós seguem a cadeia válida com mais trabalho acumulado.",
    ],
    whyItMatters: "É a blockchain que permite saber quem tem o quê sem confiar num banco que guarde o extrato.",
    deepDive: [
      {
        question: "A blockchain guarda saldos?",
        answer: "Não diretamente. Ela guarda transações. O saldo de uma carteira é calculado somando as saídas ainda não gastas que ela controla, o chamado modelo UTXO.",
      },
      {
        question: "Qual o tamanho da blockchain?",
        answer: "Passa de algumas centenas de gigabytes e cresce todo dia. Um nó pode operar em modo “podado”, apagando blocos antigos depois de verificá-los, para economizar disco.",
      },
      {
        question: "E se dois blocos surgirem ao mesmo tempo?",
        answer: "A rede fica dividida por alguns minutos. Assim que um dos lados recebe o próximo bloco, os nós passam a seguir essa cadeia e o bloco do outro lado é descartado, numa pequena [[reorganizacao|reorganização]].",
      },
    ],
    facts: [
      { term: "Início", value: "Bloco gênese, 03/01/2009" },
      { term: "Intervalo médio", value: "~10 minutos por bloco" },
      { term: "Regra de escolha", value: "Cadeia válida com mais trabalho acumulado" },
      { term: "Limite por bloco", value: "4.000.000 weight units" },
    ],
    related: ["bloco-e-cabecalho", "hash", "proof-of-work", "nos-completos", "confirmacoes"],
  },
  {
    id: "bloco-e-cabecalho",
    section: "como-funciona",
    title: "Bloco e cabeçalho",
    level: "intermediario",
    icon: Box,
    summary: "Um bloco é um pacote de transações com um cabeçalho de 80 bytes que o liga ao bloco anterior e resume o conteúdo.",
    body: [
      "Um [[bloco|bloco]] tem duas partes: a lista de transações e o [[cabecalho-do-bloco|cabeçalho]]. Pense numa caixa de correio lacrada com uma etiqueta na frente. A etiqueta é pequena, mas descreve e protege tudo o que está dentro.",
      "O cabeçalho tem só 80 bytes. Nele estão o hash do bloco anterior, a [[raiz-de-merkle|raiz de Merkle]] das transações, o horário, o alvo de dificuldade e o [[nonce-do-bloco|nonce]].",
      "Os mineradores calculam o hash desse cabeçalho repetidamente, mudando o nonce e outros campos, até achar um resultado abaixo do alvo. É essa etiqueta que é “minerada”, não o bloco inteiro.",
      "A primeira transação de todo bloco é especial: a coinbase. É nela que o minerador recebe a recompensa de bloco (hoje 3,125 BTC) mais as taxas de todas as transações incluídas.",
    ],
    whyItMatters: "Entender o cabeçalho explica como um resumo minúsculo garante a integridade de milhares de transações.",
    deepDive: [
      {
        question: "Quantas transações cabem num bloco?",
        answer: "Depende do tamanho de cada uma. O limite é de 4 milhões de weight units; na prática, um bloco costuma carregar de algumas centenas a alguns milhares de transações.",
      },
      {
        question: "Por que o cabeçalho é tão pequeno?",
        answer: "Para que seja barato baixar e verificar a corrente de cabeçalhos. Carteiras leves usam só os cabeçalhos para conferir quanto trabalho foi feito na cadeia.",
      },
      {
        question: "O minerador pode gastar a recompensa na hora?",
        answer: "Não. Moedas criadas na coinbase só podem ser gastas depois de 100 blocos, para evitar problemas caso o bloco seja descartado numa [[reorganizacao|reorganização]].",
      },
    ],
    facts: [
      { term: "Tamanho do cabeçalho", value: "80 bytes" },
      { term: "Campos do cabeçalho", value: "Versão, hash anterior, raiz de Merkle, horário, alvo (bits), nonce" },
      { term: "Limite do bloco", value: "4M weight units" },
      { term: "Maturidade da coinbase", value: "100 blocos" },
    ],
    related: ["blockchain", "arvore-de-merkle", "proof-of-work", "dificuldade", "halving"],
    technicalNote: "Layout do cabeçalho: version (4 bytes) | prev_block_hash (32) | merkle_root (32) | time (4) | bits (4) | nonce (4) = 80 bytes. O hash do bloco é SHA256(SHA256(cabeçalho)).",
  },
  {
    id: "hash",
    section: "como-funciona",
    title: "Hash: a impressão digital dos dados",
    level: "iniciante",
    icon: Fingerprint,
    summary: "Uma função hash transforma qualquer dado num código de tamanho fixo. Mudou uma vírgula, muda o código inteiro.",
    body: [
      "Uma [[funcao-hash|função hash]] recebe qualquer coisa, uma palavra ou um arquivo enorme, e devolve um código de tamanho fixo. No Bitcoin a principal é a [[sha-256|SHA-256]], que sempre gera 64 caracteres hexadecimais.",
      "É como uma impressão digital: a mesma entrada sempre gera o mesmo resultado, mas uma mudança mínima, como trocar uma letra, gera um resultado completamente diferente e imprevisível.",
      "E o caminho é de mão única. A partir do hash é impossível, na prática, descobrir o dado original. A única forma de achar uma entrada com certo resultado é tentar, tentar e tentar.",
      "O Bitcoin usa hashes em todo lugar: para identificar transações ([[txid|TXID]]), ligar blocos uns aos outros, resumir transações na raiz de Merkle e na mineração.",
    ],
    whyItMatters: "Os hashes são o que torna o histórico do Bitcoin à prova de adulteração e a mineração mensurável.",
    deepDive: [
      {
        question: "Dois dados diferentes podem ter o mesmo hash?",
        answer: "Em teoria sim, porque há infinitas entradas e um número finito de saídas. Mas com 2^256 resultados possíveis, encontrar uma colisão na SHA-256 é considerado inviável com qualquer tecnologia conhecida.",
      },
      {
        question: "O que a mineração tem a ver com hash?",
        answer: "Minerar é procurar um hash de cabeçalho menor que um alvo. Como não há atalho, a única saída é testar bilhões de variações do [[nonce-do-bloco|nonce]] por segundo.",
      },
    ],
    facts: [
      { term: "Função principal", value: "SHA-256 (aplicada duas vezes em blocos e transações)" },
      { term: "Tamanho da saída", value: "256 bits = 32 bytes = 64 caracteres hex" },
      { term: "Resultados possíveis", value: "2^256" },
    ],
    related: ["blockchain", "proof-of-work", "arvore-de-merkle", "bloco-e-cabecalho"],
    technicalNote: "SHA256(\"abc\") = ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad. Endereços legados também usam RIPEMD-160 sobre SHA-256 (HASH160).",
  },
  {
    id: "transacao",
    section: "como-funciona",
    title: "Transação",
    level: "iniciante",
    icon: ArrowRightLeft,
    summary: "Uma mensagem assinada que gasta moedas antigas e cria novas, com valores e destinos definidos. Depois de confirmada, não volta atrás.",
    body: [
      "Uma transação de Bitcoin não “move” moedas de uma conta para outra. Ela consome pedaços de bitcoin recebidos antes ([[entrada-de-transacao|entradas]]) e cria pedaços novos ([[saida-de-transacao|saídas]]) para os destinatários.",
      "Para gastar uma entrada, você precisa provar que tem o direito sobre ela. Essa prova é a [[assinatura-transacao|assinatura digital]], feita com sua chave privada sem nunca revelá-la.",
      "Funciona como pagar com notas: se você deve R$ 30 e tem uma nota de R$ 50, entrega a nota inteira e recebe R$ 20 de [[troco|troco]]. No Bitcoin, o troco é uma saída que volta para um endereço seu.",
      "A diferença entre o total das entradas e o total das saídas é a taxa, que fica para o minerador que incluir a transação num bloco.",
    ],
    whyItMatters: "Entender a estrutura de uma transação evita erros caros, como enviar sem troco ou pagar taxas altas sem perceber.",
    deepDive: [
      {
        question: "Dá para cancelar uma transação?",
        answer: "Depois de confirmada, não. Antes disso, se ela foi criada com [[rbf|RBF]], é possível substituí-la por outra com taxa maior, inclusive devolvendo os fundos para você mesmo.",
      },
      {
        question: "Onde aparece o meu nome?",
        answer: "Em lugar nenhum. A transação mostra apenas valores, endereços e assinaturas. Mas, se um endereço for ligado à sua identidade, o histórico dele fica exposto.",
      },
      {
        question: "Como eu acompanho uma transação?",
        answer: "Pelo seu [[txid|TXID]]. Com ele, você consulta o status no seu nó ou num explorador de blocos.",
      },
    ],
    facts: [
      { term: "Componentes", value: "Entradas, saídas, assinaturas (witness)" },
      { term: "Taxa", value: "Soma das entradas − soma das saídas" },
      { term: "Identificador", value: "TXID (hash duplo SHA-256)" },
      { term: "Reversão", value: "Não existe após confirmação" },
    ],
    related: ["utxo", "taxas", "mempool", "chave-privada", "enderecos"],
  },
  {
    id: "utxo",
    section: "como-funciona",
    title: "UTXO: as “notas” de bitcoin",
    level: "intermediario",
    icon: Wallet,
    summary: "UTXO é uma saída de transação ainda não gasta. Seu saldo é a soma das UTXOs que suas chaves controlam.",
    body: [
      "UTXO vem do inglês Unspent Transaction Output: saída de transação não gasta. Cada vez que você recebe bitcoin, nasce uma UTXO nova com um valor e uma trava que só sua chave abre.",
      "Imagine sua carteira cheia de notas e moedas de valores variados. Não existe “saldo” gravado em lugar algum: o saldo é você somar o que tem na carteira. No Bitcoin, sua carteira faz essa soma olhando as UTXOs que pertencem a você.",
      "Uma UTXO só pode ser gasta inteira. Se ela vale 0,01 BTC e você quer pagar 0,004, a transação gasta tudo e cria duas saídas: o pagamento e o [[troco|troco]].",
      "Os nós mantêm um conjunto com todas as UTXOs existentes. Para validar uma transação, basta conferir se as entradas apontam para UTXOs que existem e ainda não foram gastas.",
    ],
    whyItMatters: "O modelo UTXO influencia taxas e privacidade: muitas UTXOs pequenas custam mais para gastar e juntá-las pode revelar que são do mesmo dono.",
    deepDive: [
      {
        question: "Por que receber muitos valores pequenos pode sair caro?",
        answer: "A taxa depende do tamanho da transação, não do valor. Cada UTXO usada como entrada ocupa espaço. Gastar 50 UTXOs pequenas pode custar bem mais que gastar uma grande.",
      },
      {
        question: "O que é consolidação?",
        answer: "É juntar várias UTXOs pequenas numa só, de preferência quando as taxas estão baixas. Ajuda em gastos futuros, mas liga essas moedas entre si, o que reduz a privacidade.",
      },
      {
        question: "O que é “poeira” (dust)?",
        answer: "UTXOs tão pequenas que gastar custaria mais em taxa do que elas valem. Na prática, ficam paradas.",
      },
    ],
    facts: [
      { term: "Sigla", value: "Unspent Transaction Output" },
      { term: "Regra", value: "Uma UTXO é sempre gasta por inteiro" },
      { term: "Saldo", value: "Soma das UTXOs controladas pelas suas chaves" },
    ],
    related: ["transacao", "taxas", "privacidade", "enderecos"],
  },
  {
    id: "mempool",
    section: "como-funciona",
    title: "Mempool: a sala de espera",
    level: "intermediario",
    icon: Hourglass,
    summary: "Transações válidas ainda não confirmadas ficam na mempool de cada nó, esperando um minerador incluí-las num bloco.",
    body: [
      "Quando você envia bitcoin, a transação é transmitida de nó em nó. Cada nó a confere e, se estiver tudo certo, guarda numa área de espera chamada mempool (de memory pool).",
      "Pense na fila de uma balsa com espaço limitado. A cada ~10 minutos a balsa sai com o que cabe, e os mineradores dão preferência a quem paga mais por espaço ocupado.",
      "Não existe uma mempool única. Cada nó tem a sua, com tamanho e regras próprias, então duas mempools podem ter conteúdos um pouco diferentes.",
      "Em momentos de muito movimento, a fila cresce e as taxas sobem. Quando a rede está calma, até transações com taxa baixa entram rápido.",
    ],
    whyItMatters: "Olhar a mempool antes de enviar ajuda a escolher uma taxa justa e a prever quanto tempo a confirmação deve levar.",
    deepDive: [
      {
        question: "Minha transação pode sumir da mempool?",
        answer: "Sim. Se a mempool de um nó encher, ele descarta as transações de taxa mais baixa. No Bitcoin Core, transações que ficam muito tempo sem confirmar também expiram (padrão de 2 semanas).",
      },
      {
        question: "Como acelerar uma transação presa?",
        answer: "Com [[rbf|RBF]] você reenvia a mesma transação com taxa maior. Outra opção é o CPFP: gastar o troco ainda não confirmado com uma taxa alta, incentivando o minerador a incluir as duas.",
      },
    ],
    facts: [
      { term: "Nome", value: "Memory pool" },
      { term: "Tamanho padrão (Bitcoin Core)", value: "300 MB" },
      { term: "Expiração padrão", value: "336 horas (2 semanas)" },
      { term: "Critério dos mineradores", value: "Maior taxa por vbyte" },
    ],
    related: ["taxas", "transacao", "confirmacoes", "nos-completos"],
  },
  {
    id: "taxas",
    section: "como-funciona",
    title: "Taxas de transação",
    level: "iniciante",
    icon: Receipt,
    summary: "A taxa paga o espaço que sua transação ocupa no bloco, medida em sat/vB, e não depende do valor enviado.",
    body: [
      "Os blocos têm espaço limitado, então quem quer entrar oferece uma taxa. É como um frete cobrado pelo tamanho da caixa, não pelo valor do que está dentro: enviar 1 sat ou 100 BTC pode custar o mesmo.",
      "A taxa é medida em [[sat-por-vbyte|sat/vB]], satoshis por [[vbyte|byte virtual]]. Uma transação de 140 vB com taxa de 10 sat/vB paga 1.400 sats.",
      "Ninguém fixa o preço. A taxa é um leilão: quando muita gente quer entrar no próximo bloco, o preço sobe; quando a mempool está vazia, cai para perto do mínimo.",
      "As taxas também têm um papel de longo prazo. Como a recompensa de bloco cai a cada halving, elas tendem a ganhar peso na remuneração dos mineradores e na segurança da rede.",
    ],
    whyItMatters: "Escolher a taxa certa evita tanto pagar demais quanto ver sua transação presa por horas.",
    deepDive: [
      {
        question: "Por que transações do mesmo valor têm taxas diferentes?",
        answer: "Porque o tamanho varia. Mais entradas, mais saídas ou scripts mais complexos ocupam mais espaço. Formatos como SegWit e Taproot deixam transações mais leves.",
      },
      {
        question: "Quem fica com a taxa?",
        answer: "O minerador que inclui a transação no bloco, junto com a recompensa de bloco, na transação coinbase.",
      },
      {
        question: "Existe taxa mínima?",
        answer: "Os nós adotam por padrão uma taxa mínima para repassar transações. Ela é uma política de cada nó, não uma regra de consenso.",
      },
    ],
    facts: [
      { term: "Unidade", value: "sat/vB" },
      { term: "Cálculo", value: "Taxa = tamanho (vB) × taxa por vB" },
      { term: "Depende do valor enviado?", value: "Não" },
      { term: "Quem recebe", value: "O minerador do bloco" },
    ],
    related: ["mempool", "utxo", "segwit", "halving", "satoshis"],
    technicalNote: "vbytes = weight / 4, arredondado para cima. Weight = (bytes sem witness × 4) + bytes de witness. O limite de um bloco é 4.000.000 WU (1.000.000 vB).",
  },
  {
    id: "confirmacoes",
    section: "como-funciona",
    title: "Confirmações",
    level: "iniciante",
    icon: CheckCheck,
    summary: "Cada bloco empilhado sobre o da sua transação é uma confirmação. Quanto mais confirmações, mais difícil desfazê-la.",
    body: [
      "Quando sua transação entra num bloco, ela ganha a primeira [[confirmacao|confirmação]]. Cada novo bloco depois dele soma mais uma.",
      "Pense num documento num arquivo: a cada nova pasta pesada colocada por cima, fica mais difícil tirá-lo de lá sem que todos percebam. Para reverter uma transação com várias confirmações, seria preciso refazer todo o trabalho desses blocos.",
      "Uma transação com zero confirmações ainda está na mempool e pode ser substituída. Para valores pequenos, uma confirmação costuma bastar; para valores altos, a convenção é esperar 6, cerca de uma hora.",
    ],
    whyItMatters: "Saber quantas confirmações esperar protege você ao receber pagamentos e explica os prazos de corretoras.",
    deepDive: [
      {
        question: "Por que justamente 6 confirmações?",
        answer: "É uma convenção que vem do whitepaper, onde Satoshi calcula como cai a chance de um atacante alcançar a cadeia honesta. Não é regra do protocolo; cada um define o risco que aceita.",
      },
      {
        question: "Uma transação confirmada pode desaparecer?",
        answer: "Com 1 confirmação, raramente: pode acontecer numa [[reorganizacao|reorganização]] curta, e normalmente ela volta à mempool e é confirmada de novo. Com muitas confirmações, a reversão exigiria poder de mineração gigantesco.",
      },
    ],
    facts: [
      { term: "Primeira confirmação", value: "Em média ~10 min (pode variar bastante)" },
      { term: "Convenção para valores altos", value: "6 confirmações (~1 hora)" },
      { term: "0 confirmações", value: "Na mempool, ainda substituível" },
    ],
    related: ["mempool", "blockchain", "proof-of-work", "taxas"],
  },
  {
    id: "arvore-de-merkle",
    section: "como-funciona",
    title: "Árvore de Merkle",
    level: "avancado",
    icon: ListTree,
    summary: "Uma estrutura que resume todas as transações de um bloco num único hash, a raiz de Merkle, gravada no cabeçalho.",
    body: [
      "Para resumir milhares de transações em 32 bytes, o Bitcoin usa uma árvore de Merkle. Os hashes das transações são agrupados de dois em dois, e cada par vira um novo hash, até sobrar um só: a [[raiz-de-merkle|raiz de Merkle]].",
      "É como um campeonato eliminatório: as transações são os times da primeira rodada, cada jogo gera um vencedor, e no fim sobra um campeão. Mudou qualquer time da primeira rodada, muda o campeão.",
      "Como a raiz fica no [[cabecalho-do-bloco|cabeçalho]], alterar uma única transação muda o hash do bloco, e a fraude é detectada na hora.",
      "A árvore também permite provar que uma transação está num bloco mostrando só um caminho de poucos hashes, em vez do bloco inteiro. Carteiras leves usam essas provas.",
    ],
    whyItMatters: "A árvore de Merkle permite verificar transações com pouquíssimos dados, viabilizando carteiras leves e cabeçalhos pequenos.",
    deepDive: [
      {
        question: "Quantos hashes uma prova de Merkle precisa?",
        answer: "Cerca de log₂ do número de transações. Num bloco com 4.000 transações, uns 12 hashes bastam para provar que uma delas está lá.",
      },
      {
        question: "E se o número de transações for ímpar?",
        answer: "O último hash de cada nível é duplicado para formar um par. É um detalhe do Bitcoin que já gerou cuidados extras na validação.",
      },
      {
        question: "As assinaturas SegWit entram na árvore?",
        answer: "Não na árvore principal. Desde o SegWit, as testemunhas têm uma árvore própria, cujo compromisso fica numa saída da transação coinbase.",
      },
    ],
    facts: [
      { term: "Tamanho da raiz", value: "32 bytes" },
      { term: "Hash usado", value: "SHA-256 duplo" },
      { term: "Tamanho da prova", value: "~log₂(n) hashes" },
      { term: "Criador da ideia", value: "Ralph Merkle (1979)" },
    ],
    related: ["bloco-e-cabecalho", "hash", "segwit", "nos-completos"],
    technicalNote: "Nível 0: txids (hash duplo SHA-256). Cada nível: H(a||b) = SHA256(SHA256(a||b)); se o nível tem quantidade ímpar, o último elemento é concatenado consigo mesmo. A raiz é gravada no campo merkle_root do cabeçalho.",
  },
];
