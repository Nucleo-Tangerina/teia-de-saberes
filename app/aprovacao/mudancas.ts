// Registry of what the client approves, page by page (issue #49).
// Once a change is approved: keep the chosen variation in the page, delete the others and remove the entry here.

export type Variacao = { id: string; nome: string; descricao: string };

export type Mudanca = {
  id: string;
  pagina: string; // pathname where it shows
  titulo: string;
  explicacao: string; // plain language, for the client
  variacoes: Variacao[];
  padrao: string; // variation the public site shows
};

export const mudancas: Mudanca[] = [
  // Política de Privacidade (issue #46)
  {
    id: "privacidade-selo",
    pagina: "/politica-de-privacidade",
    titulo: "Selo de rascunho",
    explicacao:
      "No alto da página aparece um aviso dizendo que o texto ainda é um rascunho e precisa ser revisado por um advogado. Recomendamos manter o aviso até essa revisão ser feita.",
    padrao: "a",
    variacoes: [
      { id: "a", nome: "Manter o selo de rascunho", descricao: "O aviso continua visível até a assessoria jurídica aprovar o texto." },
      { id: "b", nome: "Tirar o selo", descricao: "A página aparece sem o aviso, como texto final. Escolha esta opção só se o texto já foi revisado." },
    ],
  },
];

// Pages under approval and the GitHub issue that records each one's approvals and conversation.
export const paginas: Record<string, { nome: string; issue: number }> = {
  "/": { nome: "Início", issue: 30 },
  "/mentoria-gestao-publica": { nome: "Mentoria para Gestão Pública", issue: 33 },
  "/mentoria-transformacao-escolar": { nome: "Mentoria para Transformação Escolar", issue: 35 },
  "/solucoes-educacionais": { nome: "Soluções", issue: 34 },
  "/pos-graduacao": { nome: "Pós-graduação", issue: 36 },
  "/caminhos-da-inclusao": { nome: "Caminhos da Inclusão", issue: 37 },
  "/tear": { nome: "Tear", issue: 38 },
  "/palestras-rodas-de-conversa": { nome: "Palestras e Rodas de Conversa", issue: 39 },
  "/olimpiada-pocket-ods": { nome: "Olimpíada Pocket ODS", issue: 40 },
  "/nossa-equipe": { nome: "Equipe", issue: 42 },
  "/quem-somos": { nome: "Quem somos", issue: 43 },
  "/projetos": { nome: "Projetos e resultados", issue: 44 },
  "/em-movimento": { nome: "Em movimento", issue: 45 },
  "/blog": { nome: "Conteúdos", issue: 45 },
  "/contato": { nome: "Contato", issue: 46 },
  "/politica-de-privacidade": { nome: "Política de Privacidade", issue: 46 },
};

export const paginaDe = (path: string) => (Object.hasOwn(paginas, path) ? paginas[path] : undefined);
export const mudancaPorId = (id: string) => mudancas.find((m) => m.id === id);
export const mudancasDa = (pagina: string) => mudancas.filter((m) => m.pagina === pagina);

/** `?v=home-topo:b,home-munis:a` <-> { "home-topo": "b", "home-munis": "a" }; unknown ids and variations are dropped. */
export function lerEscolhas(param: string | null, lista: Mudanca[] = mudancas): Record<string, string> {
  const out: Record<string, string> = {};
  for (const par of (param ?? "").split(",")) {
    const [id, v] = par.split(":");
    const m = lista.find((x) => x.id === id);
    if (m?.variacoes.some((x) => x.id === v)) out[id] = v;
  }
  return out;
}

export const escreverEscolhas = (e: Record<string, string>) =>
  Object.entries(e)
    .map(([id, v]) => `${id}:${v}`)
    .join(",");

/** "Por que esta pós?" -> "por-que-esta-pos": section ids made from headings and labels. */
export const slug = (s: string) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 60)
    .replace(/^-+|-+$/g, "");

/**
 * Section order to show: the reference order (saved or dragged) for ids still on the page,
 * with new ids placed right after their DOM predecessor, so a section that appears stays where it sits.
 */
export function reconciliar(ref: string[], ids: string[]): string[] {
  const out = ref.filter((id, i) => ids.includes(id) && ref.indexOf(id) === i);
  ids.forEach((id, i) => {
    if (!out.includes(id)) out.splice(i ? out.indexOf(ids[i - 1]) + 1 : 0, 0, id);
  });
  return out;
}
