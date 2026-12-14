// Comment format on the GitHub issues (issue #50). Pure functions, no Next imports, so they can be tested with node --test.

export type Comentario = { body: string; created_at: string };
export type Aprovacao = { variacao: string; data: string };
export type Fala = { autor: "cliente" | "equipe"; texto: string; data: string };
export type Secao = { status: "aprovada" | "mudar"; texto: string; data: string };
export type Pendencia = { texto: string; data: string };

const APROV = /^<!-- teia:aprovacao ([\w-]+)=([\w-]+) -->/;
const SECAO = /^<!-- teia:secao ([a-z0-9-]{1,60})=(aprovada|mudar) -->/;
const ORDEM = /^<!-- teia:ordem ([a-z0-9,-]+) -->/;
const PEND = /^<!-- teia:pendencia ([a-z0-9-]{1,60}) -->/;
const MSG = "<!-- teia:mensagem -->";
const CERCA = /````text\n([\s\S]*)\n````\s*$/;
export const LIMITE_MENSAGEM = 2000;
export const ID_SECAO = /^[a-z0-9-]{1,60}$/;

const diaBR = (data: Date) => data.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
const cerca = (texto: string) => `\`\`\`\`text\n${texto.slice(0, LIMITE_MENSAGEM).replace(/`{4,}/g, "```")}\n\`\`\`\``;
// section names come from the page DOM through the browser: keep letters, digits and plain punctuation, so no markdown or @mention
const nomeLimpo = (nome: string) =>
  String(nome ?? "")
    .replace(/[^\p{L}\p{N} .,:;!?()'"“”‘’–—-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120) || "Seção sem nome";

export function corpoAprovacao(mudanca: string, titulo: string, variacao: string, nome: string, data: Date) {
  return `<!-- teia:aprovacao ${mudanca}=${variacao} -->\n**Aprovação do cliente:** ${titulo}: variação ${variacao.toUpperCase()} (${nome}), em ${diaBR(data)}.`;
}

/** Client text goes inside a fence, so markdown, links and @mentions stay inert on GitHub. */
export function corpoMensagem(pagina: string, texto: string) {
  return `${MSG}\n**Mensagem do cliente** · ${pagina}\n\n${cerca(texto)}`;
}

/** One section marked approved or needing change; the client's request goes in the same fence as messages. */
export function corpoSecao(secaoId: string, nome: string, status: "aprovada" | "mudar", texto: string | undefined, data: Date) {
  const linha =
    status === "aprovada"
      ? `**Seção aprovada pelo cliente:** ${nomeLimpo(nome)}, em ${diaBR(data)}.`
      : `**O cliente pediu mudança na seção:** ${nomeLimpo(nome)}, em ${diaBR(data)}.`;
  return `<!-- teia:secao ${secaoId}=${status} -->\n${linha}${texto ? `\n\n${cerca(texto)}` : ""}`;
}

export function corpoOrdem(ids: string[], nomes: string[], data: Date) {
  const lista = ids.map((id, i) => `${i + 1}. ${nomeLimpo(nomes[i] ?? id)}`).join("\n");
  return `<!-- teia:ordem ${ids.join(",")} -->\n**Nova ordem das seções pedida pelo cliente**, em ${diaBR(data)}:\n\n${lista}`;
}

/** Answer to one of the client's pending items (issue #25); the text goes in the same fence as messages. */
export function corpoPendencia(id: string, titulo: string, texto: string, data: Date) {
  return `<!-- teia:pendencia ${id} -->\n**Pendência respondida pelo cliente:** ${titulo}, em ${diaBR(data)}.\n\n${cerca(texto)}`;
}

/** Last answer per pending item wins. */
export function lerPendencias(cs: Comentario[]): Record<string, Pendencia> {
  const out: Record<string, Pendencia> = {};
  for (const c of cs) {
    const m = c.body.match(PEND);
    if (m) out[m[1]] = { texto: c.body.match(CERCA)?.[1] ?? "", data: c.created_at };
  }
  return out;
}

/** Last approval per change wins, so the client can change their mind. */
export function lerAprovacoes(cs: Comentario[]): Record<string, Aprovacao> {
  const out: Record<string, Aprovacao> = {};
  for (const c of cs) {
    const m = c.body.match(APROV);
    if (m) out[m[1]] = { variacao: m[2], data: c.created_at };
  }
  return out;
}

/** Last mark per section wins. */
export function lerSecoes(cs: Comentario[]): Record<string, Secao> {
  const out: Record<string, Secao> = {};
  for (const c of cs) {
    const m = c.body.match(SECAO);
    if (m) out[m[1]] = { status: m[2] as Secao["status"], texto: c.body.match(CERCA)?.[1] ?? "", data: c.created_at };
  }
  return out;
}

/** Last order sent, or null when the client never reordered. */
export function lerOrdem(cs: Comentario[]): string[] | null {
  let out: string[] | null = null;
  for (const c of cs) {
    const m = c.body.match(ORDEM);
    if (m) out = m[1].split(",").filter((id) => ID_SECAO.test(id));
  }
  return out;
}

/**
 * Conversation: client messages, plus team comments posted after the client's first message
 * (planning comments made before the client arrived stay out, and so do approval, section, order and pending-item marks).
 */
export function lerConversa(cs: Comentario[]): Fala[] {
  const out: Fala[] = [];
  let comecou = false;
  for (const c of cs) {
    if (c.body.startsWith(MSG)) {
      comecou = true;
      out.push({ autor: "cliente", texto: c.body.match(CERCA)?.[1] ?? "", data: c.created_at });
    } else if (comecou && ![APROV, SECAO, ORDEM, PEND].some((r) => r.test(c.body))) {
      out.push({ autor: "equipe", texto: c.body.trim(), data: c.created_at });
    }
  }
  return out;
}
