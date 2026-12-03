import { Pickaxe, Dices, Gauge, Coins, Scissors, Users, Cpu, Server, Scale, GitFork, ShieldAlert } from "lucide-react";
import type { Concept } from "./types";

export const mineracao: Concept[] = [
  {
    id: "proof-of-work",
    section: "mineracao",
    title: "Prova de trabalho (proof of work)",
    level: "iniciante",
    icon: Pickaxe,
    summary: "O mecanismo que obriga quem quer escrever o próximo bloco a gastar energia de verdade, tornando caro mentir sobre o histórico.",
    body: [
      "Numa rede sem chefe, alguém precisa decidir qual é o próximo bloco de transações. O Bitcoin resolve isso com uma espécie de sorteio: ganha o direito de escrever quem primeiro encontrar um número muito difícil de achar.",
      "Encontrar esse número exige bilhões de tentativas, e cada tentativa consome eletricidade. Já conferir se a resposta está certa é instantâneo. É como um cadeado de combinação: abrir no chute leva uma eternidade, mas qualquer um vê na hora se ele abriu.",
      "Esse custo é o que dá segurança ao sistema. Para reescrever um pagamento antigo, um fraudador teria que refazer todo o trabalho daquele bloco e de todos os que vieram depois, mais rápido que o resto da rede somada.",
      "Por isso os nós seguem sempre a [[cadeia-com-mais-trabalho|cadeia com mais trabalho acumulado]]. Não é uma votação por pessoas, e sim por esforço comprovado.",
    ],
    whyItMatters: "É a prova de trabalho que permite a desconhecidos concordarem sobre quem tem quantos bitcoins sem confiar em nenhum banco ou autoridade.",
    deepDive: [
      {
        question: "Por que não fazer uma votação simples entre os computadores da rede?",
        answer: "Porque criar computadores falsos na internet é quase de graça. Se cada máquina valesse um voto, um único atacante poderia inventar milhões de “eleitores”. Na prova de trabalho, o peso de cada participante é a energia que ele realmente gastou, algo que não dá para falsificar.",
      },
      {
        question: "O trabalho feito pelos mineradores serve para alguma coisa?",
        answer: "O cálculo em si não resolve nenhum problema útil fora do Bitcoin, e isso é proposital. O que importa é que ele é caro de produzir e barato de verificar. Esse custo é justamente o que protege o histórico de transações contra alterações.",
      },
      {
        question: "A ideia de prova de trabalho surgiu com o Bitcoin?",
        answer: "Não. Propostas anteriores usavam esse conceito para combater spam de e-mail, como o Hashcash, de 1997. Satoshi Nakamoto combinou a ideia com uma cadeia de blocos e incentivos financeiros para criar um registro público difícil de reescrever.",
      },
    ],
    facts: [
      { term: "Função usada", value: "SHA-256 aplicado duas vezes" },
      { term: "Intervalo médio entre blocos", value: "~10 minutos" },
      { term: "Regra de escolha", value: "Cadeia válida com mais trabalho acumulado" },
      { term: "Primeiro bloco", value: "3 de janeiro de 2009" },
    ],
    related: ["nonce-e-hash-alvo", "dificuldade", "blockchain", "hash", "ataque-51"],
  },
  {
    id: "nonce-e-hash-alvo",
    section: "mineracao",
    title: "Nonce e hash-alvo",
    level: "intermediario",
    icon: Dices,
    summary: "Minerar é trocar um número no cabeçalho do bloco até que o hash resultante fique abaixo de um alvo. Pura tentativa e erro.",
    body: [
      "Todo bloco tem um cabeçalho com poucas informações: o hash do bloco anterior, um resumo das transações, a hora e um campo livre chamado [[nonce|nonce]]. O minerador passa esse cabeçalho pela função [[sha256-duplo|SHA-256 duplo]] e obtém um número enorme.",
      "O bloco só é válido se esse número for menor que o [[hash-alvo|hash-alvo]]. Como não dá para prever o resultado, o jeito é mudar o nonce e tentar de novo, bilhões de vezes por segundo.",
      "Pense em jogar dados querendo tirar um resultado abaixo de certo valor. Se o limite for baixo, você vai precisar de muitas jogadas. Nenhuma jogada fica “mais perto” da vitória que a anterior: cada uma é uma nova chance independente.",
      "Quando alguém acerta, transmite o bloco. Os outros nós refazem um único cálculo, confirmam que o hash está abaixo do alvo e passam a minerar em cima dele.",
    ],
    whyItMatters: "Entender o nonce mostra que a mineração não é um quebra-cabeça inteligente, e sim uma loteria em que mais tentativas por segundo significam mais chances.",
    deepDive: [
      {
        question: "E se o minerador testar todos os valores do nonce sem sucesso?",
        answer: "O nonce tem 32 bits, cerca de 4,3 bilhões de valores, que uma máquina moderna esgota em uma fração de segundo. Aí o minerador muda outra coisa: um campo extra dentro da [[transacao-coinbase|transação coinbase]] (o extraNonce) ou o horário. Isso altera o resumo das transações e abre um novo espaço de tentativas.",
      },
      {
        question: "Por que um hash “com muitos zeros na frente” é especial?",
        answer: "Um hash abaixo do alvo, escrito em hexadecimal, começa com vários zeros. Como cada resultado é imprevisível, achar um com tantos zeros exige, em média, um número enorme de tentativas. Ver esse hash é a prova de que o trabalho foi feito.",
      },
      {
        question: "Dá para trapacear escolhendo transações que geram um hash melhor?",
        answer: "Não de forma útil. Qualquer mudança no bloco gera um hash completamente diferente e imprevisível. Trocar transações é só mais uma forma de fazer uma nova tentativa, sem atalho.",
      },
    ],
    facts: [
      { term: "Tamanho do cabeçalho", value: "80 bytes" },
      { term: "Tamanho do nonce", value: "32 bits (~4,3 bilhões de valores)" },
      { term: "Critério de validade", value: "hash do cabeçalho ≤ alvo" },
      { term: "Custo de verificar", value: "Um único cálculo de hash" },
    ],
    related: ["proof-of-work", "dificuldade", "bloco-e-cabecalho", "hash"],
    technicalNote: "Campos do cabeçalho (80 bytes): version (4), prev_block_hash (32), merkle_root (32), time (4), nBits (4), nonce (4). Válido se SHA256(SHA256(header)), interpretado como inteiro de 256 bits little-endian, for ≤ alvo decodificado de nBits.",
  },
  {
    id: "dificuldade",
    section: "mineracao",
    title: "Ajuste de dificuldade",
    level: "intermediario",
    icon: Gauge,
    summary: "A cada 2016 blocos a rede recalibra o alvo para que, em média, saia um bloco a cada 10 minutos, com mais ou menos mineradores.",
    body: [
      "Se mais máquinas entram na mineração, os blocos começam a sair mais rápido. Se muitas desligam, ficam mais lentos. Para manter o ritmo, o Bitcoin ajusta a [[dificuldade-alvo|dificuldade]] automaticamente.",
      "A cada 2016 blocos, cerca de duas semanas, cada nó compara o tempo real que esses blocos levaram com o tempo esperado de 20.160 minutos. Se foram rápidos demais, o alvo fica mais difícil; se foram lentos, mais fácil.",
      "É como um termostato: ninguém precisa mexer, ele reage sozinho à temperatura. Não existe comitê decidindo a dificuldade; a regra está no código que todos os nós executam.",
      "Para evitar saltos bruscos, cada ajuste é limitado a um fator de 4, para cima ou para baixo.",
    ],
    whyItMatters: "Graças ao ajuste, a emissão de novos bitcoins segue o calendário previsto, não importa quanto poder computacional entre ou saia da rede.",
    deepDive: [
      {
        question: "Se o hashrate dobrar, os bitcoins são emitidos mais rápido para sempre?",
        answer: "Só até o próximo ajuste. Durante aquele período os blocos saem mais rápido, mas na recalibragem a dificuldade sobe na mesma proporção e o ritmo volta para perto de 10 minutos.",
      },
      {
        question: "Os blocos saem exatamente a cada 10 minutos?",
        answer: "Não. Dez minutos é a média. Como achar um bloco é uma loteria, às vezes saem dois em um minuto e às vezes passa mais de uma hora sem nenhum. Ao longo de muitos blocos a média se aproxima do alvo.",
      },
      {
        question: "O que acontece se metade dos mineradores desligar de repente?",
        answer: "Os blocos passam a levar cerca de 20 minutos em média até o próximo ajuste, que pode demorar mais que duas semanas para chegar. Quando chega, a dificuldade cai e o ritmo se normaliza. Já houve quedas grandes de hashrate e a rede continuou funcionando.",
      },
    ],
    facts: [
      { term: "Período de ajuste", value: "2016 blocos (~2 semanas)" },
      { term: "Tempo esperado do período", value: "20.160 minutos" },
      { term: "Limite por ajuste", value: "Fator 4 (para cima ou para baixo)" },
      { term: "Quem decide", value: "Regra automática executada por cada nó" },
    ],
    related: ["nonce-e-hash-alvo", "proof-of-work", "halving", "hardware-asic-e-energia"],
    technicalNote: "novo_alvo = alvo_atual × (tempo_real / 1.209.600 s), com tempo_real limitado ao intervalo [302.400 s, 4.838.400 s]. Por um detalhe histórico, o tempo é medido entre o primeiro e o último bloco do período, cobrindo 2015 intervalos e não 2016.",
  },
  {
    id: "recompensa-e-coinbase",
    section: "mineracao",
    title: "Recompensa do bloco e coinbase",
    level: "iniciante",
    icon: Coins,
    summary: "Quem encontra um bloco recebe bitcoins novos mais as taxas das transações incluídas, por meio de uma transação especial: a coinbase.",
    body: [
      "Minerar custa caro, então por que alguém faria isso? Porque o vencedor de cada bloco ganha uma recompensa paga em bitcoin.",
      "Essa recompensa tem duas partes: o [[subsidio-de-bloco|subsídio]], que são bitcoins criados do zero, e as taxas pagas por quem enviou as transações daquele bloco. Hoje o subsídio é de 3,125 BTC por bloco.",
      "O pagamento vem na [[transacao-coinbase|transação coinbase]], sempre a primeira do bloco. Ela é a única transação que não gasta moedas anteriores: é por ela que todo bitcoin entra em circulação.",
      "Há um detalhe de segurança: a recompensa só pode ser gasta depois de mais 100 blocos. Essa [[maturidade-da-coinbase|maturidade]] evita problemas caso o bloco acabe descartado numa disputa entre mineradores.",
    ],
    whyItMatters: "A recompensa alinha interesses: o jeito mais lucrativo de usar muito poder computacional é proteger a rede, não atacá-la.",
    deepDive: [
      {
        question: "O minerador pode se pagar mais do que o permitido?",
        answer: "Não. Cada nó confere se a coinbase paga no máximo o subsídio vigente mais a soma das taxas. Se pagar um satoshi a mais, o bloco inteiro é rejeitado e todo o trabalho gasto nele é perdido.",
      },
      {
        question: "Por que esperar 100 blocos para gastar a recompensa?",
        answer: "Às vezes dois blocos são encontrados quase ao mesmo tempo e um deles acaba fora da cadeia principal. Se a recompensa já tivesse sido gasta, essas moedas sumiriam e os pagamentos feitos com elas seriam desfeitos. Cem blocos, cerca de 16 horas, tornam esse risco desprezível.",
      },
      {
        question: "O que acontece quando o subsídio acabar?",
        answer: "Por volta de 2140 o último satoshi será emitido. A partir daí os mineradores serão pagos apenas pelas taxas das transações. O protocolo já funciona assim hoje, só que com o subsídio somado.",
      },
    ],
    facts: [
      { term: "Subsídio atual", value: "3,125 BTC por bloco (desde abril/2024)" },
      { term: "Componentes da recompensa", value: "Subsídio + taxas das transações" },
      { term: "Maturidade", value: "100 blocos antes de poder gastar" },
      { term: "Mensagem no bloco gênese", value: "Manchete do jornal The Times de 03/01/2009" },
    ],
    related: ["halving", "taxas", "escassez-21-milhoes", "transacao", "satoshis"],
  },
  {
    id: "halving",
    section: "mineracao",
    title: "Halving",
    level: "iniciante",
    icon: Scissors,
    summary: "A cada 210.000 blocos, cerca de quatro anos, o subsídio dos mineradores cai pela metade. É assim que a emissão fica cada vez menor.",
    body: [
      "O ritmo de criação de novos bitcoins não é decidido por ninguém: está escrito nas regras. A cada 210.000 blocos, o [[subsidio-de-bloco|subsídio]] pago aos mineradores cai pela metade. Esse evento é o halving.",
      "Começou em 50 BTC por bloco em 2009. Caiu para 25 em 2012, 12,5 em 2016, 6,25 em 2020 e 3,125 em abril de 2024, no bloco 840.000. O próximo deve acontecer por volta de 2028, no bloco 1.050.000.",
      "É como uma torneira que fecha pela metade a cada quatro anos. Nunca fecha de uma vez, mas a vazão vai ficando tão pequena que, por volta de 2140, a última gota cai.",
      "Como a data é marcada por número de bloco, e não pelo calendário, o dia exato depende do ritmo da mineração. Mas o calendário de emissão é conhecido por todos desde o início.",
    ],
    whyItMatters: "O halving é o mecanismo que garante o limite de 21 milhões e torna a política monetária do Bitcoin previsível para qualquer pessoa.",
    deepDive: [
      {
        question: "Por que exatamente 21 milhões?",
        answer: "É a soma da série: 210.000 blocos × 50 BTC, mais 210.000 × 25, e assim por diante. Essa soma converge para pouco menos de 21 milhões. Por causa de arredondamentos em satoshis, o total final fica ligeiramente abaixo disso.",
      },
      {
        question: "Alguém pode cancelar um halving?",
        answer: "Seria preciso mudar as regras de consenso, e cada nó rejeitaria blocos que pagassem mais do que o permitido. Na prática, quem tentasse estaria criando uma rede separada, não alterando o Bitcoin que os outros usam.",
      },
      {
        question: "O que o halving muda para os mineradores?",
        answer: "Da noite para o dia, a receita em bitcoin por bloco cai pela metade. Mineradores com custos altos podem deixar de ser lucrativos e desligar máquinas; o ajuste de dificuldade então reequilibra a rede.",
      },
    ],
    facts: [
      { term: "Intervalo", value: "210.000 blocos (~4 anos)" },
      { term: "Histórico", value: "50 → 25 (2012) → 12,5 (2016) → 6,25 (2020) → 3,125 BTC (2024)" },
      { term: "Próximo", value: "~2028, bloco 1.050.000 (1,5625 BTC)" },
      { term: "Fim da emissão", value: "Por volta de 2140" },
    ],
    related: ["recompensa-e-coinbase", "escassez-21-milhoes", "satoshis", "dificuldade"],
    technicalNote: "subsídio(h) = 50 BTC >> floor(h / 210.000), em satoshis. Após 33 halvings o deslocamento zera o valor (a partir do bloco 6.930.000). Oferta máxima: 20.999.999,9769 BTC.",
  },
  {
    id: "pools-de-mineracao",
    section: "mineracao",
    title: "Pools de mineração",
    level: "intermediario",
    icon: Users,
    summary: "Mineradores se juntam em pools para receber pagamentos menores e frequentes em vez de esperar, talvez por anos, por um bloco inteiro.",
    body: [
      "Para um minerador pequeno, achar um bloco sozinho é como ganhar na loteria: pode levar anos. Por isso a maioria se junta a um [[pool-de-mineracao|pool de mineração]], que soma o poder de muita gente.",
      "O pool distribui o trabalho e, quando alguém do grupo encontra um bloco, a recompensa é dividida conforme a contribuição de cada um. É parecido com um bolão: a chance de cada aposta não muda, mas o prêmio chega com mais regularidade.",
      "Para medir quem contribuiu, o pool aceita “quase acertos”: hashes que não batem o alvo da rede, mas batem um alvo bem mais fácil. Essas provas parciais, chamadas shares, mostram quanto trabalho cada um fez.",
    ],
    whyItMatters: "Pools tornam a mineração viável para mais gente, mas também concentram a escolha das transações nas mãos de poucos operadores.",
    deepDive: [
      {
        question: "O pool controla as máquinas dos mineradores?",
        answer: "Não diretamente. O minerador pode trocar de pool a qualquer momento. Mas, no modelo mais comum, é o operador do pool quem monta o bloco e escolhe as transações; os participantes só calculam hashes.",
      },
      {
        question: "Pools grandes são um risco para o Bitcoin?",
        answer: "São um ponto de atenção. Se poucos pools somarem a maioria do [[hashrate|hashrate]], eles poderiam coordenar censura de transações. Por isso há protocolos, como o Stratum V2, que permitem que cada minerador monte seu próprio bloco.",
      },
      {
        question: "Como o pool impede que alguém esconda um bloco vencedor?",
        answer: "O minerador não tem como receber a recompensa por fora: o bloco montado pelo pool já paga a [[transacao-coinbase|coinbase]] para o endereço do pool. Mudar isso geraria outro bloco, com outro hash, invalidando o achado.",
      },
    ],
    facts: [
      { term: "Prova de contribuição", value: "Shares (hashes abaixo de um alvo mais fácil)" },
      { term: "Formas de pagamento comuns", value: "PPS, FPPS e PPLNS" },
      { term: "Protocolos de comunicação", value: "Stratum V1 e Stratum V2" },
    ],
    related: ["proof-of-work", "ataque-51", "recompensa-e-coinbase", "mempool"],
  },
  {
    id: "hardware-asic-e-energia",
    section: "mineracao",
    title: "Hardware ASIC e energia",
    level: "intermediario",
    icon: Cpu,
    summary: "A mineração começou em computadores comuns e hoje usa chips especializados. A disputa é por eletricidade barata e eficiência.",
    body: [
      "Em 2009 dava para minerar com o processador de um computador de casa. Depois vieram as placas de vídeo e, a partir de 2013, os [[asic|ASICs]]: chips que fazem só uma coisa, calcular [[sha256-duplo|SHA-256 duplo]], muito melhor que qualquer equipamento genérico.",
      "Hoje um computador comum não tem chance nenhuma. A competição é entre máquinas especializadas, e o que define o lucro é quanto hash elas produzem por unidade de energia e quanto custa essa energia.",
      "Por isso mineradores procuram eletricidade sobrando: usinas com excesso de produção, gás que seria queimado à toa, regiões frias que ajudam a resfriar as máquinas. Eles funcionam como compradores flexíveis, que podem desligar quando a energia fica cara.",
      "O alto consumo é consequência direta do desenho: a segurança vem de ser caro atacar. Esse gasto é o “muro” que protege o histórico de transações.",
    ],
    whyItMatters: "Entender o hardware e a energia explica onde a mineração acontece, por que ela muda de lugar e qual o custo real de atacar a rede.",
    deepDive: [
      {
        question: "Ainda vale a pena minerar em casa?",
        answer: "Como negócio, raramente. Um ASIC é barulhento, esquenta muito e depende de energia barata para dar retorno. Algumas pessoas mineram em pequena escala por hobby, para aquecer ambientes ou para apoiar a descentralização.",
      },
      {
        question: "Como se mede a eficiência de um ASIC?",
        answer: "Em joules por terahash (J/TH): quanta energia a máquina gasta para fazer um trilhão de tentativas. Quanto menor o número, mais eficiente. Cada nova geração de chips reduz esse valor.",
      },
      {
        question: "O que é o hashrate da rede?",
        answer: "O [[hashrate|hashrate]] é a soma estimada de todas as tentativas por segundo de todos os mineradores. Ninguém mede isso diretamente: o valor é inferido pela dificuldade e pela velocidade com que os blocos estão saindo.",
      },
    ],
    facts: [
      { term: "Primeiros ASICs de Bitcoin", value: "2013" },
      { term: "Métrica de eficiência", value: "Joules por terahash (J/TH)" },
      { term: "Principal custo operacional", value: "Eletricidade" },
      { term: "Unidade de hashrate", value: "hashes por segundo (TH/s, PH/s, EH/s)" },
    ],
    related: ["proof-of-work", "dificuldade", "pools-de-mineracao", "hash"],
  },
  {
    id: "nos-completos",
    section: "mineracao",
    title: "Nós completos",
    level: "iniciante",
    icon: Server,
    summary: "Um nó completo verifica sozinho cada bloco e transação. Quem roda um não precisa confiar em ninguém para saber o que é válido.",
    body: [
      "Mineradores propõem blocos, mas quem decide se eles valem são os [[no-completo|nós completos]]. Um nó é um computador rodando um software, como o Bitcoin Core, que baixa todo o histórico e confere cada regra.",
      "Se um minerador tenta incluir uma transação falsa ou se pagar demais, os nós simplesmente rejeitam o bloco. Não importa quanta energia ele gastou: bloco inválido não entra.",
      "É como conferir o troco você mesmo em vez de confiar no caixa. Quem roda um nó não depende de nenhuma empresa para saber se recebeu um pagamento de verdade.",
      "Rodar um nó não exige máquina especial: um computador comum com bom espaço em disco e internet estável dá conta. E não é preciso minerar para isso.",
    ],
    whyItMatters: "Milhares de nós independentes são o que impede mineradores, empresas ou qualquer grupo de mudar as regras do Bitcoin por conta própria.",
    deepDive: [
      {
        question: "Qual a diferença entre minerador e nó?",
        answer: "O minerador gasta energia para propor blocos. O nó verifica e repassa blocos e transações. Todo minerador precisa de um nó para saber o que minerar, mas a maioria dos nós não minera nada.",
      },
      {
        question: "Preciso guardar o histórico inteiro?",
        answer: "Não. Um nó em modo “podado” (pruned) verifica tudo desde o primeiro bloco, mas depois apaga os blocos antigos e guarda só o estado atual e os mais recentes. Ele continua validando as regras com a mesma segurança.",
      },
      {
        question: "Quanto tempo leva para um nó novo ficar pronto?",
        answer: "A primeira sincronização baixa e verifica todos os blocos desde 2009. Dependendo do computador e da internet, leva de algumas horas a alguns dias. Depois disso, acompanhar os blocos novos é leve.",
      },
    ],
    facts: [
      { term: "Software mais usado", value: "Bitcoin Core" },
      { term: "Tamanho do histórico", value: "Centenas de gigabytes, e crescendo" },
      { term: "Modo econômico", value: "Pruned: verifica tudo, guarda só o recente" },
      { term: "Precisa minerar?", value: "Não" },
    ],
    related: ["regras-de-consenso", "blockchain", "soft-fork-e-hard-fork", "confirmacoes"],
  },
  {
    id: "regras-de-consenso",
    section: "mineracao",
    title: "Regras de consenso",
    level: "intermediario",
    icon: Scale,
    summary: "O conjunto de regras que todo nó aplica para aceitar ou rejeitar um bloco. Quem quebra uma delas fica de fora da rede.",
    body: [
      "Regras de consenso são as leis do Bitcoin: quanto pode ser emitido por bloco, que ninguém gasta o mesmo bitcoin duas vezes, que assinaturas devem ser válidas, qual o tamanho máximo de um bloco, entre outras.",
      "Cada nó aplica essas regras de forma independente. Se todos usam as mesmas regras, todos chegam à mesma conclusão sobre quem tem o quê, sem precisar conversar entre si.",
      "Pense num jogo de xadrez entre desconhecidos: ninguém precisa de juiz, porque os dois conhecem as regras e recusam um lance ilegal. No Bitcoin, um bloco com lance ilegal é ignorado por todo mundo.",
      "Dentro dessas regras, a disputa entre versões do histórico é resolvida pela [[cadeia-com-mais-trabalho|cadeia com mais trabalho]]. Fora delas, nenhuma quantidade de trabalho resolve.",
    ],
    whyItMatters: "Saber que as regras são verificadas por cada usuário explica por que o Bitcoin é difícil de mudar e por que isso é visto como uma qualidade.",
    deepDive: [
      {
        question: "Regras de consenso e regras de política são a mesma coisa?",
        answer: "Não. Regras de consenso definem se um bloco é válido. Regras de política são preferências locais de cada nó, como o valor mínimo de taxa para repassar uma transação da mempool. Um nó pode ter políticas diferentes sem sair da rede.",
      },
      {
        question: "Os mineradores podem mudar as regras?",
        answer: "Sozinhos, não. Se mineradores produzirem blocos que quebram as regras, os nós os rejeitam e esses blocos não valem nada para quem usa a rede. Mineradores escolhem a ordem das transações, não as leis do sistema.",
      },
      {
        question: "Quem escreve essas regras?",
        answer: "Elas estão no software, que é aberto. Mudanças são propostas publicamente, frequentemente como BIPs, discutidas por anos e só valem se os usuários escolherem rodar o software atualizado.",
      },
    ],
    facts: [
      { term: "Exemplos", value: "Limite de emissão, assinaturas válidas, sem gasto duplo" },
      { term: "Quem aplica", value: "Cada nó completo, de forma independente" },
      { term: "Desempate entre cadeias válidas", value: "Mais trabalho acumulado" },
    ],
    related: ["nos-completos", "soft-fork-e-hard-fork", "bips", "proof-of-work"],
  },
  {
    id: "soft-fork-e-hard-fork",
    section: "mineracao",
    title: "Soft fork e hard fork",
    level: "avancado",
    icon: GitFork,
    summary: "Duas formas de mudar as regras: apertá-las (soft fork, compatível com nós antigos) ou afrouxá-las (hard fork, que exige todos atualizarem).",
    body: [
      "Mudar as regras de consenso de uma rede sem chefe é delicado. Existem dois caminhos, e a diferença está em como os nós que não atualizaram enxergam os blocos novos.",
      "Num soft fork, as regras ficam mais restritas: tudo que é válido pelas regras novas também é válido pelas antigas. Nós antigos continuam aceitando os blocos e seguem na mesma rede, mesmo sem entender a novidade. SegWit (2017) e Taproot (2021) foram soft forks.",
      "Num hard fork, algo antes proibido passa a ser permitido. Nós antigos rejeitam esses blocos. Se nem todos atualizam, a rede se divide em duas, cada uma com seu próprio histórico daí em diante.",
      "É como mudar o regulamento de um condomínio: proibir algo a mais (soft) não quebra quem já seguia o regulamento antigo; permitir algo antes proibido (hard) faz os moradores antigos acharem que todo mundo está quebrando a regra.",
    ],
    whyItMatters: "Esses conceitos explicam por que o Bitcoin evolui devagar e por que a comunidade prefere atualizações compatíveis com quem não quer ou não pode atualizar.",
    deepDive: [
      {
        question: "Como um soft fork é ativado?",
        answer: "Historicamente, por [[sinalizacao-de-mineradores|sinalização de mineradores]]: quando uma fração alta dos blocos de um período, como 90% em 2016 blocos no caso do Taproot, indica estar pronta, as regras passam a valer numa altura definida. A palavra final, porém, é dos nós que aplicam as regras.",
      },
      {
        question: "O Bitcoin já passou por uma divisão acidental?",
        answer: "Sim. Em março de 2013, uma diferença entre versões do Bitcoin Core fez parte da rede rejeitar um bloco que outra parte aceitava. Desenvolvedores e mineradores coordenaram a volta para uma única cadeia em poucas horas.",
      },
      {
        question: "Um soft fork pode prejudicar quem não atualizou?",
        answer: "O nó antigo continua seguindo a rede, mas verifica menos coisas: confia que os mineradores aplicaram as regras novas. Por isso é recomendado atualizar, embora não seja obrigatório para continuar usando o Bitcoin.",
      },
    ],
    facts: [
      { term: "Soft fork", value: "Regras mais restritas; nós antigos seguem compatíveis" },
      { term: "Hard fork", value: "Regras mais amplas; nós antigos rejeitam os blocos novos" },
      { term: "SegWit", value: "Soft fork ativado em agosto de 2017 (bloco 481.824)" },
      { term: "Taproot", value: "Soft fork ativado em novembro de 2021 (bloco 709.632)" },
    ],
    related: ["regras-de-consenso", "nos-completos", "segwit", "taproot", "bips"],
  },
  {
    id: "ataque-51",
    section: "mineracao",
    title: "Ataque de 51%",
    level: "avancado",
    icon: ShieldAlert,
    summary: "Quem controla a maior parte do poder de mineração pode reescrever blocos recentes e censurar transações, mas não roubar bitcoins de ninguém.",
    body: [
      "Como a rede segue a [[cadeia-com-mais-trabalho|cadeia com mais trabalho]], quem tiver mais poder de mineração que todos os outros somados pode, em tese, construir uma versão alternativa do histórico recente e fazê-la vencer.",
      "O uso típico seria um [[gasto-duplo|gasto duplo]]: pagar uma loja, receber a mercadoria e depois publicar uma cadeia em que aquele pagamento nunca aconteceu. O atacante também poderia recusar transações específicas, censurando-as.",
      "Mas há limites rígidos. O atacante não consegue gastar bitcoins de outras pessoas, porque não tem as chaves privadas, nem criar moedas além do permitido, porque os nós rejeitariam os blocos.",
      "E o custo é enorme: seria preciso mais equipamento e energia do que toda a mineração honesta do planeta. Além disso, um ataque visível abalaria a confiança no próprio bitcoin que o atacante teria ganho.",
    ],
    whyItMatters: "Conhecer esse ataque explica por que se espera várias confirmações em pagamentos grandes e por que a descentralização da mineração importa.",
    deepDive: [
      {
        question: "Por que 6 confirmações é um número tão citado?",
        answer: "Cada bloco a mais em cima de uma transação exige que o atacante refaça mais trabalho. O whitepaper mostra que, com menos da metade do poder, a chance de alcançar a cadeia honesta cai exponencialmente a cada bloco. Seis blocos, cerca de uma hora, viraram uma convenção prática para valores altos.",
      },
      {
        question: "Com 40% do poder dá para fazer algum estrago?",
        answer: "A chance de reverter algumas confirmações não é zero, mas diminui rapidamente com o número de blocos. Com menos da metade, o atacante tende a ficar para trás com o tempo, enquanto com mais da metade ele acabaria alcançando a cadeia honesta.",
      },
      {
        question: "O que a rede pode fazer contra um ataque assim?",
        answer: "Usuários podem esperar mais confirmações, mineradores podem trocar de pool para desconcentrar o poder e, em último caso, a comunidade pode discutir mudanças de regras. A melhor defesa, porém, é a própria dispersão do [[hashrate|hashrate]] entre muitos participantes independentes.",
      },
    ],
    facts: [
      { term: "Pode fazer", value: "Gasto duplo dos próprios bitcoins e censura" },
      { term: "Não pode fazer", value: "Roubar moedas alheias ou emitir além do limite" },
      { term: "Defesa do usuário", value: "Esperar mais confirmações" },
      { term: "Custo", value: "Superar todo o poder de mineração honesto" },
    ],
    related: ["proof-of-work", "confirmacoes", "pools-de-mineracao", "chave-privada", "regras-de-consenso"],
  },
];
