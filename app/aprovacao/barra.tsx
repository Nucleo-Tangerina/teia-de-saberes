"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, ChevronDown, ChevronUp } from "lucide-react";
import { carregar, carregarPendencias, enviarMensagem, enviarOrdem, enviarPendencia, type Estado, type EstadoPendencias } from "./actions";
import { LIMITE_MENSAGEM, type Aprovacao, type Pendencia, type Secao } from "./comentarios";
import { pendencias } from "./pendencias";
import { escolher, useEscolhas, useModoAprovacao } from "./estado";
import { mudancasDa, paginaDe, paginas, reconciliar } from "./mudancas";
import { BarrasSecao, ROTULO, useSecoes } from "./secoes";
import "./aprovacao.css";

const dia = (iso: string) => new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
const SEM_MARCAS: Record<string, Secao> = {};
const SEM_APROVACOES: Record<string, Aprovacao> = {};

function Conversa({ pagina, estado, recarregar }: { pagina: string; estado: Estado | null; recarregar: () => void }) {
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, iniciar] = useTransition();

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    iniciar(async () => {
      setErro("");
      const r = await enviarMensagem(pagina, texto);
      // text is cleared only after the server confirms, so a failure never loses it
      if (r.ok) {
        setTexto("");
        recarregar();
      } else setErro(r.erro);
    });
  };

  return (
    <section className="aprov-conversa" aria-labelledby="aprov-conversa-titulo">
      <h2 id="aprov-conversa-titulo" className="aprov-rotulo">
        Observações
      </h2>
      {estado?.ok && estado.conversa.length > 0 && (
        <ol className="aprov-falas" aria-live="polite">
          {estado.conversa.map((f, i) => (
            <li key={i} className={`aprov-fala is-${f.autor}`}>
              <span className="aprov-autor">
                {f.autor === "cliente" ? "Você" : "Equipe"} · {dia(f.data)}
              </span>
              <p>{f.texto}</p>
            </li>
          ))}
        </ol>
      )}
      <form onSubmit={enviar}>
        <label htmlFor="aprov-texto" className="sr-only">
          Sua mensagem
        </label>
        <textarea
          id="aprov-texto"
          rows={3}
          maxLength={2000}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreva uma observação ou outra mudança que você quer nesta página."
        />
        <button type="submit" className="btn btn-orange btn-sm aprov-enviar" disabled={enviando || !texto.trim()}>
          {enviando ? "Enviando…" : "Enviar observação"}
        </button>
        {erro && (
          <p className="aprov-erro" role="alert">
            {erro}
          </p>
        )}
      </form>
    </section>
  );
}

function ItemPendencia({ p, resposta, recarregar }: { p: (typeof pendencias)[number]; resposta?: Pendencia; recarregar: () => void }) {
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, iniciar] = useTransition();
  const campo = `aprov-pend-${p.id}`;

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    iniciar(async () => {
      setErro("");
      const r = await enviarPendencia(p.id, texto);
      // cleared only after the server confirms, so a failure never loses the text
      if (r.ok) {
        setTexto("");
        recarregar();
      } else setErro(r.erro);
    });
  };

  return (
    <li>
      <form className="aprov-pend-item" onSubmit={enviar}>
        <label htmlFor={campo} className="aprov-pend-titulo">
          {p.titulo}
        </label>
        <p id={`${campo}-explica`} className="aprov-pend-explica">
          {p.explicacao}
        </p>
        <div aria-live="polite">
          {resposta && (
            <>
              <span className="aprov-sec-chip is-aprovada">Enviada em {dia(resposta.data)}</span>
              <p className="aprov-pend-ultima">{resposta.texto}</p>
            </>
          )}
        </div>
        <textarea
          id={campo}
          rows={2}
          maxLength={LIMITE_MENSAGEM}
          value={texto}
          aria-describedby={`${campo}-explica`}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit" className="btn btn-orange btn-sm aprov-enviar" disabled={enviando || !texto.trim()}>
          {enviando ? "Enviando…" : "Enviar"}
        </button>
        {erro && (
          <p className="aprov-erro" role="alert">
            {erro}
          </p>
        )}
      </form>
    </li>
  );
}

