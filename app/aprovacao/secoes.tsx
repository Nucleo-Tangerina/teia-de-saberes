"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { ArrowDown, ArrowUp, Check, GripVertical } from "lucide-react";
import { aprovar, marcarSecao } from "./actions";
import { ID_SECAO, LIMITE_MENSAGEM, type Aprovacao, type Secao } from "./comentarios";
import { escolher, useEscolhas } from "./estado";
import { mudancaPorId, slug, type Mudanca } from "./mudancas";

// Section approval (approval mode only): every block of a registered page can be approved, sent back with a note,
// or dragged to a new place. The page's own nodes are never moved: main becomes a flex column and each block gets style.order.

export type InfoSecao = { id: string; nome: string; el: HTMLElement; mudancas: string[] };
export const ROTULO: Record<string, string> = { pendente: "Pendente", aprovada: "Aprovada", mudar: "Precisa mudar" };

const dia = (iso: string) => new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
const letra = (i: number) => String.fromCharCode(65 + i);
const texto = (el: Element | null) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

/** Blocks = children of main#conteudo; display: contents wrappers (the <Variante> one) are looked through. */
function detectar(): InfoSecao[] {
  const main = document.getElementById("conteudo");
  if (!main) return [];
  const els: HTMLElement[] = [];
  const visitar = (pai: Element) => {
    for (const c of Array.from(pai.children)) {
      if (!(c instanceof HTMLElement)) continue;
      if (getComputedStyle(c).display === "contents") visitar(c);
      else if (c.offsetHeight > 0) els.push(c);
    }
  };
  visitar(main);
  const usados = new Set<string>();
  return els.map((el, i) => {
    const titulo = texto(el.querySelector("h1, h2"));
    const rotulo = el.getAttribute("aria-label") ?? "";
    const candidatos = [el.id, el.getAttribute("aria-labelledby")?.split(/\s+/)[0], slug(rotulo), slug(titulo)];
    let id = candidatos.map((c) => (c ?? "").toLowerCase()).find((c) => ID_SECAO.test(c)) ?? `bloco-${i + 1}`;
    if (usados.has(id)) {
      let n = 2;
      while (usados.has(`${id.slice(0, 56)}-${n}`)) n++;
      id = `${id.slice(0, 56)}-${n}`;
    }
    usados.add(id);
    const marcadas = [el.closest("[data-mudanca]"), ...Array.from(el.querySelectorAll("[data-mudanca]"))];
    const mudancas = [...new Set(marcadas.filter(Boolean).map((m) => m.getAttribute("data-mudanca")))];
    return { id, nome: (titulo || rotulo || `Bloco ${i + 1}`).slice(0, 120), el, mudancas };
  });
}

const mesmas = (a: InfoSecao[], b: InfoSecao[]) =>
  a.length === b.length && a.every((s, i) => s.el === b[i].el && s.id === b[i].id && s.nome === b[i].nome && s.mudancas.join() === b[i].mudancas.join());

/** Current blocks of the page, kept in sync as React swaps content (navigation, variations). */
export function useSecoes(ativo: boolean, pagina: string): InfoSecao[] {
  const [secoes, setSecoes] = useState<InfoSecao[]>([]);
  useEffect(() => {
    const main = document.getElementById("conteudo");
    if (!ativo || !main) {
      setSecoes([]);
      return;
    }
    let raf = 0;
    const atualizar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const novas = detectar();
        setSecoes((antes) => (mesmas(antes, novas) ? antes : novas));
      });
    };
    atualizar();
    const mo = new MutationObserver(atualizar);
    mo.observe(main, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ativo, pagina]);
  return secoes;
}

/** A/B choice for a change inside the block (same flow the panel used to have). */
function ItemMudanca({ m, aprovada, recarregar }: { m: Mudanca; aprovada?: Aprovacao; recarregar: () => void }) {
  const escolha = useEscolhas()[m.id] ?? m.padrao;
  const [enviando, iniciar] = useTransition();
  const [erro, setErro] = useState("");
  const jaAprovada = aprovada?.variacao === escolha;
  const nomeAprovada = m.variacoes.find((v) => v.id === aprovada?.variacao)?.nome;
  const letraEscolha = letra(Math.max(0, m.variacoes.findIndex((v) => v.id === escolha)));

  const confirmar = () =>
    iniciar(async () => {
      setErro("");
      const r = await aprovar(m.id, escolha);
      if (r.ok) recarregar();
      else setErro(r.erro);
    });

  return (
    <fieldset className="aprov-sec-mudanca">
      <legend>{m.titulo}</legend>
      <p className="aprov-expl">{m.explicacao}</p>
      <div className="aprov-opcoes">
        {m.variacoes.map((v, i) => (
          <label key={v.id} className="aprov-opcao">
            <input type="radio" name={`secao-${m.id}`} value={v.id} checked={escolha === v.id} onChange={() => escolher(m.id, v.id)} />
            <span className="aprov-letra" aria-hidden>
              {letra(i)}
            </span>
            <span className="aprov-opcao-texto">
              <strong>{v.nome}</strong>
              <span>{v.descricao}</span>
            </span>
            <span className="aprov-radio" aria-hidden />
          </label>
        ))}
      </div>
      {aprovada && (
        <p className="aprov-ok">
          <Check size={16} aria-hidden />
          <span>
            Aprovada: {nomeAprovada} em {dia(aprovada.data)}
          </span>
        </p>
      )}
      {!jaAprovada && (
        <button type="button" className="btn btn-sm aprov-aprovar" disabled={enviando} onClick={confirmar}>
          {enviando ? "Enviando…" : `${aprovada ? "Trocar para" : "Aprovar"} opção ${letraEscolha}`}
        </button>
      )}
      {erro && (
        <p className="aprov-erro" role="alert">
          {erro}
        </p>
      )}
    </fieldset>
  );
}

