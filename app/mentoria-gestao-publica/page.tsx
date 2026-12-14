import type { Metadata } from "next";
import { JsonLd, pageMeta, serviceLd } from "../seo";
import { ContactForm } from "../interactive";
import { CheckList, FiosLigados, IconGrid, PageHero, Ponte, SectionHead, stagger } from "../ui";

export const metadata: Metadata = pageMeta("/mentoria-gestao-publica", "Mentoria para Secretaria Municipal de Educação – Teia de Saberes", "Mentoria de 12 meses para secretarias municipais de educação: Plano Municipal de Educação, PPA, LDO e LOA, programas do FNDE e encontros quinzenais.", "/images/sol0.jpg");

// Programa: texto literal das páginas 6 a 9 de "2025 - Nova Proposta Mentoria". Não reescrever.
const programa = [
  {
    title: "Seleção Personalizada:",
    text: "A rede municipal terá total liberdade para determinar o público prioritário da formação de 100 horas, com encontros quinzenais. As opções incluem:",
    items: [
      ["Diretores e especialistas escolares:", "Para fortalecer a gestão democrática e a liderança escolar."],
      ["Especialistas da SME:", "Foco em aprimorar estratégias pedagógicas e de supervisão."],
      ["Professores:", "Desenvolvimento de práticas inovadoras em sala de aula e incentivo ao protagonismo dos estudantes."],
    ],
  },
  {
    title: "Metodologias Modernas e Relevantes:",
    text: "Utilizaremos abordagens como a Metodologia de Trabalho de Projetos e a Metodologia da Problematização, adaptadas às demandas da sua rede educacional.",
    items: [],
  },
  {
    title: "Encontros Quinzenais e Flexíveis:",
    text: "",
    items: [
      ["Duração: até 1h30 por sessão com especialistas em educação:", "Foco em aprimorar estratégias pedagógicas e de supervisão."],
      ["Foco: Resolver desafios específicos da educação local e implementar melhorias práticas.", ""],
    ],
  },
  {
    title: "Desenvolvimento de Planos Estratégicos e Operacionais:",
    text: "",
    items: [
      ["Plano Municipal de Educação (PME):", "Construção colaborativa alinhada às metas educacionais locais."],
      ["PPA, LDO e LOA:", "Consultoria para planejamento orçamentário eficiente e transparente."],
    ],
  },
];

const porQue = [
  { icon: "layers", title: "Flexibilidade:", text: "Cada município decide os participantes da formação com base em suas necessidades estratégicas." },
  { icon: "users", title: "Equipe de Especialistas:", text: "Contamos com profissionais altamente qualificados, como mestres e doutores em políticas públicas, história e ciências sociais." },
  { icon: "sprout", title: "Impacto Real:", text: "Promovemos mudanças práticas, desde a construção de projetos escolares até a elaboração de políticas educacionais sustentáveis." },
];

const publico = [
  "Gestores educacionais;",
  "Diretores escolares;",
  "Especialistas em educação;",
  "Professores interessados em liderar a transformação educacional.",
];

const areas = [
  {
    icon: "landmark",
    title: "Política pública e conteúdos",
    text: "Mentoria em política pública educacional, produção de materiais pedagógicos e capacitação pedagógica com metodologias ativas.",
  },
  {
    icon: "briefcase",
    title: "Financeira e prestação de contas",
    text: "Planejamento orçamentário, SIOPE, PNAE, PDDE, Educacenso e Caixa Escolar (UEX).",
  },
  {
    icon: "layers",
    title: "Técnica e sistemas",
    text: "PAR, SIGARP, SIMEC, CACS, CAE e programas do FNDE, com engenharia e obras para conformidade com as normas.",
  },
  {
    icon: "lightbulb",
    title: "Jurídica e inovação",
    text: "Consultoria sobre caixas escolares e questões legais; automação e soluções digitais para redes públicas.",
  },
];

const assessoriaTexto =
  "Apoiamos a Secretaria nos programas do FNDE (PAR, PDDE, PNAE e Educacenso), no monitoramento dos conselhos (CACS e CAE), no planejamento orçamentário e na prestação de contas (SIOPE) e na regularização e acompanhamento das caixas escolares (UEX). Nossa equipe reúne quatro áreas de apoio:";