function Pendencias({ ativo }: { ativo: boolean }) {
  const [aberta, setAberta] = useState(false);
  const [estado, setEstado] = useState<EstadoPendencias | null>(null);
  const recarregar = useCallback(
    () => carregarPendencias().then(setEstado, () => setEstado({ ok: false, erro: "Não foi possível carregar as pendências." })),
    [],
  );

  useEffect(() => {
    if (ativo) recarregar();
  }, [ativo, recarregar]);

  const respostas = (estado?.ok && estado.respostas) || {};
  const enviadas = pendencias.filter((p) => respostas[p.id]).length;

  return (
    <section className="aprov-pendencias" aria-labelledby="aprov-pend-alternar">
      <h2 className="aprov-rotulo">
        <button
          type="button"
          id="aprov-pend-alternar"
          className="aprov-pend-alternar"
          aria-expanded={aberta}
          aria-controls="aprov-pend-lista"
          onClick={() => setAberta(!aberta)}
        >
          Pendências
          <span className="aprov-meta">
            {enviadas} de {pendencias.length} enviadas
          </span>
          <ChevronDown size={16} aria-hidden />
        </button>
      </h2>
      {aberta && (
        <div id="aprov-pend-lista">
          {estado && !estado.ok && (
            <p className="aprov-erro" role="alert">
              {estado.erro}
            </p>
          )}
          <ol className="aprov-pend-lista">
            {pendencias.map((p) => (
              <ItemPendencia key={p.id} p={p} resposta={respostas[p.id]} recarregar={recarregar} />
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

export function BarraAprovacao() {
  const ativo = useModoAprovacao();
  const escolhas = useEscolhas();
  const pagina = usePathname();
  const [aberta, setAberta] = useState(true);
  const [estado, setEstado] = useState<Estado | null>(null);
  const [mexida, setMexida] = useState<string[] | null>(null);
  const [erroOrdem, setErroOrdem] = useState("");
  const [enviandoOrdem, iniciarOrdem] = useTransition();

  // on a phone the open panel would hide the page being judged
  useEffect(() => {
    if (matchMedia("(max-width: 720px)").matches) setAberta(false);
  }, []);

  const temPagina = Boolean(paginaDe(pagina));
  const recarregar = useCallback(
    () => carregar(pagina).then(setEstado, () => setEstado({ ok: false, erro: "Não foi possível carregar as aprovações." })),
    [pagina],
  );

  useEffect(() => {
    setEstado(null);
    setMexida(null);
    setErroOrdem("");
    if (ativo && temPagina) recarregar();
  }, [ativo, temPagina, recarregar]);

  // with no choice in the link, show what the client already approved
  useEffect(() => {
    if (!estado?.ok) return;
    for (const [id, a] of Object.entries(estado.aprovacoes)) if (!(id in escolhas)) escolher(id, a.variacao);
    // runs only when fresh approvals arrive, not on every choice
  }, [estado]);

  const secoes = useSecoes(ativo && temPagina, pagina);
  const chave = secoes.map((s) => s.id).join(",");
  const salva = estado?.ok ? estado.ordem : null;
  // memoized by content: BarrasSecao re-applies the order and re-measures whenever these arrays change identity
  const base = useMemo(() => reconciliar(salva ?? [], chave ? chave.split(",") : []), [chave, salva]);
  const ordem = useMemo(() => (mexida ? reconciliar(mexida, base) : base), [mexida, base]);
  const alterada = ordem.join() !== base.join();
  const marcas = (estado?.ok && estado.secoes) || SEM_MARCAS;
  const aprovacoes = (estado?.ok && estado.aprovacoes) || SEM_APROVACOES;

  // destino: index in the order without the moved block
  const mover = useCallback(
    (id: string, destino: number) => {
      const nova = ordem.filter((x) => x !== id);
      nova.splice(Math.max(0, Math.min(destino, nova.length)), 0, id);
      setMexida(nova);
    },
    [ordem],
  );

  if (!ativo) return null;

  const nomeDe = (id: string) => secoes.find((s) => s.id === id)?.nome ?? id;
  const feitas = secoes.filter((s) => marcas[s.id]?.status === "aprovada").length;
  const todas = secoes.length > 0 && feitas === secoes.length;
  const lista = Object.keys(paginas);
  const atual = lista.indexOf(pagina);
  const proxima = atual >= 0 ? lista[(atual + 1) % lista.length] : null;

  // the new order is recorded only on this click, never while dragging
  const enviarNovaOrdem = () =>
    iniciarOrdem(async () => {
      setErroOrdem("");
      const r = await enviarOrdem(pagina, ordem, ordem.map(nomeDe));
      if (!r.ok) return setErroOrdem(r.erro);
      await recarregar();
      setMexida(null);
    });

  const barras = temPagina && (
    <BarrasSecao pagina={pagina} secoes={secoes} ordem={ordem} marcas={marcas} aprovacoes={aprovacoes} mover={mover} recarregar={recarregar} />
  );

  // collapsed: one obvious button instead of a quiet header the client misses
  if (!aberta)
    return (
      <>
        {barras}
        <aside className="aprov-barra is-fechada" aria-label="Modo de aprovação">
          <button type="button" className="aprov-abrir" aria-expanded={false} aria-controls="aprov-corpo" onClick={() => setAberta(true)}>
            {temPagina ? "Aprovar esta página" : "Revisar esta página"}
            {secoes.length > 0 && (
              <span className="aprov-abrir-conta">
                {feitas}/{secoes.length}
              </span>
            )}
            <ChevronUp size={18} aria-hidden />
          </button>
        </aside>
      </>
    );

  return (
    <>
      {barras}
      <aside className={`aprov-barra${aberta ? " is-aberta" : ""}`} aria-label="Modo de aprovação">
        <div className="aprov-topo">
          <div className="aprov-titulos">
            <span className="aprov-eyebrow">Aprovação do site</span>
            <strong className="aprov-pagina">{paginaDe(pagina)?.nome ?? "Página fora da revisão"}</strong>
          </div>
          {secoes.length > 0 && (
            <span className={`aprov-progresso${todas ? " is-ok" : ""}`} aria-label={`${feitas} de ${secoes.length} seções aprovadas`}>
              {todas && <Check size={14} aria-hidden />}
              {feitas}/{secoes.length}
            </span>
          )}
          <button
            type="button"
            className="aprov-icone"
            aria-expanded={aberta}
            aria-controls="aprov-corpo"
            aria-label={aberta ? "Recolher painel" : "Abrir painel"}
            onClick={() => setAberta(!aberta)}
          >
            {aberta ? <ChevronDown size={18} aria-hidden /> : <ChevronUp size={18} aria-hidden />}
          </button>
        </div>
        {aberta && (
          <div id="aprov-corpo" className="aprov-corpo">
            {estado && !estado.ok && (
              <p className="aprov-erro" role="alert">
                {estado.erro}
              </p>
            )}
            {secoes.length > 0 && (
              <section className="aprov-secao" aria-labelledby="aprov-secoes-titulo">
                <h2 id="aprov-secoes-titulo" className="aprov-rotulo">
                  {feitas} de {secoes.length} seções aprovadas
                </h2>
                <ol className="aprov-secoes">
                  {ordem.map((id) => {
                    const status = marcas[id]?.status ?? "pendente";
                    return (
                      <li key={id}>
                        <button type="button" onClick={() => secoes.find((s) => s.id === id)?.el.scrollIntoView({ block: "start" })}>
                          <span className="aprov-secoes-nome">{nomeDe(id)}</span>
                          <span className={`aprov-sec-chip is-${status}`}>{ROTULO[status]}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                {alterada && (
                  <div className="aprov-ordem">
                    <button type="button" className="btn btn-orange btn-sm" disabled={enviandoOrdem} onClick={enviarNovaOrdem}>
                      {enviandoOrdem ? "Enviando…" : "Enviar nova ordem"}
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" disabled={enviandoOrdem} onClick={() => setMexida(null)}>
                      Desfazer ordem
                    </button>
                  </div>
                )}
                {erroOrdem && (
                  <p className="aprov-erro" role="alert">
                    {erroOrdem}
                  </p>
                )}
              </section>
            )}
            {temPagina && <Conversa pagina={pagina} estado={estado} recarregar={recarregar} />}
            <Pendencias ativo={ativo} />
            <details className="aprov-todas">
              <summary className="aprov-rotulo">
                Todas as páginas ({lista.length})
                <ChevronDown size={16} aria-hidden />
              </summary>
              <nav aria-label="Páginas em aprovação">
                <ul className="aprov-paginas">
                  {lista.map((p) => {
                    const n = mudancasDa(p).length;
                    return (
                      <li key={p}>
                        <Link href={p} aria-current={p === pagina ? "page" : undefined}>
                          <span>{paginas[p].nome}</span>
                          <span className="aprov-meta">{p === pagina ? "Você está aqui" : n ? `${n} escolha${n > 1 ? "s" : ""}` : "só revisar"}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </details>
            {proxima && (
              <Link href={proxima} className="btn btn-outline btn-sm aprov-proxima">
                Próxima página
                <ArrowRight size={18} aria-hidden />
              </Link>
            )}
            <a className="aprov-sair" href="/aprovar?sair">
              Sair do modo de aprovação
            </a>
          </div>
        )}
      </aside>
    </>
  );
}

