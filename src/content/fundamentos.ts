import { Bitcoin, Scale, Gem, Network, ScrollText, Coins, SearchCheck, Landmark } from "lucide-react";
import type { Concept } from "./types";

export const fundamentos: Concept[] = [
  {
    id: "o-que-e-bitcoin",
    section: "fundamentos",
    title: "O que é Bitcoin",
    level: "iniciante",
    icon: Bitcoin,
    summary: "Um dinheiro digital que funciona sem banco nem governo no meio: as regras são públicas e verificadas por qualquer pessoa.",
    body: [
      "Bitcoin é um dinheiro que existe só na internet e que não pertence a nenhuma empresa ou país. Em vez de um banco anotar quem tem quanto, milhares de computadores espalhados pelo mundo guardam a mesma anotação e conferem uns aos outros.",
      "Pense num caderno de contas copiado em milhares de casas. Se alguém tentar rasurar a sua cópia, as outras não batem e a rasura é rejeitada. Esse caderno é a [[livro-razao|livro-razão]] do Bitcoin, e os computadores que o guardam formam uma [[rede-p2p|rede ponto a ponto]].",
      "A palavra aparece de duas formas. “Bitcoin”, com maiúscula, costuma indicar o sistema: a rede e suas regras. “bitcoin” ou “BTC”, com minúscula, indica a unidade de dinheiro que circula nesse sistema.",
      "O grande feito técnico foi resolver o [[gasto-duplo|gasto duplo]] sem um [[terceiro-confiavel|terceiro confiável]]. Arquivos digitais podem ser copiados à vontade; o Bitcoin garante que uma mesma moeda não seja gasta duas vezes, sem precisar de um banco para isso.",
    ],
    whyItMatters: "Entender o que o Bitcoin é (e o que não é) evita confusões comuns e é a base para todos os outros conceitos deste catálogo.",
    deepDive: [
      {
        question: "Bitcoin é uma empresa?",
        answer: "Não. Não há sede, CEO nem conta bancária central. O software é de [[codigo-aberto|código aberto]] e qualquer pessoa pode rodá-lo, ler o código ou propor melhorias.",
      },
      {
        question: "Quem garante que o bitcoin vale algo?",
        answer: "Ninguém garante um preço. O valor surge de quem aceita trocá-lo por bens e serviços, como acontece com qualquer bem. O que o protocolo garante são as regras: quantidade limitada, transações válidas e histórico difícil de alterar.",
      },
      {
        question: "Preciso comprar um bitcoin inteiro?",
        answer: "Não. Cada bitcoin se divide em 100.000.000 de partes chamadas [[sat|satoshis]], então dá para ter e enviar frações bem pequenas.",
      },
    ],
    facts: [
      { term: "Criação", value: "Whitepaper em 31/10/2008; rede ativa desde 03/01/2009" },
      { term: "Símbolo", value: "BTC (também XBT em alguns sistemas)" },
      { term: "Oferta máxima", value: "~21 milhões de BTC" },
      { term: "Menor unidade", value: "1 satoshi = 0,00000001 BTC" },
    ],
    related: ["propriedades-do-dinheiro", "descentralizacao", "blockchain", "escassez-21-milhoes"],
  },
  {
    id: "propriedades-do-dinheiro",
    section: "fundamentos",
    title: "Propriedades do dinheiro",
    level: "iniciante",
    icon: Scale,
    summary: "Escassez, durabilidade, divisibilidade, portabilidade, fungibilidade e verificabilidade: o que faz algo funcionar como dinheiro.",
    body: [
      "Ao longo da história, muita coisa já serviu de dinheiro: sal, conchas, gado, ouro, papel. As que funcionaram melhor tinham características em comum, como ser difícil de produzir, durar bastante e ser fácil de dividir e transportar.",
      "O ouro é escasso e durável, mas é pesado e difícil de dividir em pedaços pequenos. O real é fácil de dividir e transportar via Pix, mas o Banco Central pode emitir mais quando quiser, o que gera [[inflacao-monetaria|inflação monetária]].",
      "O Bitcoin foi desenhado para reunir várias dessas qualidades. Tem [[oferta-maxima|oferta máxima]] fixa, se divide em sats, viaja pela internet para qualquer lugar e pode ser verificado por qualquer pessoa com um computador comum.",
      "Nenhum dinheiro é perfeito em tudo. O Bitcoin, por exemplo, tem preço muito volátil em relação ao real, e sua fungibilidade não é total, porque o histórico das moedas é público.",
    ],
    whyItMatters: "Comparar propriedades ajuda a entender por que o Bitcoin foi projetado como foi, em vez de aceitar ou rejeitar a ideia por impulso.",
    deepDive: [
      {
        question: "O que é fungibilidade?",
        answer: "É quando uma unidade pode ser trocada por outra igual sem diferença. Uma nota de R$ 10 vale o mesmo que qualquer outra. No Bitcoin, como o histórico é público, algumas moedas podem ser tratadas de forma diferente por causa do seu passado.",
      },
      {
        question: "O que significa verificabilidade?",
        answer: "É a facilidade de confirmar que o dinheiro é autêntico. Checar ouro exige teste de laboratório; checar uma nota exige atenção a marcas de segurança. Um [[no-validador|nó]] do Bitcoin confere matematicamente cada moeda recebida.",
      },
    ],
    facts: [
      { term: "Escassez", value: "Ouro: limitada pela natureza; BTC: limitada por regra de software" },
      { term: "Divisibilidade", value: "Real: centavos; BTC: 8 casas decimais" },
      { term: "Portabilidade", value: "BTC pode ir a qualquer lugar com internet" },
      { term: "Durabilidade", value: "Depende de a rede continuar funcionando e de backups bem feitos" },
    ],
    related: ["o-que-e-bitcoin", "escassez-21-milhoes", "satoshis", "bitcoin-vs-sistema-bancario"],
  },
  {
    id: "escassez-21-milhoes",
    section: "fundamentos",
    title: "Escassez: o limite de 21 milhões",
    level: "iniciante",
    icon: Gem,
    summary: "Nunca existirão mais que ~21 milhões de bitcoins. A emissão é previsível e cai pela metade a cada 210.000 blocos.",
    body: [
      "Novos bitcoins entram em circulação como prêmio para quem minera blocos. Esse prêmio começou em 50 BTC por bloco e cai pela metade a cada 210.000 blocos, cerca de quatro anos, num evento chamado halving.",
      "Somando todos os prêmios ao longo do tempo, o total se aproxima de 21 milhões sem nunca passar disso. É como uma torneira que vai fechando aos poucos: no começo jorrava, hoje pinga, e por volta de 2140 vai parar.",
      "Desde o halving de abril de 2024 (bloco 840.000), cada bloco cria 3,125 BTC. O próximo halving está previsto para cerca de 2028, no bloco 1.050.000, quando o prêmio cairá para 1,5625 BTC.",
      "Esse limite faz parte das [[regras-de-consenso|regras de consenso]]. Se um minerador criar mais bitcoins do que o permitido, os nós rejeitam o bloco inteiro, como um caixa que recusa uma nota falsa.",
    ],
    whyItMatters: "A oferta previsível é uma das maiores diferenças em relação ao real, cuja quantidade em circulação é decidida por uma autoridade.",
    deepDive: [
      {
        question: "Por que exatamente 21 milhões?",
        answer: "Satoshi nunca explicou o número com detalhes. Ele sai da conta: 210.000 blocos × 50 BTC = 10,5 milhões no primeiro ciclo, e a soma dos ciclos seguintes, cada um com metade, converge para o dobro disso.",
      },
      {
        question: "Bitcoins perdidos diminuem a oferta?",
        answer: "Na prática, sim. Quem perde a chave privada perde o acesso para sempre. Essas moedas continuam registradas, mas ninguém consegue movê-las.",
      },
      {
        question: "Dá para mudar o limite?",
        answer: "Seria preciso convencer a grande maioria dos usuários a rodar um software com regras novas. Cada nó decide o que aceita, e o limite é visto como uma das regras mais importantes do sistema, então a mudança é extremamente improvável.",
      },
    ],
    facts: [
      { term: "Oferta máxima", value: "~20.999.999,98 BTC" },
      { term: "Recompensa atual", value: "3,125 BTC por bloco (desde abril/2024)" },
      { term: "Próximo halving", value: "Bloco 1.050.000, previsto para ~2028" },
      { term: "Último satoshi emitido", value: "Previsto para por volta de 2140" },
    ],
    related: ["halving", "satoshis", "propriedades-do-dinheiro", "proof-of-work"],
    technicalNote: "A recompensa é calculada em satoshis com deslocamento de bits: subsidy = 50 * 100_000_000 >> (altura / 210_000). Como a divisão arredonda para baixo, a soma total fica um pouco abaixo de 21 milhões.",
  },
  {
    id: "descentralizacao",
    section: "fundamentos",
    title: "Descentralização",
    level: "intermediario",
    icon: Network,
    summary: "Sem dono, sem servidor central: as regras do Bitcoin são aplicadas por milhares de participantes independentes.",
    body: [
      "Num sistema centralizado, uma empresa ou órgão controla tudo: pode congelar contas, mudar regras ou simplesmente sair do ar. Isso cria um [[ponto-unico-de-falha|ponto único de falha]].",
      "No Bitcoin, o papel de guardar e conferir o histórico é dividido entre milhares de [[no-validador|nós]] em vários países. Cada nó tem sua própria cópia e confere tudo sozinho, sem pedir licença a ninguém.",
      "É parecido com um idioma: ninguém é dono do português, mas milhões de pessoas o usam e mantêm suas regras vivas. Mudar uma regra exige que muita gente aceite a mudança.",
      "Essa distribuição dá ao Bitcoin [[resistencia-a-censura|resistência à censura]]: nenhuma autoridade sozinha consegue bloquear uma transação válida ou apagar o saldo de alguém.",
    ],
    whyItMatters: "A descentralização é o que torna as outras promessas do Bitcoin, como oferta fixa e transações sem bloqueio, difíceis de quebrar.",
    deepDive: [
      {
        question: "Descentralizado quer dizer que ninguém tem poder?",
        answer: "Não exatamente. Mineradores, desenvolvedores, empresas e usuários têm influência. A diferença é que nenhum deles consegue impor regras sozinho, porque cada nó decide o que aceita.",
      },
      {
        question: "E se um país proibir o Bitcoin?",
        answer: "Ele pode dificultar o uso dentro do seu território, mas não consegue desligar a rede global, que continua rodando em outros lugares.",
      },
      {
        question: "Como eu participo da descentralização?",
        answer: "Rodando o seu próprio nó e guardando as suas próprias chaves. Quanto mais pessoas verificam por conta própria, mais difícil é alguém impor regras falsas.",
      },
    ],
    facts: [
      { term: "Servidor central", value: "Não existe" },
      { term: "Quem valida", value: "Qualquer pessoa que rode um nó" },
      { term: "Quem escreve blocos", value: "Mineradores, seguindo as regras dos nós" },
    ],
    related: ["nos-completos", "nao-confie-verifique", "proof-of-work", "bitcoin-vs-sistema-bancario"],
  },
  {
    id: "whitepaper-e-satoshi",
    section: "fundamentos",
    title: "O whitepaper e Satoshi Nakamoto",
    level: "iniciante",
    icon: ScrollText,
    summary: "Em 31/10/2008, alguém sob o nome Satoshi Nakamoto publicou 9 páginas que descreviam um dinheiro eletrônico sem intermediários.",
    body: [
      "O Bitcoin começou com um texto curto, o [[whitepaper|whitepaper]] “Bitcoin: A Peer-to-Peer Electronic Cash System”, enviado a uma lista de discussão sobre criptografia em 31 de outubro de 2008.",
      "O autor assinou como [[satoshi-nakamoto|Satoshi Nakamoto]]. Até hoje não se sabe quem é essa pessoa, ou grupo. Ele participou de fóruns e do desenvolvimento até cerca de 2010–2011 e depois se afastou.",
      "Em 03 de janeiro de 2009 foi minerado o [[bloco-genese|bloco gênese]]. Nele Satoshi deixou uma manchete do jornal britânico The Times sobre o socorro do governo aos bancos, uma marca de data e, para muitos, um recado sobre o momento.",
      "O sumiço do criador acabou sendo uma vantagem: não há fundador para prender, subornar ou seguir cegamente. O projeto passou a depender só das suas regras e da comunidade.",
    ],
    whyItMatters: "Conhecer a origem ajuda a entender os objetivos do Bitcoin e a desconfiar de quem diz falar em nome do criador.",
    deepDive: [
      {
        question: "O whitepaper é difícil de ler?",
        answer: "Tem partes técnicas, mas é curto e as primeiras seções são acessíveis. Vale a leitura para ver como o problema do [[gasto-duplo|gasto duplo]] foi enfrentado.",
      },
      {
        question: "O que é o Bitcoin Pizza Day?",
        answer: "Em 22/05/2010, Laszlo Hanyecz pagou 10.000 BTC por duas pizzas. É lembrado como uma das primeiras compras de um produto físico com bitcoin.",
      },
      {
        question: "Satoshi ainda tem bitcoins?",
        answer: "Estima-se que endereços ligados aos primeiros blocos minerados por ele guardem cerca de 1 milhão de BTC, que nunca foram movimentados. A estimativa é indireta e não há confirmação oficial.",
      },
    ],
    facts: [
      { term: "Whitepaper", value: "31/10/2008, 9 páginas" },
      { term: "Bloco gênese", value: "03/01/2009" },
      { term: "Mensagem no gênese", value: "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks" },
      { term: "Pizza Day", value: "22/05/2010, 10.000 BTC por duas pizzas" },
    ],
    related: ["o-que-e-bitcoin", "blockchain", "proof-of-work"],
  },
  {
    id: "satoshis",
    section: "fundamentos",
    title: "Satoshis: os centavos do bitcoin",
    level: "iniciante",
    icon: Coins,
    summary: "1 bitcoin = 100.000.000 satoshis. Ninguém precisa comprar um bitcoin inteiro para usar a rede.",
    body: [
      "Assim como o real se divide em centavos, o bitcoin se divide em [[sat|satoshis]], ou “sats”. A diferença é a escala: são 100 milhões de sats em cada bitcoin, oito casas depois da vírgula.",
      "Muita gente se assusta com o preço de um bitcoin inteiro e acha que não dá para participar. Mas é como comprar arroz a granel: você leva só a quantidade que quiser.",
      "Por dentro, o protocolo nem usa “bitcoin” como unidade. Todos os valores das transações são registrados em números inteiros de satoshis, e a vírgula é só uma forma de mostrar para pessoas.",
    ],
    whyItMatters: "Pensar em sats facilita entender taxas, pequenos pagamentos e quantias do dia a dia.",
    deepDive: [
      {
        question: "Por que o nome satoshi?",
        answer: "É uma homenagem ao criador, [[satoshi-nakamoto|Satoshi Nakamoto]]. O nome foi adotado pela comunidade depois que ele se afastou.",
      },
      {
        question: "Dá para dividir um satoshi?",
        answer: "Na blockchain, não: o satoshi é a menor unidade registrável. Em camadas como a Lightning Network existem frações chamadas milisatoshis, usadas no cálculo interno de pagamentos.",
      },
    ],
    facts: [
      { term: "1 BTC", value: "100.000.000 sats" },
      { term: "1 sat", value: "0,00000001 BTC" },
      { term: "Casas decimais", value: "8" },
      { term: "Oferta máxima em sats", value: "~2,1 quatrilhões" },
    ],
    related: ["escassez-21-milhoes", "taxas", "lightning-network", "o-que-e-bitcoin"],
  },
  {
    id: "nao-confie-verifique",
    section: "fundamentos",
    title: "Não confie, verifique",
    level: "intermediario",
    icon: SearchCheck,
    summary: "No Bitcoin você não precisa acreditar na palavra de ninguém: pode conferir saldos, emissão e regras com seu próprio nó.",
    body: [
      "“Don't trust, verify” é um lema da comunidade Bitcoin. A ideia é que o sistema foi feito para que cada pessoa possa checar tudo por conta própria, em vez de confiar em bancos, empresas ou influenciadores.",
      "Quando você roda um [[no-validador|nó]], ele baixa o histórico desde o [[bloco-genese|bloco gênese]] e confere cada transação e cada bloco. Se algo violar as regras, seu nó simplesmente rejeita.",
      "É como conferir o troco no caixa em vez de aceitar o que o atendente disser. Na maioria das vezes está certo, mas é a possibilidade de conferir que mantém todo mundo honesto.",
      "Na prática, quem usa a carteira de uma empresa ou um aplicativo leve está confiando em alguém para fazer essa verificação. Isso não é errado, mas vale saber onde a confiança está.",
    ],
    whyItMatters: "Verificar por conta própria protege você de golpes, saldos falsos e mudanças de regra que não aceitou.",
    deepDive: [
      {
        question: "Preciso de um computador potente para verificar?",
        answer: "Não. Um nó roda em computadores comuns ou em mini PCs dedicados. O que exige mais é espaço em disco e uma conexão estável, não poder de processamento.",
      },
      {
        question: "O que eu consigo verificar com um nó?",
        answer: "Que seus bitcoins existem e estão confirmados, que nenhuma regra foi quebrada, que a emissão total está dentro do limite e que o histórico é o de maior trabalho acumulado.",
      },
    ],
    facts: [
      { term: "Lema", value: "Don't trust, verify" },
      { term: "Ferramenta principal", value: "Um nó completo (ex.: Bitcoin Core)" },
      { term: "Custo de verificar", value: "Hardware comum e algumas horas ou dias para sincronizar" },
    ],
    related: ["nos-completos", "descentralizacao", "autocustodia", "golpes-comuns"],
  },
  {
    id: "bitcoin-vs-sistema-bancario",
    section: "fundamentos",
    title: "Bitcoin vs. sistema bancário",
    level: "intermediario",
    icon: Landmark,
    summary: "No banco, alguém guarda e autoriza por você. No Bitcoin, quem tem as chaves tem o controle, com mais liberdade e mais responsabilidade.",
    body: [
      "Quando você faz um Pix, o dinheiro não sai voando da sua mão: o banco atualiza números no sistema dele e no do Banco Central. Você depende de que essas instituições estejam no ar, aprovem a operação e não bloqueiem sua conta.",
      "No Bitcoin, quem controla a chave privada controla os bitcoins. Uma transação é válida se tiver a assinatura correta, não importa o dia, a hora ou o país. Não há horário bancário nem gerente para aprovar.",
      "A contrapartida é a responsabilidade. Se você esquecer a senha do banco, há um processo de recuperação. Se perder sua seed e suas chaves, ninguém pode devolver seus bitcoins, e transações confirmadas não podem ser estornadas.",
      "Também há diferenças de privacidade. O banco conhece sua identidade, mas o público não vê seu extrato. No Bitcoin, todas as transações são públicas, ligadas a endereços em vez de nomes, num modelo de [[pseudonimato|pseudonimato]].",
    ],
    whyItMatters: "Saber o que se ganha e o que se assume ao sair do modelo bancário evita perdas e expectativas erradas.",
    deepDive: [
      {
        question: "O Bitcoin é mais rápido que o Pix?",
        answer: "Para pagamentos do dia a dia, não necessariamente. O Pix é quase instantâneo; uma transação on-chain leva em média ~10 minutos para a primeira confirmação. Camadas como a Lightning Network tornam pagamentos pequenos muito mais rápidos.",
      },
      {
        question: "Bitcoin rende juros como poupança?",
        answer: "Não por si só. O protocolo não paga juros. Serviços que prometem rendimento normalmente pegam a custódia dos seus bitcoins, o que traz o risco de [[terceiro-confiavel|depender de terceiros]] de novo.",
      },
      {
        question: "Bancos podem trabalhar com Bitcoin?",
        answer: "Podem oferecer compra, venda e custódia. Mas, nesse caso, o banco é quem controla as chaves e você volta a ter um saldo em nome de outra pessoa.",
      },
    ],
    facts: [
      { term: "Funcionamento", value: "Banco: horário e aprovação; BTC: 24h por dia, 7 dias por semana" },
      { term: "Estorno", value: "Banco: possível em alguns casos; BTC: não existe após confirmação" },
      { term: "Emissão", value: "Real: Banco Central; BTC: regra fixa do protocolo" },
      { term: "Recuperação de acesso", value: "Banco: pela agência; BTC: só com seu backup" },
    ],
    related: ["autocustodia", "chave-privada", "backup-da-seed", "privacidade", "lightning-network"],
  },
];