export default function MentoriaGestao() {
  return (
    <>
      <JsonLd data={serviceLd("/mentoria-gestao-publica", "Mentoria para Gestão Pública Educacional", metadata.description, "Mentoria para secretarias municipais de educação")} />
      <PageHero
        crumbs={[{ label: "Soluções", href: "/solucoes-educacionais" }, { label: "Mentoria para Gestão Pública" }]}
        eyebrow="MENTORIA"
        title="Planejar juntos o Novo Contrato Social do seu município."
        lead="Gestão democrática para redes que aprendem juntas."
        img="/images/sol0.jpg"
        imgAlt="Gestores reunidos em torno de uma mesa de trabalho"
      >
        <a href="#proposta" className="btn btn-orange">
          Solicite uma proposta
        </a>
        <a href="#como-funciona" className="btn btn-outline">
          Como funciona
        </a>
      </PageHero>

      <section className="section container" aria-labelledby="programa">
        <SectionHead
          id="programa"
          title="O Programa de Mentoria Teia de Saberes"
          text="Uma proposta inovadora para fortalecer a gestão educacional e promover uma educação participativa, com base nos valores de respeito, cooperação e transformação."
        />
      </section>

      <section id="como-funciona" className="band-soft" aria-labelledby="como-funciona-title">
        <div className="section container">
          <SectionHead id="como-funciona-title" title="Como Funciona?" />
          <div className="programa">
            {programa.map((b, i) => (
              <div key={b.title} className="stack-tight" data-reveal style={stagger(i)}>
                <h3>{b.title}</h3>
                {b.text && <p className="body">{b.text}</p>}
                {b.items.length > 0 && (
                  <ul className="tear-rows">
                    {b.items.map(([forte, resto]) => (
                      <li key={forte}>
                        <strong>{forte}</strong> {resto}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="por-que">
        <SectionHead id="por-que" title="Por que escolher a Teia de Saberes?" />
        <IconGrid items={porQue} cols={3} />
      </section>

      <section className="band-soft" aria-label="Público-Alvo e Objetivo Geral">
        <div className="section container split align-top">
          <div className="stack" data-reveal>
            <h2>Público-Alvo:</h2>
            <CheckList items={publico} />
          </div>
          <div className="stack" data-reveal>
            <h2>Objetivo Geral:</h2>
            <p className="lead">
              Desenvolver lideranças educacionais capazes de implementar práticas inovadoras, fortalecer a gestão
              democrática e contribuir para um ensino mais inclusivo e eficaz.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Apoio técnico">
        <div id="assessoria-tecnica" className="section container">
          <div className="section-head narrow" data-reveal>
            <h3>Apoio técnico incluído: assessoria técnica, prestação de contas e caixa escolar.</h3>
            <p className="body">{assessoriaTexto}</p>
          </div>
          <IconGrid items={areas} cols={2} />
          {/* second Ponte on the page (doc: assessoria has its own), so no Ponte component: its id would repeat */}
          <div className="ponte ponte-inline" data-reveal>
            <p className="eyebrow">PONTE COM O NOVO CONTRATO SOCIAL</p>
            <p className="ponte-text">Sem financiamento público bem cuidado, o bem comum não se sustenta.</p>
          </div>
        </div>
      </section>

      <Ponte>
        O relatório pede educação como esforço público e bem comum. Isso começa em um plano municipal construído com a
        comunidade e em um orçamento que o sustente.
      </Ponte>

      <section id="proposta" className="band-soft" aria-labelledby="proposta-title">
        <div className="section container split form-split">
          <div className="stack" data-reveal>
            <p className="eyebrow">SOLICITAÇÃO DE PROPOSTA</p>
            <h2 id="proposta-title">Vamos tecer juntos esse novo futuro?</h2>
            <p className="body">Solicite uma proposta. Nossa equipe vai conhecer a realidade do seu município.</p>
          </div>
          <ContactForm defaultInterest="Mentoria para Gestão Pública" />
        </div>
      </section>

      <FiosLigados slug="gestao" />
    </>
  );
}
