import type { Metadata } from "next";
import { pageMeta } from "../seo";
import Link from "next/link";
import { INSTAGRAM } from "../content";
import { MovimentoBlocks, hasMovimento } from "../movimento-blocks";
import { CtaBlock, PageHero } from "../ui";

// rebuild daily so past palestras drop off without a deploy
export const revalidate = 86400;

export const metadata: Metadata = pageMeta("/em-movimento", "Em movimento: agenda de palestras e turmas – Teia de Saberes", "Agenda de palestras e rodas de conversa para educadores, turmas abertas de formação, novidades das redes de ensino parceiras e artigos da Teia de Saberes.");

export default function EmMovimento() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Em movimento" }]}
        eyebrow="EM MOVIMENTO"
        title="Em movimento"
        lead="Agenda de palestras e rodas de conversa para educadores, turmas abertas de formação e novidades das redes de ensino parceiras."
      />
      <MovimentoBlocks />
      {!hasMovimento() && (
        <section className="section container" aria-label="Agenda">
          <div className="empty" data-reveal>
            <p>As próximas palestras, turmas e conversas aparecem aqui assim que forem confirmadas.</p>
            <div className="actions">
              <a href={INSTAGRAM} className="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">
                Acompanhe no Instagram
              </a>
              <Link href="/contato" className="btn btn-outline btn-sm">
                Fale com a equipe
              </Link>
            </div>
          </div>
        </section>
      )}
      <CtaBlock />
    </>
  );
}
