import { KeyRound, Fingerprint, ScrollText, GitBranch, Mail, Snowflake, Usb, Users, ShieldCheck, Landmark } from "lucide-react";
import type { Concept } from "./types";

export const carteiras: Concept[] = [
  {
    id: "chave-privada",
    section: "carteiras",
    title: "Chave privada",
    level: "iniciante",
    icon: KeyRound,
    summary: "Um número secreto e gigantesco que dá poder de gastar seus bitcoins. Quem conhece esse número controla o dinheiro.",
    body: [
      "No Bitcoin, \"ter\" moedas não significa guardar um arquivo com moedas dentro. Os bitcoins ficam registrados na rede, e o que você guarda é a chave que permite movimentá-los. Essa chave é a chave privada.",
      "Na prática, ela é apenas um número de 256 bits escolhido ao acaso. É como a chave de casa: não importa de quem é o nome na porta, quem tem a chave entra. Por isso ela nunca deve ser mostrada a ninguém.",
      "O número é tão grande que existem mais chaves possíveis do que átomos em boa parte do universo observável. Se ele for gerado com boa [[entropia|aleatoriedade]], ninguém consegue adivinhá-lo, nem com todos os computadores do mundo.",
      "Da chave privada sai a [[chave-publica|chave pública]], e dela saem os endereços. O caminho só funciona em um sentido: de uma chave pública não dá para voltar à chave privada.",
    ],
    whyItMatters: "Perder a chave privada é perder o acesso aos bitcoins para sempre; vazar a chave é entregá-los a outra pessoa. Não existe gerente para recuperar.",
    deepDive: [
      {
        question: "Se é só um número, alguém não pode chutar o meu?",
        answer: "Em teoria sim, na prática não. São cerca de 10^77 possibilidades. Mesmo testando trilhões de chaves por segundo durante bilhões de anos, a chance de acertar uma chave específica é desprezível, desde que ela tenha sido gerada com [[entropia|aleatoriedade]] de verdade.",
      },
      {
        question: "Posso escolher minha própria chave, tipo uma frase que eu lembre?",
        answer: "É uma péssima ideia. Pessoas são previsíveis, e atacantes testam automaticamente frases, citações e senhas famosas. Chaves \"inventadas de cabeça\" já foram esvaziadas em minutos. Deixe a carteira gerar a chave com uma fonte aleatória confiável.",
      },
      {
        question: "Eu preciso anotar a chave privada?",
        answer: "Normalmente não. Carteiras modernas derivam todas as chaves de uma [[frase-semente|frase-semente]] de 12 ou 24 palavras. É essa frase que você guarda como backup, e ela recria todas as chaves quando necessário.",
      },
    ],
    facts: [
      { term: "Tamanho", value: "256 bits (32 bytes)" },
      { term: "Curva usada", value: "secp256k1" },
      { term: "Possibilidades", value: "≈ 1,16 × 10^77 chaves válidas" },
      { term: "Pode ser recuperada por terceiros?", value: "Não. Sem backup, está perdida." },
    ],
    related: ["chave-publica-e-assinatura", "seed-bip39", "autocustodia", "o-que-e-bitcoin"],
    technicalNote: "Uma chave privada válida é qualquer inteiro k com 1 ≤ k < n, onde n = FFFFFFFF FFFFFFFF FFFFFFFF FFFFFFFE BAAEDCE6 AF48A03B BFD25E8C D0364141 (a ordem do grupo da curva secp256k1). Em formato legado de importação ela pode aparecer como WIF, começando com 5, K ou L.",
  },
  {
    id: "chave-publica-e-assinatura",
    section: "carteiras",
    title: "Chave pública e assinatura",
    level: "intermediario",
    icon: Fingerprint,
    summary: "A chave pública deixa qualquer pessoa conferir que você autorizou um pagamento, sem nunca ver sua chave privada.",
    body: [
      "A [[chave-publica|chave pública]] é calculada a partir da chave privada usando a curva [[secp256k1|secp256k1]]. A conta é fácil de fazer em um sentido e, na prática, impossível de desfazer. É como misturar tintas: misturar é simples, separar de novo não.",
      "Quando você gasta bitcoin, sua carteira cria uma [[assinatura-digital|assinatura digital]] usando a chave privada. Essa assinatura vale só para aquela transação específica: se alguém mudar o valor ou o destino, ela deixa de ser válida.",
      "Qualquer nó da rede consegue verificar a assinatura usando apenas a chave pública. É como um carimbo que todo mundo sabe reconhecer, mas que só o dono consegue produzir.",
      "Assim, a rede confirma que o dono autorizou o pagamento sem que ninguém, nem a própria rede, precise conhecer a chave privada.",
    ],
    whyItMatters: "É esse mecanismo que permite ao Bitcoin funcionar sem banco: a prova de autorização é matemática, e qualquer um pode conferir.",
    deepDive: [
      {
        question: "Uma assinatura antiga pode ser reaproveitada por um golpista?",
        answer: "Não. A assinatura está amarrada ao conteúdo exato da transação. Copiá-la para outra transação, com outro destino ou valor, faz a verificação falhar.",
      },
      {
        question: "Quais algoritmos de assinatura o Bitcoin usa?",
        answer: "Historicamente, ECDSA. Desde a ativação do Taproot em 2021, também assinaturas Schnorr (BIP340), que são mais simples de analisar e permitem combinar várias chaves em uma só assinatura.",
      },
      {
        question: "Mostrar minha chave pública é perigoso?",
        answer: "Não compromete seus fundos, mas afeta a privacidade: quem conhece suas chaves públicas pode associar pagamentos a você. Por isso as carteiras geram um [[endereco-bitcoin|endereço]] novo a cada recebimento.",
      },
    ],
    facts: [
      { term: "Chave pública comprimida", value: "33 bytes (prefixo 02 ou 03)" },
      { term: "Chave pública Taproot", value: "32 bytes (apenas coordenada x)" },
      { term: "Assinaturas", value: "ECDSA e Schnorr (BIP340)" },
      { term: "Direção do cálculo", value: "Privada → pública, nunca o contrário" },
    ],
    related: ["chave-privada", "enderecos", "transacao", "taproot", "hash"],
    technicalNote: "A chave pública é o ponto P = k·G, onde k é a chave privada e G é o ponto gerador da secp256k1. Recuperar k a partir de P é o problema do logaritmo discreto em curvas elípticas, considerado inviável com a computação clássica atual.",
  },
  {
    id: "seed-bip39",
    section: "carteiras",
    title: "Frase-semente (seed BIP39)",
    level: "iniciante",
    icon: ScrollText,
    summary: "12 ou 24 palavras comuns que recriam todas as chaves da sua carteira. É o backup mais importante que você terá.",
    body: [
      "Anotar números de 256 bits é chato e propenso a erro. Por isso o padrão BIP39 transforma a aleatoriedade inicial da carteira em uma [[frase-semente|frase-semente]] de 12 ou 24 palavras, escolhidas de uma [[lista-bip39|lista fixa de 2048 palavras]].",
      "Essas palavras são a matriz de todas as chaves da carteira. Se o celular quebrar ou o aparelho for perdido, basta digitar a frase em outra carteira compatível para recuperar tudo.",
      "Pense nela como a chave-mestra de um prédio inteiro: abre todas as portas. Quem fotografar ou copiar suas palavras leva tudo, sem precisar do seu aparelho.",
      "O padrão também permite uma [[passphrase|passphrase]] opcional, apelidada de \"25ª palavra\". Com ela, as mesmas palavras geram uma carteira completamente diferente.",
    ],
    whyItMatters: "Quase toda perda ou roubo de bitcoin em autocustódia passa pela seed: ou ela não foi guardada, ou foi guardada de um jeito que outra pessoa conseguiu ver.",
    deepDive: [
      {
        question: "12 palavras são menos seguras que 24?",
        answer: "12 palavras carregam 128 bits de aleatoriedade, o que já é inviável de adivinhar por força bruta. 24 palavras carregam 256 bits. Na prática, os riscos reais estão em como a frase é guardada, não no número de palavras.",
      },
      {
        question: "Posso escolher as palavras eu mesmo?",
        answer: "Não é recomendado. A última palavra inclui um código de verificação (checksum), e escolhas humanas não são aleatórias. Deixe a carteira gerar a frase.",
      },
      {
        question: "Como a passphrase muda as coisas?",
        answer: "A [[passphrase|passphrase]] entra no cálculo junto com as palavras. Quem achar só as palavras não vê seus fundos. Mas, se você esquecer a passphrase, também perde acesso: não existe recuperação.",
      },
      {
        question: "Posso guardar a seed em foto ou na nuvem?",
        answer: "Evite. Fotos, notas e serviços de nuvem podem ser sincronizados, vazados ou acessados por terceiros. O mais comum é papel ou placa de metal, guardados em local físico seguro.",
      },
    ],
    facts: [
      { term: "Tamanhos comuns", value: "12 palavras (128 bits) ou 24 palavras (256 bits)" },
      { term: "Lista de palavras", value: "2048 palavras (11 bits cada)" },
      { term: "Extra opcional", value: "Passphrase, a \"25ª palavra\"" },
      { term: "Padrão", value: "BIP39" },
    ],
    related: ["chave-privada", "carteira-hd", "backup-da-seed", "golpes-comuns", "autocustodia"],
    technicalNote: "A frase é convertida na seed binária de 512 bits por PBKDF2-HMAC-SHA512 com 2048 iterações, usando como salt a string \"mnemonic\" + passphrase. Em 12 palavras: 128 bits de entropia + 4 bits de checksum (SHA-256) = 132 bits = 12 × 11.",
  },
  {
    id: "carteira-hd",
    section: "carteiras",
    title: "Carteira HD e caminhos de derivação",
    level: "avancado",
    icon: GitBranch,
    summary: "Uma única seed gera uma árvore organizada de chaves. Os caminhos de derivação dizem onde cada chave mora nessa árvore.",
    body: [
      "Uma [[carteira-determinista-hierarquica|carteira HD]] (padrão BIP32) gera, a partir da seed, uma árvore de chaves. \"Determinística\" quer dizer que a mesma seed produz sempre as mesmas chaves, na mesma ordem.",
      "Cada chave tem um endereço dentro da árvore, chamado [[caminho-de-derivacao|caminho de derivação]], como m/84'/0'/0'/0/0. É como um endereço postal: país, cidade, rua, número.",
      "Os padrões BIP44, BIP49, BIP84 e BIP86 definem o primeiro nível do caminho e, com ele, o tipo de endereço gerado. Por isso duas carteiras com a mesma seed podem mostrar saldos diferentes se usarem caminhos diferentes.",
      "Da árvore também se extrai a [[xpub|xpub]], uma chave pública estendida que gera todos os endereços de uma conta sem poder gastar nada. Útil para acompanhar saldo, mas sensível para a privacidade.",
    ],
    whyItMatters: "Entender caminhos de derivação evita o susto de restaurar uma seed e ver saldo zero: muitas vezes o dinheiro está lá, só em outro caminho.",
    deepDive: [
      {
        question: "O que significa cada parte de m/84'/0'/0'/0/0?",
        answer: "m é a chave mestra; 84' é o propósito (padrão BIP84, SegWit nativo); 0' é a moeda (0 = Bitcoin); 0' é a conta; o próximo 0 indica endereços de recebimento (1 seria troco); o último 0 é o índice do endereço.",
      },
      {
        question: "O que é o apóstrofo (')?",
        answer: "Indica derivação \"endurecida\" (hardened). Nela, vazar uma chave filha junto com a xpub do nível acima não compromete as outras chaves. Os primeiros níveis do caminho são sempre endurecidos.",
      },
      {
        question: "Compartilhar a xpub é perigoso?",
        answer: "Ela não permite gastar, mas revela todos os endereços passados e futuros da conta, e portanto todo o seu histórico. Trate a [[xpub|xpub]] como informação privada.",
      },
    ],
    facts: [
      { term: "BIP44 · m/44'/0'/0'", value: "Endereços legados 1…" },
      { term: "BIP49 · m/49'/0'/0'", value: "SegWit aninhado 3…" },
      { term: "BIP84 · m/84'/0'/0'", value: "SegWit nativo bc1q… (zpub)" },
      { term: "BIP86 · m/86'/0'/0'", value: "Taproot bc1p…" },
    ],
    related: ["seed-bip39", "enderecos", "segwit", "taproot", "privacidade"],
    technicalNote: "BIP32: cada nó tem chave (32 bytes) + chain code (32 bytes). Índices ≥ 2^31 são endurecidos (escritos com '). Prefixos de serialização: xpub (BIP44), ypub (BIP49) e zpub (BIP84) são convenções (SLIP-132); hoje é comum usar descritores de saída, como wpkh([fingerprint/84'/0'/0']xpub…/0/*).",
  },
  {
    id: "enderecos",
    section: "carteiras",
    title: "Endereços e seus tipos",
    level: "intermediario",
    icon: Mail,
    summary: "O endereço é o que você passa para receber bitcoin. O prefixo (1, 3, bc1q, bc1p) revela o tipo e afeta taxas e recursos.",
    body: [
      "Um [[endereco-bitcoin|endereço Bitcoin]] funciona como o número de uma caixa postal: você pode divulgá-lo para receber pagamentos, e só quem tem a chave certa abre a caixa.",
      "Ele não é a chave pública em si, mas uma versão resumida dela (ou de um conjunto de regras de gasto), codificada com verificação de erros. Se você digitar um caractere errado, a carteira quase sempre recusa o endereço.",
      "Com o tempo surgiram tipos novos. Os que começam com 1 são os mais antigos; 3 indica um script embrulhado; bc1q é o SegWit nativo; bc1p é o Taproot. Os mais novos costumam pagar taxas menores.",
      "O ideal é usar um endereço novo para cada recebimento. Carteiras HD fazem isso automaticamente, o que protege sua privacidade sem custo extra.",
    ],
    whyItMatters: "Saber ler um endereço ajuda a evitar erros de envio e a escolher formatos que pagam menos taxa.",
    deepDive: [
      {
        question: "Posso enviar de um tipo de endereço para outro?",
        answer: "Sim. Todos são endereços da mesma rede Bitcoin. Uma carteira moderna envia para qualquer um dos tipos; apenas carteiras muito antigas podem não reconhecer bc1.",
      },
      {
        question: "Por que reutilizar endereço é ruim?",
        answer: "Porque tudo na blockchain é público. Reusar o mesmo endereço liga todos os pagamentos a uma única identidade, facilitando que estranhos estimem seu saldo e seus hábitos.",
      },
      {
        question: "Existe golpe com endereços?",
        answer: "Sim. Programas maliciosos trocam o endereço copiado na área de transferência por outro parecido. Sempre confira o início e o fim do endereço, de preferência na tela de uma [[hardware-wallet|hardware wallet]].",
      },
    ],
    facts: [
      { term: "1…", value: "P2PKH (legado)" },
      { term: "3…", value: "P2SH (ex.: SegWit aninhado ou multisig antigo)" },
      { term: "bc1q…", value: "P2WPKH / P2WSH (SegWit v0)" },
      { term: "bc1p…", value: "P2TR (Taproot, SegWit v1)" },
    ],
    related: ["chave-publica-e-assinatura", "carteira-hd", "segwit", "taproot", "privacidade", "utxo"],
    technicalNote: "P2PKH e P2SH usam Base58Check sobre HASH160 (RIPEMD-160 de SHA-256). P2WPKH codifica em Bech32 o HASH160 da chave pública (20 bytes). P2TR usa Bech32m sobre a chave de saída x-only de 32 bytes. Ambas as codificações bc1 detectam erros de digitação.",
  },
  {
    id: "hot-e-cold-wallet",
    section: "carteiras",
    title: "Hot wallet e cold wallet",
    level: "iniciante",
    icon: Snowflake,
    summary: "Carteira quente fica online e é prática; carteira fria fica offline e é mais segura. Muita gente usa as duas, para fins diferentes.",
    body: [
      "Uma [[hot-wallet|hot wallet]] é um aplicativo no celular ou computador, com chaves em um aparelho conectado à internet. É como a carteira do bolso: prática para gastos do dia a dia.",
      "Uma [[cold-wallet|cold wallet]] mantém as chaves longe da internet. Pode ser uma [[hardware-wallet|hardware wallet]] ou um computador que nunca se conecta. É como o cofre de casa.",
      "Quanto mais conectado o aparelho, maior a superfície de ataque: vírus, aplicativos falsos, acesso remoto. Por isso faz sentido guardar a maior parte fora da internet.",
      "Uma divisão comum: um valor pequeno na carteira quente para pagamentos, e as reservas na fria, mexidas raramente.",
    ],
    whyItMatters: "Escolher onde ficam as chaves é decidir o equilíbrio entre conveniência e segurança para cada parte do seu dinheiro.",
    deepDive: [
      {
        question: "Carteira fria precisa estar conectada para receber?",
        answer: "Não. Receber exige apenas o endereço, que pode ser gerado antes. As chaves só são necessárias para gastar, e a assinatura pode ser feita offline.",
      },
      {
        question: "Uma carteira quente é insegura?",
        answer: "Não necessariamente, mas é mais exposta. Para valores do dia a dia, um aparelho atualizado, com senha e aplicativos de origem confiável, costuma ser adequado.",
      },
    ],
    facts: [
      { term: "Hot wallet", value: "Online, prática, mais exposta" },
      { term: "Cold wallet", value: "Offline, mais segura, menos prática" },
      { term: "Analogia", value: "Carteira do bolso × cofre" },
    ],
    related: ["hardware-wallet", "autocustodia", "backup-da-seed", "golpes-comuns", "lightning-network"],
  },
  {
    id: "hardware-wallet",
    section: "carteiras",
    title: "Hardware wallet",
    level: "intermediario",
    icon: Usb,
    summary: "Aparelho dedicado que guarda as chaves e assina transações por dentro, sem que a chave privada passe pelo computador.",
    body: [
      "Uma [[hardware-wallet|hardware wallet]] é um pequeno dispositivo feito para uma única função: gerar, guardar e usar chaves privadas. Ele se conecta ao computador ou celular, mas a chave nunca sai dele.",
      "Quando você quer enviar bitcoin, o computador monta a transação e a envia ao aparelho. O aparelho mostra na própria tela o valor e o destino, você confere e confirma em um botão, e ele devolve só a assinatura.",
      "É como um tabelião de confiança que fica dentro de uma sala fechada: recebe o documento, você confirma pessoalmente, e ele carimba sem nunca entregar o carimbo.",
      "O aparelho não substitui a [[frase-semente|seed]]. Se ele quebrar ou for perdido, é a seed que recupera os fundos em outro dispositivo.",
    ],
    whyItMatters: "Ela protege contra a maioria dos ataques a computadores comuns, desde que você confira o endereço na tela do aparelho.",
    deepDive: [
      {
        question: "Se meu computador tiver vírus, perco tudo?",
        answer: "Com uma hardware wallet, o vírus não consegue ler a chave. O risco que resta é você assinar algo errado, por isso confira sempre o endereço e o valor na tela do aparelho, não na do computador.",
      },
      {
        question: "Comprar usado é seguro?",
        answer: "Não é recomendado. Um aparelho adulterado pode vir com seed pré-gerada ou firmware modificado. Compre de fonte confiável e nunca use uma seed que veio impressa na caixa.",
      },
      {
        question: "O que é assinatura com PSBT?",
        answer: "É um formato padrão (BIP174) de transação parcialmente assinada. Permite levar a transação até o aparelho por cabo, cartão de memória ou QR code, e trazê-la de volta assinada.",
      },
    ],
    facts: [
      { term: "Onde fica a chave", value: "Dentro do aparelho, sempre" },
      { term: "O que sai do aparelho", value: "Apenas a assinatura" },
      { term: "Backup", value: "A seed, guardada separadamente" },
      { term: "Formato de troca", value: "PSBT (BIP174)" },
    ],
    related: ["hot-e-cold-wallet", "seed-bip39", "multisig", "golpes-comuns", "nao-confie-verifique"],
  },
  {
    id: "multisig",
    section: "carteiras",
    title: "Multisig",
    level: "avancado",
    icon: Users,
    summary: "Carteira que exige várias assinaturas para gastar, como 2-de-3. Elimina o ponto único de falha de uma chave só.",
    body: [
      "Em uma carteira comum, uma única chave decide tudo. Em uma [[multisig-m-de-n|multisig]], o gasto exige m assinaturas de um grupo de n chaves. O formato mais popular é 2-de-3.",
      "É como um cofre de banco que só abre com duas de três chaves, guardadas em lugares diferentes. Perder uma não trava o cofre, e um ladrão com uma só não consegue abrir.",
      "Cada chave costuma ficar em um aparelho e local diferente, por exemplo duas [[hardware-wallet|hardware wallets]] e um backup em outra cidade. Um incêndio, um roubo ou um erro isolado não leva tudo.",
      "O custo é complexidade: é preciso guardar mais de uma seed e também as informações de configuração da carteira. Sem esse cuidado, a recuperação fica difícil.",
    ],
    whyItMatters: "Para valores altos, heranças ou empresas, multisig reduz o risco de uma única falha, pessoa ou aparelho causar a perda total.",
    deepDive: [
      {
        question: "Se eu tiver as 3 seeds de uma 2-de-3, consigo recuperar?",
        answer: "Com duas seeds você assina, mas a carteira também precisa saber quais são as três chaves públicas ([[xpub|xpubs]]) e a regra 2-de-3. Por isso guarde também o descritor ou arquivo de configuração junto de cada backup.",
      },
      {
        question: "Multisig paga mais taxa?",
        answer: "Paga um pouco mais, porque a transação carrega várias assinaturas e chaves. Com SegWit isso diminuiu, e com Taproot algumas configurações podem parecer uma assinatura única na rede.",
      },
      {
        question: "Multisig é a mesma coisa que dividir a seed em pedaços?",
        answer: "Não. Dividir uma seed em partes cria um ponto fraco: na hora de usar, a chave inteira é remontada. Em multisig as chaves são independentes e nunca precisam ser reunidas.",
      },
    ],
    facts: [
      { term: "Configuração comum", value: "2-de-3" },
      { term: "Tipos de endereço", value: "3… (P2SH), bc1q… (P2WSH), bc1p… (Taproot)" },
      { term: "Backup necessário", value: "Seeds + descritor/xpubs de todos" },
      { term: "Vantagem principal", value: "Sem ponto único de falha" },
    ],
    related: ["hardware-wallet", "autocustodia", "carteira-hd", "segwit", "taproot", "backup-da-seed"],
    technicalNote: "Script clássico: OP_2 <pubA> <pubB> <pubC> OP_3 OP_CHECKMULTISIG, normalmente em P2WSH. Descritor típico: wsh(sortedmulti(2,[fp1/48'/0'/0'/2']xpub…/0/*,[fp2/…]xpub…/0/*,[fp3/…]xpub…/0/*)). O caminho BIP48 (m/48'/0'/0'/2') é comum para multisig SegWit nativo.",
  },
  {
    id: "autocustodia",
    section: "carteiras",
    title: "Autocustódia",
    level: "iniciante",
    icon: ShieldCheck,
    summary: "Guardar as próprias chaves: você vira seu próprio banco, com total controle e total responsabilidade.",
    body: [
      "Fazer autocustódia é manter as chaves privadas sob seu próprio controle, em vez de confiá-las a uma empresa. É o sentido da frase \"suas chaves, seus bitcoins\".",
      "Ninguém pode congelar, bloquear ou atrasar um pagamento que você mesmo assina. É como ter dinheiro vivo no seu cofre, em vez de um saldo que depende de um banco abrir as portas.",
      "Em troca, a responsabilidade é toda sua. Não há central de atendimento: se a [[frase-semente|seed]] for perdida, não há recuperação; se for roubada, não há estorno.",
      "Uma boa autocustódia combina uma carteira confiável, backup bem guardado da seed e um teste de recuperação feito com calma, antes de guardar valores altos.",
    ],
    whyItMatters: "A autocustódia é o que torna o Bitcoin diferente de um saldo em instituição: o controle é seu de fato, não só no papel.",
    deepDive: [
      {
        question: "Por onde começar?",
        answer: "Com uma carteira de celular e um valor pequeno. Anote a seed no papel, apague o aplicativo, restaure a carteira com a seed e confirme que o saldo aparece. Só então aumente os valores.",
      },
      {
        question: "E se eu morrer? Minha família consegue acessar?",
        answer: "Só se souber que os bitcoins existem e como recuperá-los. Vale deixar instruções claras e seguras, sem expor a seed a quem não deve. Para valores maiores, arranjos com [[multisig-m-de-n|multisig]] ajudam a planejar heranças.",
      },
    ],
    facts: [
      { term: "Quem controla", value: "Você" },
      { term: "Quem recupera em caso de erro", value: "Ninguém além de você" },
      { term: "Item crítico", value: "Backup da seed" },
      { term: "Lema", value: "Suas chaves, seus bitcoins" },
    ],
    related: ["chave-privada", "seed-bip39", "carteira-custodial", "backup-da-seed", "nao-confie-verifique", "nos-completos"],
  },
  {
    id: "carteira-custodial",
    section: "carteiras",
    title: "Carteira custodial",
    level: "iniciante",
    icon: Landmark,
    summary: "Uma empresa guarda as chaves por você. É prático, mas o que você tem é uma promessa dela, não o controle direto dos bitcoins.",
    body: [
      "Numa carteira custodial, um [[custodiante|custodiante]] guarda as chaves privadas e mostra para você um saldo em um aplicativo ou site. Funciona de modo parecido com uma conta bancária.",
      "A vantagem é a praticidade: esqueceu a senha, há como recuperar o acesso pelo atendimento. Não há seed para guardar.",
      "A desvantagem é que você depende da empresa. Ela pode congelar a conta, exigir documentos, sofrer um ataque ou quebrar. Em todos esses casos, sem a chave, você não tem como mover os bitcoins.",
      "Por isso se diz: \"não são suas chaves, não são seus bitcoins\". Muitas pessoas usam custódia de terceiros só como ponte, sacando depois para autocustódia.",
    ],
    whyItMatters: "Saber quem tem as chaves é saber quem manda de verdade no seu dinheiro.",
    deepDive: [
      {
        question: "Como saber se minha carteira é custodial?",
        answer: "Pergunte-se: a carteira me mostrou uma seed de 12 ou 24 palavras que recupera tudo em outro aplicativo? Se não, quase certamente as chaves estão com outra pessoa.",
      },
      {
        question: "Custódia de terceiros é sempre ruim?",
        answer: "Não. Pode fazer sentido para valores pequenos, para quem ainda está aprendendo ou em arranjos regulados com segurança forte. O importante é entender o risco que se está assumindo.",
      },
    ],
    facts: [
      { term: "Quem tem as chaves", value: "O custodiante" },
      { term: "Recuperação de acesso", value: "Pelo atendimento da empresa" },
      { term: "Riscos", value: "Bloqueio, ataque hacker, falência" },
    ],
    related: ["autocustodia", "golpes-comuns", "o-que-e-bitcoin", "nao-confie-verifique"],
  },
];
