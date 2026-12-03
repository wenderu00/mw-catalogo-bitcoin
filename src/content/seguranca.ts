import { ShieldAlert, Archive, PhoneOff, EyeOff, Repeat, Shuffle, Server, HeartHandshake } from "lucide-react";
import type { Concept } from "./types";

export const seguranca: Concept[] = [
  {
    id: "golpes-comuns",
    section: "seguranca",
    title: "Golpes comuns",
    level: "iniciante",
    icon: ShieldAlert,
    summary: "Promessas de lucro fácil, pressa e pedidos da sua seed: os padrões que se repetem em quase todo golpe envolvendo bitcoin.",
    body: [
      "Transações em bitcoin não têm botão de estorno. Por isso, golpistas não precisam invadir a rede — basta convencer você a enviar as moedas ou entregar a seed.",
      "Os padrões se repetem: “envie 0,1 e receba 0,2 de volta”, rendimento garantido todo mês, [[piramide-financeira|pirâmides]] que pagam com o dinheiro de quem entrou depois, perfis falsos de celebridades e “investidores” que surgem em aplicativos de namoro.",
      "Quase todos usam [[engenharia-social|engenharia social]]: criam urgência, prometem exclusividade ou provocam medo. Golpe bom não parece golpe; parece oportunidade.",
      "A regra de ouro: ninguém legítimo vai pedir sua seed, e ninguém dobra dinheiro de graça. Se a oferta exige que você aja agora, pare e desconfie.",
    ],
    whyItMatters: "A maior parte das perdas de bitcoin não vem de falhas técnicas, mas de pessoas enganadas. Reconhecer o padrão é a melhor defesa.",
    deepDive: [
      {
        question: "Por que não dá para cancelar uma transação enviada a um golpista?",
        answer: "Uma vez confirmada, a transação faz parte do histórico que milhares de nós validaram. Não há central que possa revertê-la — a mesma propriedade que protege você de bloqueios também impede estornos.",
      },
      {
        question: "Como identificar uma pirâmide?",
        answer: "Rendimento fixo e alto, bônus por indicar amigos, explicações vagas sobre a origem do lucro e dificuldade para sacar. Bitcoin não gera rendimento sozinho; quem promete isso está pagando com dinheiro de outra pessoa.",
      },
      {
        question: "E o endereço trocado na hora de colar?",
        answer: "Um [[malware-de-clipboard|malware de área de transferência]] pode substituir o endereço copiado. Sempre confira os primeiros e os últimos caracteres — de preferência na tela de uma hardware wallet.",
      },
    ],
    facts: [
      { term: "Estorno", value: "Não existe em transações confirmadas" },
      { term: "Sinal de alerta nº 1", value: "Pedido da seed ou da chave privada" },
      { term: "Sinal de alerta nº 2", value: "Rendimento garantido ou “dobre seus bitcoins”" },
      { term: "Arma principal do golpista", value: "Urgência e ganância" },
    ],
    related: ["phishing-e-falso-suporte", "backup-da-seed", "autocustodia", "hardware-wallet"],
  },
  {
    id: "backup-da-seed",
    section: "seguranca",
    title: "Backup da seed",
    level: "iniciante",
    icon: Archive,
    summary: "A seed é a chave mestra dos seus bitcoins. Um bom backup é offline, durável, bem guardado e nunca fotografado.",
    body: [
      "As 12 ou 24 palavras da seed recriam todas as chaves da sua carteira. Quem tiver essas palavras tem seus bitcoins — e, se você perdê-las junto com o aparelho, ninguém poderá ajudar.",
      "Pense nela como a escritura e a chave de casa ao mesmo tempo. Não se tira foto da chave de casa para mandar no grupo da família, nem se guarda a escritura numa caixa de papelão no quintal.",
      "Anote à mão, no papel ou, melhor ainda, em placas de metal que resistem a fogo e água. Nada de print, nuvem, e-mail ou bloco de notas do celular.",
      "Guarde em local seguro e considere ter uma segunda cópia em outro endereço. Uma [[passphrase-bip39|passphrase]] adicional protege contra quem encontrar as palavras — mas também precisa de backup próprio.",
    ],
    whyItMatters: "Aparelhos quebram, são roubados e ficam obsoletos. O backup da seed é o que garante que seus bitcoins sobrevivem a tudo isso.",
    deepDive: [
      {
        question: "Por que não guardar a seed no celular ou na nuvem?",
        answer: "Tudo que está conectado pode ser acessado remotamente por malware, invasão de conta ou vazamento. Um papel ou metal guardado em casa só pode ser roubado por quem estiver fisicamente lá.",
      },
      {
        question: "Como testar se o backup funciona?",
        answer: "Antes de colocar valores altos, restaure a carteira a partir das palavras anotadas (em um aparelho de confiança) e confirme que os mesmos endereços aparecem. Um backup nunca testado é uma aposta.",
      },
      {
        question: "Vale dividir a seed em partes?",
        answer: "Dividir as palavras ao meio é arriscado: metade da seed reduz muito a dificuldade de adivinhar o resto, e perder uma parte significa perder tudo. Para dividir responsabilidade, multisig é a ferramenta adequada.",
      },
    ],
    facts: [
      { term: "Tamanho comum", value: "12 ou 24 palavras" },
      { term: "Mídia recomendada", value: "Papel ou metal, offline" },
      { term: "Nunca", value: "Foto, nuvem, e-mail ou digitar em sites" },
      { term: "Teste", value: "Restaurar antes de depositar valores altos" },
    ],
    related: ["seed-bip39", "chave-privada", "autocustodia", "multisig", "plano-de-heranca"],
  },
  {
    id: "phishing-e-falso-suporte",
    section: "seguranca",
    title: "Phishing e falso suporte",
    level: "iniciante",
    icon: PhoneOff,
    summary: "Sites clonados, aplicativos falsos e atendentes que pedem sua seed: como funcionam e como não cair.",
    body: [
      "[[phishing|Phishing]] é a pescaria digital: uma página, e-mail ou aplicativo idêntico ao verdadeiro, feito para você digitar dados sensíveis. Em bitcoin, o alvo costuma ser a seed.",
      "O [[falso-suporte|falso suporte]] aparece quando você pede ajuda em público: alguém responde rápido, simpático, e oferece resolver tudo — desde que você “valide a carteira” informando as palavras ou instalando um programa de acesso remoto.",
      "Também é comum receber um e-mail dizendo que sua carteira foi comprometida ou precisa de atualização urgente, com um link para um site falso. Anúncios patrocinados em buscadores também podem levar a cópias.",
      "Defesa simples: baixe software apenas do site oficial (digitado por você ou salvo nos favoritos), nunca siga links de mensagens e lembre que nenhum suporte de verdade pede a seed.",
    ],
    whyItMatters: "Uma única digitação da seed num site falso é suficiente para perder tudo, sem chance de recuperação.",
    deepDive: [
      {
        question: "Como saber se um aplicativo de carteira é verdadeiro?",
        answer: "Confira o desenvolvedor, o número de downloads e o link no site oficial do projeto. Projetos sérios publicam assinaturas e hashes dos arquivos para que você verifique o download.",
      },
      {
        question: "Uma hardware wallet pode pedir a seed no computador?",
        answer: "Não. A seed só deve ser digitada no próprio dispositivo, durante uma recuperação. Qualquer tela no computador ou no celular pedindo as palavras é golpe.",
      },
      {
        question: "Recebi uma hardware wallet que já veio com palavras anotadas. E agora?",
        answer: "Não use. A seed deve ser gerada pelo próprio aparelho na sua frente. Palavras pré-impressas significam que outra pessoa já conhece a chave.",
      },
    ],
    facts: [
      { term: "Alvo principal", value: "A seed ou acesso remoto ao computador" },
      { term: "Canal comum", value: "Redes sociais, e-mail e anúncios patrocinados" },
      { term: "Regra fixa", value: "Suporte legítimo nunca pede a seed" },
      { term: "Download seguro", value: "Apenas do site oficial, com verificação" },
    ],
    related: ["golpes-comuns", "backup-da-seed", "hardware-wallet", "nao-confie-verifique"],
  },
  {
    id: "privacidade",
    section: "seguranca",
    title: "Privacidade no Bitcoin",
    level: "intermediario",
    icon: EyeOff,
    summary: "Bitcoin não é anônimo: é pseudônimo. Toda transação é pública, e hábitos simples decidem o quanto se descobre sobre você.",
    body: [
      "No Bitcoin, o histórico inteiro é público. Não aparecem nomes, só endereços e valores — isso é [[pseudonimato|pseudonimato]], não anonimato.",
      "É como usar um apelido num fórum: ninguém sabe quem você é até o dia em que o apelido aparece ligado ao seu nome. Basta um saque numa empresa que conhece seu cadastro ou um endereço publicado nas redes.",
      "Empresas de [[analise-de-blockchain|análise de blockchain]] usam heurísticas para juntar endereços de um mesmo dono. A mais conhecida é a [[heuristica-de-entrada-comum|heurística de entrada comum]]: entradas gastas juntas provavelmente pertencem à mesma pessoa.",
      "Boas práticas ajudam muito: não reutilizar endereços, usar [[coin-control|controle de moedas]], rodar o próprio nó e, quando fizer sentido, usar [[coinjoin|coinjoin]].",
    ],
    whyItMatters: "Privacidade financeira protege contra golpes direcionados, sequestros e exposição desnecessária do seu patrimônio.",
    deepDive: [
      {
        question: "O que o troco revela?",
        answer: "Quando você paga, a diferença volta como [[saida-de-troco|troco]] para um endereço seu. Quem observa costuma tentar descobrir qual saída é o pagamento e qual é o troco, e assim seguir seus próximos passos.",
      },
      {
        question: "Usar a carteira de outra pessoa ou empresa afeta a privacidade?",
        answer: "Sim. Se a carteira consulta servidores de terceiros, eles podem ver todos os seus endereços e seu IP. Conectar a carteira ao próprio nó evita esse vazamento.",
      },
      {
        question: "Privacidade é coisa de quem tem algo a esconder?",
        answer: "Não. Você fecha a porta do banheiro e não publica seu extrato bancário. Privacidade é proteção básica, não sinal de culpa.",
      },
    ],
    facts: [
      { term: "Modelo", value: "Pseudônimo, não anônimo" },
      { term: "Histórico", value: "Público e permanente" },
      { term: "Principal heurística", value: "Entrada comum (mesmo dono)" },
      { term: "Hábitos-chave", value: "Endereço novo, coin control, nó próprio" },
    ],
    related: ["reuso-de-endereco", "coinjoin", "rodar-seu-proprio-no", "utxo", "enderecos"],
  },
  {
    id: "reuso-de-endereco",
    section: "seguranca",
    title: "Reuso de endereço",
    level: "iniciante",
    icon: Repeat,
    summary: "Receber várias vezes no mesmo endereço expõe todo o seu histórico. Carteiras modernas geram um endereço novo para cada recebimento.",
    body: [
      "Endereços de bitcoin são baratos e infinitos: sua carteira consegue gerar quantos quiser a partir da mesma seed. Mesmo assim, muita gente repete o mesmo endereço.",
      "É como dar o mesmo número de conta para todo mundo e ainda deixar o extrato público: qualquer pagador passa a ver quanto você já recebeu, de quem e quando gastou.",
      "O reuso também facilita ligar sua identidade a todo o seu saldo. Basta uma pessoa saber que aquele endereço é seu.",
      "A solução é simples: use sempre o próximo endereço que a carteira oferece. Ela acompanha todos automaticamente e mostra o saldo somado.",
    ],
    whyItMatters: "É o hábito de privacidade mais fácil de adotar e um dos que mais fazem diferença.",
    deepDive: [
      {
        question: "Os bitcoins dos endereços antigos somem?",
        answer: "Não. A carteira deriva todos os endereços da mesma seed e continua monitorando cada um. Usar um endereço novo não muda o seu acesso ao saldo antigo.",
      },
      {
        question: "E para doações públicas, preciso publicar um endereço fixo?",
        answer: "Um endereço fixo publicado será inevitavelmente reutilizado. Alternativas incluem gerar endereços novos via servidor próprio ou usar faturas Lightning, que não expõem o histórico na blockchain.",
      },
      {
        question: "Há algum risco técnico além da privacidade?",
        answer: "Ao gastar, a chave pública fica exposta. Com endereços de uso único, cada chave pública aparece uma vez só, o que reduz a superfície para eventuais ataques futuros à criptografia.",
      },
    ],
    facts: [
      { term: "Custo de um endereço novo", value: "Zero" },
      { term: "Origem dos endereços", value: "Derivados da mesma seed" },
      { term: "Recomendação", value: "Um endereço por recebimento" },
    ],
    related: ["enderecos", "privacidade", "seed-bip39", "utxo"],
  },
  {
    id: "coinjoin",
    section: "seguranca",
    title: "Coinjoin",
    level: "avancado",
    icon: Shuffle,
    summary: "Uma transação conjunta em que várias pessoas misturam moedas em valores iguais, quebrando a ligação entre entrada e saída.",
    body: [
      "Num [[coinjoin|coinjoin]], vários participantes montam juntos uma única transação. Cada um entra com suas moedas e recebe de volta saídas de valores idênticos.",
      "Imagine dez pessoas colocando notas de 100 num mesmo saco e cada uma tirando uma nota de 100. Depois, ninguém consegue dizer qual nota era de quem.",
      "Isso enfraquece a [[heuristica-de-entrada-comum|heurística de entrada comum]], porque as entradas claramente não são de um único dono. Cada participante assina só a própria parte, então ninguém pode roubar as moedas dos outros.",
      "Coinjoin não é mágica: o troco que não entra na mistura continua rastreável e, depois, juntar moedas misturadas com não misturadas desfaz parte do ganho.",
    ],
    whyItMatters: "É a principal técnica nativa do Bitcoin para recuperar privacidade sobre um histórico que é público por natureza.",
    deepDive: [
      {
        question: "Preciso confiar no coordenador?",
        answer: "Não com as moedas: cada participante só assina se a transação final contiver a saída correta para ele. Ainda assim, um coordenador pode tentar aprender informações, por isso protocolos bem desenhados usam técnicas para que ele não saiba quem é quem.",
      },
      {
        question: "Como cuidar das moedas depois?",
        answer: "Use [[coin-control|controle de moedas]] para não misturar saídas de coinjoin com moedas identificadas, e evite gastar várias delas juntas no mesmo pagamento.",
      },
      {
        question: "Coinjoin é a mesma coisa que um serviço de mistura centralizado?",
        answer: "Não. Num serviço centralizado você entrega as moedas e confia que receberá outras de volta. No coinjoin você nunca perde a custódia: tudo acontece numa transação que você mesmo assina.",
      },
    ],
    facts: [
      { term: "Formato", value: "Uma transação, muitas entradas e saídas" },
      { term: "Custódia", value: "Cada um assina só a própria entrada" },
      { term: "Ponto fraco", value: "Troco e gastos posteriores descuidados" },
    ],
    related: ["privacidade", "utxo", "transacao", "reuso-de-endereco"],
  },
  {
    id: "rodar-seu-proprio-no",
    section: "seguranca",
    title: "Rodar seu próprio nó",
    level: "intermediario",
    icon: Server,
    summary: "Com um nó próprio você verifica as regras sozinho e deixa de revelar seus endereços a servidores de terceiros.",
    body: [
      "Um nó completo baixa e verifica cada bloco desde o início. Ele não confia em ninguém para dizer quanto você tem ou se um pagamento é válido.",
      "Sem nó, sua carteira pergunta a um servidor alheio sobre seus endereços. É como pedir ao vizinho para ler seu extrato em voz alta: ele fica sabendo de tudo e pode até mentir.",
      "Ligando sua carteira ao próprio nó, as consultas ficam em casa. Você ganha privacidade (ninguém liga seus endereços ao seu IP) e segurança (você verifica as regras de consenso por conta própria).",
      "Hoje dá para rodar um nó num computador modesto ou num pequeno aparelho dedicado. O modo podado (pruned) descarta blocos antigos depois de verificá-los e economiza disco.",
    ],
    whyItMatters: "“Não confie, verifique” só vale na prática para quem verifica. O nó próprio é o que transforma o lema em realidade.",
    deepDive: [
      {
        question: "Rodar um nó paga recompensa?",
        answer: "Não. Nós não mineram e não recebem bitcoin por validar. A recompensa é independência: verificar seus próprios pagamentos e ajudar a manter as regras que você escolheu.",
      },
      {
        question: "O nó podado é menos seguro?",
        answer: "Não para verificar. Ele valida tudo igual a um nó completo; só não guarda o histórico inteiro depois. A diferença é que não pode servir blocos antigos a outros nós.",
      },
      {
        question: "Que recursos são necessários?",
        answer: "Uma conexão estável, alguns gigabytes de RAM e espaço em disco — centenas de gigabytes para o histórico completo ou bem menos no modo podado. A sincronização inicial pode levar de horas a dias.",
      },
    ],
    facts: [
      { term: "Função", value: "Verificar blocos e transações por conta própria" },
      { term: "Ganho de privacidade", value: "Consultas não vão para terceiros" },
      { term: "Modo econômico", value: "Pruned (podado)" },
      { term: "Recompensa em bitcoin", value: "Nenhuma" },
    ],
    related: ["nos-completos", "nao-confie-verifique", "regras-de-consenso", "privacidade"],
  },
  {
    id: "plano-de-heranca",
    section: "seguranca",
    title: "Plano de herança",
    level: "intermediario",
    icon: HeartHandshake,
    summary: "Se só você sabe acessar seus bitcoins, eles morrem com você. Um plano de herança equilibra segurança hoje e acesso para quem fica.",
    body: [
      "Em autocustódia não há gerente de banco para atender os herdeiros. Se ninguém souber onde está a seed nem como usá-la, os bitcoins ficam inacessíveis para sempre.",
      "O desafio é um equilíbrio: guardar bem o bastante para que ninguém roube hoje, mas não tão escondido que a família não consiga recuperar amanhã.",
      "Uma [[carta-de-instrucoes|carta de instruções]] ajuda: explica o que é bitcoin, que carteira foi usada, onde estão os backups e a quem pedir ajuda técnica — sem escrever a seed na carta.",
      "Para quem tem valores maiores, multisig e [[timelock|timelocks]] permitem desenhos mais robustos, como uma chave de recuperação que só passa a valer depois de um longo período sem movimentação.",
    ],
    whyItMatters: "Muitos bitcoins já foram perdidos para sempre por falta de planejamento. Um plano simples evita que o seu patrimônio tenha o mesmo destino.",
    deepDive: [
      {
        question: "Posso simplesmente deixar a seed num envelope?",
        answer: "Pode, mas qualquer pessoa que abrir o envelope antes da hora tem acesso total. Combinar o envelope com uma passphrase guardada em outro lugar, ou usar multisig, reduz esse risco.",
      },
      {
        question: "Como o multisig ajuda na herança?",
        answer: "Num 2-de-3, por exemplo, você guarda duas chaves e um familiar ou pessoa de confiança guarda a terceira. Nenhuma chave sozinha move os fundos, e os herdeiros conseguem reunir duas quando necessário.",
      },
      {
        question: "Com que frequência revisar o plano?",
        answer: "Sempre que mudar de carteira, de endereço físico ou de configuração, e pelo menos uma vez por ano. Um plano desatualizado pode apontar para backups que já não existem.",
      },
    ],
    facts: [
      { term: "Risco principal", value: "Ninguém além de você saber acessar" },
      { term: "Documento útil", value: "Carta de instruções, sem a seed" },
      { term: "Ferramentas avançadas", value: "Multisig e timelocks" },
      { term: "Revisão", value: "Ao mudar a configuração e anualmente" },
    ],
    related: ["backup-da-seed", "multisig", "timelocks", "autocustodia", "seed-bip39"],
  },
];