type Pos = { top: number; left: number };

type PropsBarra = {
  pagina: string;
  s: InfoSecao;
  i: number;
  total: number;
  p: Pos;
  marca?: Secao;
  aprovacoes: Record<string, Aprovacao>;
  mover: (id: string, destino: number) => void;
  arrastar: (e: React.PointerEvent<HTMLElement>, id: string) => void;
  recarregar: () => void;
};

function BarraSecao({ pagina, s, i, total, p, marca, aprovacoes, mover, arrastar, recarregar }: PropsBarra) {
  const [mudando, setMudando] = useState(false);
  const [pedido, setPedido] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, iniciar] = useTransition();
  const status = marca?.status ?? "pendente";
  const mudancas = s.mudancas.map(mudancaPorId).filter((m) => m && m.pagina === pagina);

  const marcar = (st: "aprovada" | "mudar", t: string) =>
    iniciar(async () => {
      setErro("");
      const r = await marcarSecao(pagina, s.id, s.nome, st, t);
      // the note is cleared only after the server confirms, so a failure never loses it
      if (r.ok) {
        setMudando(false);
        setPedido("");
        recarregar();
      } else setErro(r.erro);
    });

  return (
    <div
      className={`aprov-sec-barra is-${status}`}
      style={{ top: p.top + 8, left: p.left + 8 }}
      role="group"
      aria-label={`Seção ${i + 1} de ${total}: ${s.nome}`}
    >
      <div className="aprov-sec-linha">
        <span className="aprov-sec-alca" aria-hidden title="Arraste para mudar a ordem" onPointerDown={(e) => arrastar(e, s.id)}>
          <GripVertical size={18} />
        </span>
        <button type="button" className="aprov-sec-icone" aria-label="Mover seção para cima" disabled={i === 0} onClick={() => mover(s.id, i - 1)}>
          <ArrowUp size={16} aria-hidden />
        </button>
        <button type="button" className="aprov-sec-icone" aria-label="Mover seção para baixo" disabled={i === total - 1} onClick={() => mover(s.id, i + 1)}>
          <ArrowDown size={16} aria-hidden />
        </button>
        <span className="aprov-sec-nome">{s.nome}</span>
        <span className={`aprov-sec-chip is-${status}`}>{ROTULO[status]}</span>
      </div>
      <div className="aprov-sec-acoes">
        <button type="button" className="aprov-sec-botao is-aprovar" disabled={enviando || status === "aprovada"} onClick={() => marcar("aprovada", "")}>
          <Check size={16} aria-hidden />
          Aprovar
        </button>
        <button
          type="button"
          className="aprov-sec-botao is-mudar"
          aria-expanded={mudando}
          disabled={enviando}
          onClick={() => {
            if (!mudando && !pedido && marca?.status === "mudar") setPedido(marca.texto);
            setMudando(!mudando);
          }}
        >
          <span className="aprov-longo">Precisa mudar</span>
          <span className="aprov-curto">Mudar</span>
        </button>
      </div>
      {mudando && (
        <form
          className="aprov-sec-form"
          onSubmit={(e) => {
            e.preventDefault();
            marcar("mudar", pedido);
          }}
        >
          <label htmlFor={`aprov-mudar-${s.id}`} className="sr-only">
            O que precisa mudar em {s.nome}
          </label>
          <textarea
            id={`aprov-mudar-${s.id}`}
            rows={3}
            maxLength={LIMITE_MENSAGEM}
            value={pedido}
            onChange={(e) => setPedido(e.target.value)}
            placeholder="O que precisa mudar nesta seção?"
            autoFocus
          />
          <button type="submit" className="aprov-sec-botao is-enviar" disabled={enviando || !pedido.trim()}>
            {enviando ? "Enviando…" : "Enviar"}
          </button>
        </form>
      )}
      {erro && (
        <p className="aprov-erro" role="alert">
          {erro}
        </p>
      )}
      {mudancas.map((m) => (
        <ItemMudanca key={m.id} m={m} aprovada={aprovacoes[m.id]} recarregar={recarregar} />
      ))}
    </div>
  );
}

