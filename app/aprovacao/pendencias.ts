// What the site still needs from the client (issue #25). Pure data, no Next imports.
// Answers are posted as comments on issue #25 (see corpoPendencia in comentarios.ts).

const LINK = "Cole o link do Google Drive, Dropbox ou WhatsApp Web com o arquivo.";

export const pendencias: { id: string; titulo: string; explicacao: string; arquivo?: boolean }[] = [
  { id: "marcio", titulo: "Texto do Márcio para a página Equipe", explicacao: "Escreva ou cole aqui o texto de apresentação do Márcio." },
  { id: "foto-muriae", titulo: "Foto da palestra em Muriaé", explicacao: `Foto para a palestra em destaque. ${LINK}`, arquivo: true },
  { id: "olimpiada-material", titulo: "Material base da Olimpíada Pocket ODS", explicacao: LINK, arquivo: true },
  {
    id: "linha-tempo",
    titulo: "Anos dos marcos da linha do tempo",
    explicacao:
      "Informe o ano da fundação da Teia, do Projeto de Paty, da Mentoria de apoio à SME e da parceria com a Gira Mundo, e qual Secretaria Municipal de Educação.",
  },
  { id: "videos-municipios", titulo: "Vídeos de relatos dos municípios atendidos", explicacao: `Vídeos de pessoas dos municípios atendidos. ${LINK}`, arquivo: true },
  { id: "fotos-paty", titulo: "Fotos de Paty do Alferes e da Escola Fazenda Paraíso", explicacao: LINK, arquivo: true },
  {
    id: "materiais-enviados",
    titulo: "Materiais citados como “já enviados”",
    explicacao: `Propostas comerciais e material da pós-graduação. ${LINK}`,
    arquivo: true,
  },
  { id: "telefone", titulo: "Telefone/WhatsApp único do site", explicacao: "Hoje há (13) 99208-1120 e (32) 9806-8533. Qual número deve ficar?" },
  { id: "email", titulo: "E-mail único do site", explicacao: "Qual e-mail deve aparecer em todas as páginas?" },
  { id: "dominio", titulo: "Endereço oficial do site", explicacao: "teiadesaberes.com.br, teiaeduca.com ou teiadesaberes.com?" },
  { id: "grafia", titulo: "Grafia do nome", explicacao: "“Teia de Saberes” ou “Teia dos Saberes”?" },
  { id: "resposta-5min", titulo: "Promessa de resposta em 5 minutos", explicacao: "Manter, mudar ou retirar? Se mudar, escreva o novo texto." },
  { id: "lei-tear", titulo: "Número da lei citada no Tear", explicacao: "Confirme se o número da Lei nº 15.388/2026 está correto." },
  {
    id: "pos-arnaldo",
    titulo: "Pós-graduação com a Faculdade Arnaldo",
    explicacao: "Confirme a parceria e o credenciamento, e se podemos citar o coordenador.",
  },
  { id: "autorizacoes", titulo: "Autorizações de parceiros", explicacao: "Podemos citar o Instituto Vertere e o Instituto Isabel Castro?" },
  {
    id: "fazenda-paraiso",
    titulo: "Escola Fazenda Paraíso",
    explicacao:
      "Confirme que foi a primeira escola pública de Minas estruturada como Comunidade de Aprendizagem, se há autorização, e envie dados e depoimentos.",
  },
  {
    id: "em-movimento",
    titulo: "O que publicar em Em movimento",
    explicacao: "Próximas palestras, turmas abertas e novidades das redes.",
  },
];
