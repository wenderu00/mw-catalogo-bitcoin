import type { GlossaryTerm } from "../types";

export const glossarySeguranca: GlossaryTerm[] = [
  { id: "phishing", term: "Phishing", definition: "Golpe que imita sites, e-mails ou aplicativos legítimos para roubar dados, senhas ou a seed da vítima.", section: "seguranca" },
  { id: "engenharia-social", term: "Engenharia social", definition: "Manipulação psicológica — pressa, medo, ganância — usada para levar alguém a entregar acesso ou dinheiro.", section: "seguranca" },
  { id: "falso-suporte", term: "Falso suporte", definition: "Golpista que se passa por atendente técnico e pede a seed ou acesso remoto “para resolver um problema”.", section: "seguranca" },
  { id: "piramide-financeira", term: "Pirâmide financeira", definition: "Esquema que promete rendimento garantido e paga antigos participantes com o dinheiro dos novos, até colapsar.", section: "seguranca" },
  { id: "malware-de-clipboard", term: "Malware de área de transferência", definition: "Programa malicioso que troca o endereço copiado pelo do golpista no momento de colar.", section: "seguranca" },
  { id: "passphrase-bip39", term: "Passphrase (25ª palavra)", definition: "Senha opcional somada à seed que gera uma carteira totalmente diferente; sem ela, a seed sozinha não basta.", section: "seguranca" },
  { id: "pseudonimato", term: "Pseudonimato", definition: "Situação em que as transações são públicas, ligadas a endereços e não a nomes — mas que podem ser associadas a pessoas.", section: "seguranca" },
  { id: "heuristica-de-entrada-comum", term: "Heurística de entrada comum", definition: "Suposição de análise de blockchain de que todas as entradas de uma transação pertencem ao mesmo dono.", section: "seguranca" },
  { id: "saida-de-troco", term: "Troco", definition: "Saída de uma transação que devolve ao próprio remetente a diferença entre as moedas gastas e o valor pago.", section: "seguranca" },
  { id: "coin-control", term: "Controle de moedas", definition: "Recurso da carteira que deixa você escolher quais UTXOs usar em cada pagamento.", section: "seguranca" },
  { id: "coinjoin", term: "Coinjoin", definition: "Transação colaborativa em que várias pessoas juntam entradas e recebem saídas de valores iguais, dificultando o rastreio.", section: "seguranca" },
  { id: "analise-de-blockchain", term: "Análise de blockchain", definition: "Uso de heurísticas e dados externos para agrupar endereços e tentar identificar seus donos.", section: "seguranca" },
  { id: "carta-de-instrucoes", term: "Carta de instruções", definition: "Documento para herdeiros explicando onde estão os backups e como recuperar os bitcoins, sem conter a seed em si.", section: "seguranca" },
];
