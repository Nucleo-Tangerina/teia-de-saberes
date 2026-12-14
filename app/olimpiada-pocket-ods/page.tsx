import type { Metadata } from "next";
import { JsonLd, pageMeta, serviceLd } from "../seo";
import Link from "next/link";
import { CheckList, CtaBlock, FiosLigados, IconGrid, PageHero, Ponte, SectionHead, StepsThread } from "../ui";

export const metadata: Metadata = pageMeta("/olimpiada-pocket-ods", "Olimpíada Pocket ODS para escolas – Teia de Saberes", "Olimpíada ODS em três fases para redes de ensino públicas e privadas: estudantes do fundamental e médio estudam os 17 ODS e criam projetos para a comunidade.", "/images/sol5.jpg");

// Textos tirados da Apresentação Pocket ODS e das propostas para prefeituras e empresas.
// Ficam de fora, por decisão do cliente: valores, contatos e números sem fonte.
const phases = [
  {
    accent: "#FFB000",
    title: "Trilha de aprendizagem",
    text: "Trilhas gamificadas, quizzes e testes apresentam os 17 ODS, articulados com a BNCC e a realidade local. Em grupos, com professor-tutor, os alunos observam a realidade e registram situações-problema. Ao final, uma avaliação online gera o diagnóstico da rede.",
  },
  {
    accent: "#2679AD",
    title: "Desenvolvimento de projetos",
    text: "Com o Arco de Maguerez, a problematização vira proposta concreta de intervenção. Aulas e treinamentos orientam a construção de projetos sociais, ambientais ou comunitários. São selecionados os de maior coerência metodológica e potencial de impacto.",
  },
  {
    accent: "#F02A89",
    title: "Evento final",
    text: "Os estudantes apresentam seus projetos oralmente a um júri com representantes do poder público e convidados. O evento é registrado e divulgado e, mais tarde, os projetos são reunidos em um dossiê pedagógico.",
  },
];

const mudancasNaEscola = [
  "A olimpíada é desafiadora. Aborda problemas da vida, que requerem uma postura criativa e lógica. Ela aparece inicialmente como uma atividade opcional e interessante.",
  "Enquanto alunos e professores resolvem os problemas e se envolvem no processo, eles descobrem novos conteúdos, aptidões e talentos com foco na vida cotidiana e real.",
  "O aluno desenvolve meios próprios de preparação e fortalece sua autonomia diante do conhecimento e suas habilidades cognitivas, metacognitivas e socioemocionais.",
  "A comunidade escolar envolvida torna-se multiplicadora da cultura olímpica. A participação aumenta e os resultados na olimpíada melhoram.",
  "As novas formas de pensamento impactam positivamente o modelo de ensino-aprendizagem.",
];

const abordagem = [
  { icon: "compass", title: "Conectada", text: "Olhar sobre os temas pautados pela Agenda 2030 e pelos grandes pensadores contemporâneos." },
  { icon: "handshake", title: "Hands-on", text: "Aprendizagem e produção de projetos sobre problemas reais da região dos participantes." },
  { icon: "layers", title: "Transdisciplinar", text: "Múltiplos componentes curriculares interconectados." },
  { icon: "users", title: "Engajada", text: "Conectada com uma geração de jovens engajados em pautas relevantes do mundo atual." },
  { icon: "lightbulb", title: "Autoral", text: "Estímulo ao pensamento crítico, à proatividade e à autoria dos participantes." },
  { icon: "clock", title: "Contraturno", text: "A olimpíada pode se tornar um programa de contraturno." },
];

const pilares = [
  { icon: "book-open", title: "Metodologia robusta", text: "Todas as fases são orientadas por metodologias ativas, com destaque para a Metodologia da Problematização com o Arco de Maguerez. O professor é fortalecido como mediador qualificado." },
  { icon: "school", title: "Níveis de acordo com o aluno", text: "Nos Anos Iniciais, o professor conduz atividades com foco em cidadania e abordagem lúdica. Nos Anos Finais, o estudante assume papel protagonista diante dos problemas reais do território." },
  { icon: "sprout", title: "Flexibilidade no formato", text: "O número de participantes, as atividades, as formações, os reconhecimentos e o evento final se ajustam ao orçamento, às prioridades da gestão e à rede municipal." },
];

const gestao = [
  { icon: "award", title: "Marca de gestão inovadora", text: "Posicionamento do município como referência regional em educação do futuro, formação cidadã e desenvolvimento sustentável." },
  { icon: "target", title: "Eficiência financeira", text: "Iniciativa de alto impacto pedagógico e engajamento social com baixo custo por aluno." },
  { icon: "landmark", title: "Atração de recursos", text: "Municípios alinhados à Agenda 2030 tornam-se candidatos naturais a prêmios, selos de gestão e repasses vinculados ao desempenho educacional." },
];

const empresas = [
  "Reputação e visibilidade junto a escolas, famílias, comunidade e poder público local.",
  "Relatórios de impacto (estudantes alcançados, projetos gerados, ODS tratados) prontos para relatórios de sustentabilidade.",
  "Engajamento territorial onde a empresa atua.",
  "Formato flexível e escalável, com escopo e alcance ajustados ao patrocínio.",
];