type PropsBarras = {
  pagina: string;
  secoes: InfoSecao[];
  ordem: string[];
  marcas: Record<string, Secao>;
  aprovacoes: Record<string, Aprovacao>;
  mover: (id: string, destino: number) => void;
  recarregar: () => void;
};

export function BarrasSecao({ pagina, secoes, ordem, marcas, aprovacoes, mover, recarregar }: PropsBarras) {
  const [pos, setPos] = useState<Record<string, Pos>>({});
  const [linha, setLinha] = useState<number | null>(null);
  const seguir = useRef("");

  // order and status go on the page's nodes as style.order and data attributes only
  useLayoutEffect(() => {
    const main = document.getElementById("conteudo");
    if (!main || !secoes.length) return;
    main.setAttribute("data-aprov-ordem", "");
    for (const s of secoes) {
      s.el.style.order = String(ordem.indexOf(s.id) + 1);
      s.el.setAttribute("data-aprov-sec", marcas[s.id]?.status ?? "pendente");
    }
    return () => {
      main.removeAttribute("data-aprov-ordem");
      for (const s of secoes) {
        s.el.style.removeProperty("order");
        s.el.removeAttribute("data-aprov-sec");
      }
    };
  }, [secoes, ordem, marcas]);

  const medir = useCallback(() => {
    const out: Record<string, Pos> = {};
    for (const s of secoes) {
      const r = s.el.getBoundingClientRect();
      out[s.id] = { top: r.top + scrollY, left: r.left + scrollX };
    }
    setPos(out);
  }, [secoes]);

  // after a keyboard move, bring the block (and the focused button on its bar) back into view
  useLayoutEffect(() => {
    medir();
    const s = secoes.find((x) => x.id === seguir.current);
    seguir.current = "";
    s?.el.scrollIntoView({ block: "start" }); // html scroll-padding-top keeps it below the sticky header
  }, [medir, ordem]);

  useEffect(() => {
    let raf = 0;
    const agendar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(medir);
    };
    const ro = new ResizeObserver(agendar);
    secoes.forEach((s) => ro.observe(s.el));
    addEventListener("resize", agendar);
    // reveal animations move blocks after layout
    document.addEventListener("transitionend", agendar, true);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("resize", agendar);
      document.removeEventListener("transitionend", agendar, true);
    };
  }, [secoes, medir]);

  const moverTeclado = (id: string, destino: number) => {
    seguir.current = id;
    mover(id, destino);
  };

  // pointer events cover mouse, pen and touch; the handle has touch-action: none so a drag never scrolls
  const arrastar = (e: React.PointerEvent<HTMLElement>, id: string) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const alca = e.currentTarget;
    const el = secoes.find((s) => s.id === id)?.el;
    const outros = ordem.filter((x) => x !== id).map((x) => secoes.find((s) => s.id === x)?.el).filter(Boolean);
    let y = e.clientY;
    let destino = ordem.indexOf(id);
    let raf = 0;
    alca.setPointerCapture(e.pointerId);
    el?.setAttribute("data-aprov-arrastando", "");

    const passo = () => {
      if (y < 90) scrollBy({ top: -14, behavior: "instant" });
      else if (y > innerHeight - 90) scrollBy({ top: 14, behavior: "instant" });
      const rects = outros.map((o) => o.getBoundingClientRect());
      const i = rects.findIndex((r) => y < r.top + r.height / 2);
      destino = i < 0 ? rects.length : i;
      const borda = i < 0 ? rects[rects.length - 1]?.bottom : rects[i].top;
      setLinha(borda === undefined ? null : borda + scrollY);
      raf = requestAnimationFrame(passo);
    };
    const mexer = (ev: PointerEvent) => {
      y = ev.clientY;
    };
    const soltar = (ev: PointerEvent) => {
      cancelAnimationFrame(raf);
      alca.removeEventListener("pointermove", mexer);
      alca.removeEventListener("pointerup", soltar);
      alca.removeEventListener("pointercancel", soltar);
      el?.removeAttribute("data-aprov-arrastando");
      setLinha(null);
      if (ev.type === "pointerup") mover(id, destino);
    };
    alca.addEventListener("pointermove", mexer);
    alca.addEventListener("pointerup", soltar);
    alca.addEventListener("pointercancel", soltar);
    raf = requestAnimationFrame(passo);
  };

  return createPortal(
    <div className="aprov-camada">
      {ordem.map((id, i) => {
        const s = secoes.find((x) => x.id === id);
        if (!s || !pos[id]) return null;
        return (
          <BarraSecao
            key={id}
            pagina={pagina}
            s={s}
            i={i}
            total={ordem.length}
            p={pos[id]}
            marca={marcas[id]}
            aprovacoes={aprovacoes}
            mover={moverTeclado}
            arrastar={arrastar}
            recarregar={recarregar}
          />
        );
      })}
      {linha !== null && <div className="aprov-linha" style={{ top: linha }} aria-hidden />}
    </div>,
    document.body,
  );
}
