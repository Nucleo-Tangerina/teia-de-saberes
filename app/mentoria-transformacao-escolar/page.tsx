import type { Metadata } from "next";
import { JsonLd, pageMeta, serviceLd } from "../seo";
import Image from "next/image";
import Link from "next/link";
import { CheckList, CtaBlock, Facts, FiosLigados, IconGrid, PageHero, Ponte, SectionHead, stagger } from "../ui";

export const metadata: Metadata = pageMeta("/mentoria-transformacao-escolar", "Mentoria para Transformação Escolar e formação de professores", "Mentoria de 180 horas em 12 meses para professores e gestores escolares, com análise do território e revisão do Projeto Político-Pedagógico da escola.", "/images/sol1.jpg");

const facts = [
  { label: "Duração", value: "12 meses" },
  { label: "Carga horária", value: "180 horas" },
  { label: "Formato", value: "Presencial e a distância" },
  { label: "Acompanhamento", value: "Próximo, ao longo do ciclo" },
];

const reasons = [
  { icon: "landmark", title: "Direitos humanos", text: "A educação é direito humano e base de sociedades mais igualitárias." },
  { icon: "messages-square", title: "Inovar com escuta", text: "Inovar exige responsabilidade, diálogo e escuta do território." },
  { icon: "sprout", title: "Práticas que permanecem", text: "As práticas construídas hoje precisam permanecer depois de quem as iniciou." },
];

const frentes = [
  "Análise do Território Educativo: diagnóstico participativo de desafios e potencialidades.",
  "Núcleos de Transformação Escolar: professores e gestores que atuam como multiplicadores.",
  "Revisão do Projeto Político-Pedagógico à luz do Novo Contrato Social.",
  "Acompanhamento formativo com metodologias ativas, como o Arco de Maguerez e projetos integradores.",
  "Relatórios e monitoramento, com apresentação de resultados ao final do ciclo.",
];

const results = [
  "Autonomia pedagógica fortalecida.",
  "Professores com visão crítica e inovadora.",
  "Práticas de educação integral e inclusiva.",
  "Soluções construídas coletivamente e sustentáveis.",
  "Uma escola que vira referência de participação para o município.",
];

const commitments = [
  "Educação como bem comum.",
  "Justiça social, equidade e inclusão.",
  "Educação ao longo da vida.",
  "Transformação curricular com base no território.",
  "Futuros sustentáveis (ODS 4, 10, 16 e 17).",
];

// Aguardando fotos de Paty do Alferes e da Fazenda Paraíso enviadas pelo cliente.
const referenceImages: { src: string; alt: string }[] = [];

export default function MentoriaEscolar() {
  return (
    <>
      <JsonLd data={serviceLd("/mentoria-transformacao-escolar", "Mentoria para Transformação Escolar", metadata.description, "Mentoria e formação para equipes escolares")} />
      <PageHero
        crumbs={[{ label: "Soluções", href: "/solucoes-educacionais" }, { label: "Mentoria para Transformação Escolar" }]}
        eyebrow="MENTORIA"
        title="Uma escola que ensina e pratica a cooperação."
        lead="Uma jornada coletiva por uma educação mais justa, inovadora e sustentável."
        img="/images/sol1.jpg"
        imgAlt="Professora em sala de aula com estudantes"
      >
        <Link href="/contato?interesse=escolar" className="btn btn-orange">
          Solicite uma proposta
        </Link>
        <a href="#como-funciona" className="btn btn-outline">
          Como funciona
        </a>
      </PageHero>

      <div className="container facts-wrap">
        <Facts items={facts} />
      </div>

      <section className="section container narrow-col" aria-labelledby="abertura">
        <div className="stack" data-reveal>
          <p className="eyebrow">MENTORIA PARA TRANSFORMAÇÃO ESCOLAR</p>
          <h2 id="abertura">A escola como bem comum, a partir do território.</h2>
          <p className="body">
            Projeto formativo para redes que querem transformar suas escolas em espaços de aprendizagem significativa,
            justiça social e inovação pedagógica. Inspirada no Novo Contrato Social para a Educação e na Agenda 2030,
            parte da ideia de que a escola é um bem comum e se reinventa articulando conhecimento, afetos e participação
            cidadã, a partir do território.
          </p>
        </div>
      </section>

      <section className="band-soft" aria-labelledby="por-que">
        <div className="section container">
          <SectionHead id="por-que" eyebrow="POR QUE INVESTIR" title="Três razões para transformar a escola." center />
          <IconGrid items={reasons} cols={3} />
        </div>
      </section>

      <section id="como-funciona" className="section container" aria-labelledby="como-funciona-title">
        <SectionHead
          id="como-funciona-title"
          eyebrow="COMO FUNCIONA"
          title="Cinco frentes ao longo de um ciclo."
          text="12 meses e 180 horas, presencial e a distância, com acompanhamento próximo."
        />
        <ol className="tear-rows numbered narrow" data-reveal>
          {frentes.map((t, i) => (
            <li key={t}>
              <span className="tear-num" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              {t}
            </li>
          ))}
        </ol>
      </section>

      <section className="band-soft" aria-labelledby="resultados">
        <div className="section container">
          <SectionHead id="resultados" eyebrow="RESULTADOS ESPERADOS" title="O que a mentoria busca construir." />
          <ol className="tear-beneficios">
            {results.map((t, i) => (
              <li key={t} data-reveal style={stagger(Math.min(i, 5))}>
                <span className="tear-num" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{t}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section container" aria-labelledby="compromissos">
        <SectionHead id="compromissos" eyebrow="COMPROMISSOS" title="O que orienta cada escolha." />
        <div className="narrow" data-reveal>
          <CheckList items={commitments} />
        </div>
      </section>

      <section className="band-soft" aria-labelledby="referencia">
        <div className="section container narrow-col">
          <div className="stack" data-reveal>
            <p className="eyebrow">EXPERIÊNCIA DE REFERÊNCIA</p>
            <h2 id="referencia">Paty do Alferes e Escola Fazenda Paraíso.</h2>
            <p className="body">
              A metodologia da mentoria foi construída na prática: com as educadoras de Paty do Alferes (RJ), que
              estudaram com a equipe da Teia de Saberes e transformaram a rotina da Escola da Aldeia, e na Escola
              Estadual Fazenda Paraíso, em Minas Gerais, que o idealizador da Teia geriu de 2019 a 2023 como Comunidade
              de Aprendizagem.
            </p>
          </div>
          {referenceImages.length > 0 && (
            <div className="reference-photos">
              {referenceImages.map((img) => (
                <div key={img.src} className="about-photo" data-reveal="wipe">
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width: 960px) 100vw, 400px" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Ponte>
        O relatório pede pedagogias de cooperação e solidariedade, professores que produzem conhecimento e escolas
        redesenhadas para o coletivo. Os núcleos de transformação são um jeito concreto de fazer isso.
      </Ponte>

      <CtaBlock
        title="Leve a transformação para a sua rede."
        text="Solicite uma proposta e conte como são as escolas da sua rede."
        label="Solicite uma proposta"
        href="/contato?interesse=escolar"
      />

      <FiosLigados slug="escolar" />
    </>
  );
}