export default function OlimpiadaPocketOds() {
  return (
    <>
      <JsonLd data={serviceLd("/olimpiada-pocket-ods", "Olimpíada Pocket ODS", metadata.description, "Olimpíada educacional sobre os ODS")} />
      <PageHero
        crumbs={[{ label: "Soluções", href: "/solucoes-educacionais" }, { label: "Olimpíada Pocket ODS" }]}
        eyebrow="OLIMPÍADA POCKET ODS"
        title="Estudantes que transformam a própria comunidade."
        lead="Uma competição educacional para redes de ensino públicas e privadas."
        img="/images/sol5.jpg"
        imgAlt="Pessoa usando calculadora sobre gráficos impressos, ao lado de um teclado"
      >
        <Link href="/contato?interesse=olimpiada" className="btn btn-orange">
          Fale com nossa equipe
        </Link>
      </PageHero>

      <section className="section container narrow-col" aria-labelledby="formativo">
        <div className="stack" data-reveal>
          <h2 id="formativo">Mais que competição, um processo formativo.</h2>
          <p className="body">
            Uma olimpíada é um jogo, mas por trás do jogo ela é um processo formativo. O coração desse processo são os
            problemas: não se aprende recebendo pronto, mas desvendando.
          </p>
          <p className="body">
            Esse processo gera interesse, autonomia e vínculos significativos, sustenta uma cultura de curiosidade e
            espírito investigativo e, com isso, transforma as comunidades educacionais.
          </p>
          <p className="body">
            A Olimpíada Pocket ODS apoia municípios, em especial de pequeno e médio porte, na valorização da educação
            pública. No curto prazo, mobiliza escolas, professores, estudantes e comunidade. No médio e longo prazo,
            funciona como leitura da rede municipal, identificando potencialidades, fragilidades e pontos de melhoria.
          </p>
        </div>
      </section>

      <section className="band-soft" aria-labelledby="fases">
        <div className="section container">
          <SectionHead id="fases" eyebrow="AS TRÊS FASES" title="Como a Olimpíada acontece, do início à culminância." />
          <StepsThread steps={phases} />
        </div>
      </section>

      <section className="section container split align-top" aria-labelledby="parceria">
        <div className="stack" data-reveal>
          <p className="eyebrow">QUEM REALIZA</p>
          <h2 id="parceria">Instituto Vertere e Teia de Saberes.</h2>
          <p className="body">
            O Instituto Vertere tem ampla experiência na concepção e execução de olimpíadas educacionais, competições
            pedagógicas e projetos de engajamento em larga escala: estrutura, trilhas formativas e rigor metodológico.
          </p>
          <p className="body">
            A Teia de Saberes é reconhecida por sua atuação direta em escolas públicas de pequenas cidades, com
            diagnóstico, formação docente e reorganização pedagógica conectados à realidade local.
          </p>
        </div>
        <div className="stack" data-reveal>
          <p className="eyebrow">NAS ESCOLAS</p>
          <h2>O que muda quando a olimpíada chega.</h2>
          <ol className="tear-rows numbered">
            {mudancasNaEscola.map((t, i) => (
              <li key={t}>
                <span className="tear-num" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band-soft" aria-labelledby="abordagem">
        <div className="section container">
          <SectionHead id="abordagem" eyebrow="ABORDAGEM PEDAGÓGICA" title="Conectada à realidade." />
          <IconGrid items={abordagem} cols={3} />
        </div>
      </section>

      <section className="section container" aria-labelledby="pilares">
        <SectionHead id="pilares" eyebrow="PILARES" title="Princípios que orientam a Olimpíada." />
        <IconGrid items={pilares} cols={3} />
      </section>

      <section className="band-soft" aria-labelledby="palco">
        <div className="section container">
          <SectionHead
            id="palco"
            eyebrow="O PALCO DA EDUCAÇÃO"
            title="Quando a educação ocupa o centro da agenda pública."
            text="O evento final não é apenas uma entrega de medalhas; é um marco para o município. A gestão apresenta à sociedade os talentos descobertos e as soluções criadas para a cidade, com a participação de autoridades, famílias, comunidade escolar e imprensa."
          />
          <IconGrid items={gestao} cols={3} />
        </div>
      </section>

      <section className="section container split align-top" aria-labelledby="empresas">
        <div className="stack" data-reveal>
          <p className="eyebrow">PATROCÍNIO</p>
          <h2 id="empresas">Para empresas e institutos parceiros.</h2>
          <p className="body">
            A Olimpíada oferece alinhamento direto e verificável com o critério Social do ESG, com rastreabilidade de
            impacto e conexão com os ODS da ONU. Valores sob proposta.
          </p>
        </div>
        <CheckList items={empresas} />
      </section>

      <Ponte>Participação estudantil, escola ligada à comunidade e uma nova relação com o planeta.</Ponte>

      <CtaBlock
        title="Quer levar a Olimpíada para a sua rede ou apoiar uma edição?"
        text="Fale com nossa equipe."
        label="Fale com nossa equipe"
        href="/contato?interesse=olimpiada"
      />

      <FiosLigados slug="olimpiada" />
    </>
  );
}
