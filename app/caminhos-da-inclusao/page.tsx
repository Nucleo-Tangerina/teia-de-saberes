import type { Metadata } from "next";
import { JsonLd, org, pageMeta } from "../seo";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { CAMINHOS_OFERTA, CAMINHOS_URL, SITE_URL } from "../content";
import { CheckList, Facts, Faq, FiosLigados, PageHero, Ponte, SectionHead, StepsThread, stagger } from "../ui";
import "./caminhos.css";

export const metadata: Metadata = pageMeta("/caminhos-da-inclusao", "Caminhos da Inclusão: curso de mediador escolar de 180 horas", "Curso online de 180 horas para mediador escolar e profissionais da Educação Especial e inclusão escolar, com Ana Paula Jorge, encontros ao vivo e certificado.", "/caminhos/ana-paula-blazer.jpg");

// Copy ported verbatim from the course's sales landing (commit 9f7d1bf, _lp/content.ts), laid out with the
// Tear page's components. The two objections are folded into the FAQ; the guarantee joins the offer.
// shortcut: vídeos de depoimento fora (peso); trazer se o cliente pedir
// shortcut: vídeo de apresentação (YouTube) fora pelo mesmo motivo; trazer se o cliente pedir

const facts = [
  { label: "Formação completa", value: "180h de formação" },
  { label: "Conteúdo estruturado", value: "5 módulos estruturados" },
  { label: "Estude no seu ritmo", value: "Aulas online + aplicativo" },
  { label: "Aprofundamento", value: "Encontros ao vivo quinzenais" },
  { label: "De conclusão", value: "Certificado" },
];

const DOR = [
  {
    q: "Como devo agir?",
    voz: "Tenho conhecimento, mas ainda me sinto inseguro diante de determinadas situações.",
  },
  { q: "Será que estou fazendo certo?", voz: "Tenho medo de realizar uma mediação inadequada." },
  {
    q: "Como transformar teoria em prática?",
    voz: "Estudei Educação Especial, mas sinto falta de orientações aplicáveis à rotina escolar.",
  },
  {
    q: "Estou realmente preparado?",
    voz: "Quero atuar na área, mas não quero chegar à escola sem saber como conduzir situações reais.",
  },
];

const ANTES = [
  "Não sei como agir.",
  "Conhecimento fragmentado.",
  "Teoria sem aplicação.",
  "Insegurança na mediação.",
  "Dúvidas sobre o papel profissional.",
];

const DEPOIS = [
  "Entendo melhor como conduzir situações.",
  "Tenho uma formação estruturada.",
  "Consigo aproximar conhecimento e aplicação.",
  "Tenho mais direcionamento para atuar.",
  "Compreendo melhor minhas responsabilidades.",
];

// The method is four words in the landing; StepsThread hides the empty text.
const METODO = [
  { accent: "#ED8C32", title: "Conhecer", text: "" },
  { accent: "#2679AD", title: "Compreender", text: "" },
  { accent: "#F02A89", title: "Aplicar", text: "" },
  { accent: "#90D518", title: "Atuar", text: "" },
];

const PILARES = [
  { title: "Fundamentos", text: "Entenda os princípios e a legislação que orientam a Educação Especial e Inclusiva." },
  { title: "Compreensão", text: "Conheça aspectos do desenvolvimento humano e diferentes deficiências." },
  { title: "Mediação", text: "Desenvolva conhecimentos relacionados à comunicação, interação e mediação." },
  { title: "Adaptação", text: "Entenda adaptações, estratégias, observação e registros." },
  { title: "Apoio", text: "Prepare-se para aspectos práticos relacionados ao cotidiano e à vida diária." },
];

const BENEFICIOS = [
  { title: "Segurança", text: "Mais clareza para lidar com situações da rotina escolar." },
  { title: "Compreensão", text: "Entender necessidades e particularidades dos alunos." },
  { title: "Mediação", text: "Conhecer estratégias relacionadas à interação e inclusão." },
  { title: "Prática", text: "Aproximar conhecimento acadêmico da realidade." },
  { title: "Direcionamento", text: "Compreender melhor o papel do profissional de apoio." },
  { title: "Preparação", text: "Construir uma base mais sólida para atuação profissional." },
];

const PUBLICO = [
  "Profissional de apoio",
  "Cuidador escolar",
  "Auxiliar de classe",
  "Educador",
  "Estudante de licenciatura",
  "Profissional interessado em Educação Especial",
];

const CREDENCIAIS = [
  "Mestre e Doutoranda",
  "Professora da Rede Municipal",
  "Coordenação Municipal de Educação Especial",
  "Experiência no Ensino Superior",
  "Pesquisadora e palestrante",
  "Autora e organizadora de obras na área",
];

// Real prints sent by students (phone numbers cropped out).
const PRINTS = [
  {
    src: "/caminhos/depoimentos/maycon.webp",
    alt: "Print de WhatsApp: Maycon Eliseu Couto conta que o curso foi uma experiência muito enriquecedora e que hoje se sente preparado para ajudar crianças a se desenvolverem.",
    width: 578,
    height: 500,
  },
  {
    src: "/caminhos/depoimentos/monique.webp",
    alt: 'Print de comentário no Instagram de @monique3173: "Estou fazendo o curso e falo, aproveitem porque é muito bom, nada cansativo, super dinâmico."',
    width: 590,
    height: 310,
  },
  {
    src: "/caminhos/depoimentos/caroline.webp",
    alt: 'Print de comentário no Instagram de @caroline.stefani.58910: "Esse atende o novo decreto que exige curso mínimo de 180 horas, compre, o curso é maravilhoso."',
    width: 590,
    height: 273,
  },
  {
    src: "/caminhos/depoimentos/curso-otimo.webp",
    alt: 'Print de WhatsApp: aluna escreve "Curso ótimo e completo, amei".',
    width: 840,
    height: 114,
  },
];

const ESTUDO = [
  { title: "Aulas gravadas", text: "Assista de acordo com sua disponibilidade." },
  { title: "Aplicativo", text: "Leve sua formação com você." },
  { title: "Encontros ao vivo", text: "Encontros quinzenais para aprofundamento." },
  { title: "180 horas", text: "Uma formação completa e estruturada." },
  { title: "Certificado", text: "Certificação conforme os requisitos da formação." },
];

const MODULOS = [
  {
    title: "Fundamentos e Legislação",
    text: "História da Educação Especial e Inclusiva, marco legal e legislações apresentadas na formação.",
  },
  {
    title: "Desenvolvimento Humano e Deficiências",
    text: "Desenvolvimento humano, deficiência intelectual, transtornos de aprendizagem, TEA, níveis de suporte e comportamento.",
  },
  { title: "Comunicação e Mediação", text: "Libras, Braille, CAA, mediação de conflitos, socialização e atividades." },
  {
    title: "Adaptação Curricular e Prática de Relatório",
    text: "Adaptação de materiais, estratégias, vivências, observação e relatório.",
  },
  {
    title: "Técnicas de Apoio e Vida Diária",
    text: "Higiene, alimentação, locomoção e demais aspectos apresentados no programa.",
  },
];

const INCLUI = [
  "Formação completa de 180 horas",
  "5 módulos",
  "Aulas gravadas",
  "Acesso pelo aplicativo",
  "Encontros ao vivo quinzenais",
  "Orientação relacionada ao portfólio",
  "Certificado de conclusão",
];

const FAQ = [
  {
    q: "Nunca trabalhei na área. Posso participar?",
    a: "Sim. A formação começa pelos fundamentos da Educação Especial e foi pensada também para quem quer entrar na área e chegar à escola mais preparado.",
  },
  {
    q: "Consigo conciliar com meu trabalho?",
    a: "Sim. As aulas são gravadas e podem ser assistidas quando você puder, pelo computador ou pelo aplicativo. Só os encontros ao vivo, quinzenais, têm data marcada.",
  },
  {
    q: "Já trabalho em escola. Essa formação também serve para mim?",
    a: "Sim. Profissionais de apoio, cuidadores, auxiliares e educadores encontram aqui uma base estruturada para aproximar o que já sabem das situações do dia a dia.",
  },
  {
    q: "Já tenho formação na área. Ainda faz sentido?",
    a: "A proposta da formação é aproximar a teoria das situações reais do cotidiano escolar, com foco em mediação, adaptação e apoio. Para quem já tem a base teórica, esse é justamente o ponto de aprofundamento.",
  },
  { q: "Como funcionam os encontros ao vivo?", a: "São encontros quinzenais para aprofundamento dos temas da formação." },
  {
    q: "Vou receber certificado?",
    a: "Sim. Ao concluir a formação conforme os requisitos definidos, você recebe o certificado de conclusão.",
  },
  { q: "A formação aborda TEA?", a: "Sim. O Módulo 02, Desenvolvimento Humano e Deficiências, aborda TEA e níveis de suporte." },
  { q: "Quais são as formas de pagamento?", a: "R$197 à vista ou em até 12x de R$20,37, no cartão, Pix ou boleto." },
  { q: "Como funciona a garantia?", a: "Você tem 30 dias de garantia, nas condições definidas para a oferta." },
];

const novaAba = <span className="sr-only"> (abre em uma nova aba)</span>;

const pad = (i: number) => String(i + 1).padStart(2, "0");

export default function CaminhosDaInclusao() {
  return (
    <>
      <JsonLd data={{ "@type": "Course", name: "Caminhos da Inclusão: formação para mediadores", description: metadata.description, url: SITE_URL + "/caminhos-da-inclusao", provider: org, inLanguage: "pt-BR", timeRequired: "PT180H", educationalCredentialAwarded: "Certificado de conclusão", hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT180H", instructor: { "@type": "Person", name: "Ana Paula Jorge" } }, offers: { "@type": "Offer", price: "197", priceCurrency: "BRL", category: "Paid", url: CAMINHOS_OFERTA } }} />
      {/* 01. Hero */}
      <PageHero
        crumbs={[{ label: "Soluções", href: "/solucoes-educacionais" }, { label: "Caminhos da Inclusão" }]}
        eyebrow="CAMINHOS DA INCLUSÃO · FORMAÇÃO PARA MEDIADORES"
        title="Saiba como agir na prática diante dos desafios reais da Educação Especial."
        lead="Prepare-se para atuar na inclusão escolar com mais segurança, conhecimento e direcionamento no Caminhos da Inclusão, uma formação para mediadores de 180 horas criada por quem vive a Educação Especial na prática."
        img="/caminhos/ana-paula-blazer.jpg"
        imgAlt="Ana Paula Jorge sorrindo, de blazer magenta, com os braços apoiados em uma mesa de madeira"
        after={<p className="tear-note">Inscrição segura · 30 dias de garantia · Pagamento em ambiente seguro</p>}
      >
        <a href={CAMINHOS_OFERTA} target="_blank" rel="noopener" className="btn btn-orange btn-wrap">
          Quero me preparar para atuar na Educação Especial
          {novaAba}
        </a>
        <a href="#conteudo-formacao" className="btn btn-outline btn-wrap">
          Ver conteúdo
        </a>
        <a href={CAMINHOS_URL} target="_blank" rel="noopener" className="btn btn-outline btn-wrap">
          Conheça o site do Caminhos
          {novaAba}
        </a>
      </PageHero>

      <div className="container facts-wrap caminhos-facts">
        <Facts items={facts} />
      </div>

      {/* top padding only: the next section already brings its own top padding */}
      <section className="container narrow-col" style={{ paddingTop: "var(--section)" }} aria-label="Frase do Caminhos da Inclusão">
        <p className="ponte-text" data-reveal>
          Ninguém fora da trama.
        </p>
      </section>

      {/* 02. Dor */}
      <section className="section container" aria-labelledby="dor">
        <div className="section-head narrow" data-reveal>
          <h2 id="dor">Conhecer a teoria é diferente de saber o que fazer quando a situação acontece diante de você.</h2>
          <p className="lead">Se você quer trabalhar com inclusão, talvez já tenha sentido isso.</p>
        </div>
        <ol className="tear-rows numbered narrow" data-reveal>
          {DOR.map((d, i) => (
            <li key={d.q}>
              <span className="tear-num" aria-hidden>
                {pad(i)}
              </span>
              <span>
                {d.q}
                <span className="caminhos-row-text">{d.voz}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="tear-statement" data-reveal>
          <p>Você não precisa aprender tudo isso sozinho,</p>
          <p className="tear-statement-strong">depois que os desafios aparecerem.</p>
        </div>
      </section>

      {/* 03. Big idea */}
      <section className="band-soft" aria-labelledby="diferenca">
        <div className="section container">
          <SectionHead id="diferenca" title="Existe uma diferença entre…" />
          <div className="tear-paths">
            <div className="tear-path stack-tight" data-reveal>
              <h3>Saber sobre inclusão.</h3>
              <p className="body">A teoria oferece a base.</p>
            </div>
            <p className="tear-or" aria-hidden>
              <X size={16} strokeWidth={3} />
            </p>
            <div className="tear-path stack-tight" data-reveal>
              <h3>Saber como agir na inclusão.</h3>
              <p className="body">A prática transforma conhecimento em decisões, mediação e suporte no cotidiano escolar.</p>
            </div>
          </div>
          <div className="tear-statement" data-reveal>
            <p className="tear-statement-strong small">
              É nessa ponte entre conhecimento e atuação que nasce o Caminhos da Inclusão.
            </p>
          </div>
        </div>
      </section>

      {/* 04. Transformação */}
      <section className="section container" aria-labelledby="transformacao">
        <SectionHead
          id="transformacao"
          title="Da insegurança para uma atuação mais preparada."
          text="Não se trata apenas de concluir mais um curso. Trata-se de construir uma base para estar mais preparado quando alguém depender da sua atuação."
        />
        <div className="tear-paths">
          <div className="tear-path" data-reveal>
            <h3 className="tear-path-label">ANTES</h3>
            <ul>
              {ANTES.map((t) => (
                <li key={t}>
                  <span className="tear-x" aria-hidden>
                    <X size={14} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <p className="tear-or caminhos-seta" aria-hidden>
            <ArrowRight size={16} />
          </p>
          <div className="tear-path" data-reveal>
            <h3 className="tear-path-label is-com">DEPOIS</h3>
            <CheckList items={DEPOIS} />
          </div>
        </div>
      </section>

      {/* 05. Solução e método */}
      <section className="band-soft" aria-labelledby="solucao">
        <div className="section container">
          <div className="section-head narrow" data-reveal>
            <p className="eyebrow">FORMAÇÃO PARA MEDIADORES</p>
            <h2 id="solucao">Caminhos da Inclusão</h2>
            <p className="body">
              Uma jornada de 180 horas criada para profissionais que desejam compreender os fundamentos da Educação
              Especial e aproximar esse conhecimento das situações encontradas no cotidiano escolar.
            </p>
          </div>
          <StepsThread steps={METODO} />
        </div>
      </section>

      {/* 06. Pilares */}
      <section className="section container" aria-labelledby="pilares">
        <SectionHead id="pilares" title="Os 5 pilares da sua preparação." text="Uma jornada completa, do fundamento à atuação." />
        <ol className="tear-beneficios">
          {PILARES.map((p, i) => (
            <li key={p.title} data-reveal style={stagger(Math.min(i, 5))}>
              <span className="tear-num" aria-hidden>
                {pad(i)}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="tear-after-steps" data-reveal>
          <a href="#conteudo-formacao" className="btn btn-outline btn-wrap">
            Ver conteúdo completo da formação
          </a>
        </div>
      </section>

      {/* 07. Benefícios */}
      <section className="band-soft caminhos-cards" aria-labelledby="beneficios">
        <div className="section container">
          <SectionHead id="beneficios" title="Mais do que conteúdo: o que essa formação busca desenvolver em você." />
          <ol className="tear-beneficios">
            {BENEFICIOS.map((b, i) => (
              <li key={b.title} data-reveal style={stagger(Math.min(i, 5))}>
                <span className="tear-num" aria-hidden>
                  {pad(i)}
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 08. Para quem é */}
      <section className="section container" aria-labelledby="para-quem">
        <div className="split align-top">
          <h2 id="para-quem" data-reveal>
            Se você faz parte da Educação ou quer entrar nessa área, essa formação pode ser para você.
          </h2>
          <CheckList items={PUBLICO} />
        </div>
        <div className="tear-statement" data-reveal>
          <p className="tear-statement-strong small">
            Principalmente para quem acredita que inclusão exige mais do que boa intenção: exige preparação.
          </p>
        </div>
      </section>

      {/* 09. Ana Paula */}
      <section className="band-soft" aria-labelledby="autora">
        <div className="section container">
          <div className="split align-top">
            <div className="caminhos-autora" data-reveal>
              <Image
                src="/caminhos/ana-autora.webp"
                alt="Ana Paula Jorge, professora e coordenadora em Educação Especial"
                width={880}
                height={1208}
                sizes="(max-width: 960px) 100vw, 520px"
              />
            </div>
            <div className="stack" data-reveal>
              <h2 id="autora">Ana Paula Jorge</h2>
              <p className="lead">
                Quem vai guiar você nessa jornada une experiência acadêmica e vivência prática na Educação Especial.
              </p>
              <p className="body">
                Mestre e Doutoranda, professora da Rede Municipal e atuante na Coordenação Municipal de Educação
                Especial. Pesquisadora, palestrante e autora de obras na área, une a pesquisa acadêmica à vivência
                diária da inclusão nas escolas.
              </p>
              <CheckList items={CREDENCIAIS} />
            </div>
          </div>
          <figure className="tear-statement caminhos-quote" data-reveal>
            <blockquote>
              <p className="tear-statement-strong small">
                Não queremos entregar apenas teoria. Queremos ajudar você a estar mais preparado para a realidade da
                inclusão.
              </p>
            </blockquote>
            <figcaption className="tear-note">Caminhos da Inclusão</figcaption>
          </figure>
        </div>
      </section>

      {/* 10. Depoimentos */}
      <section className="section container" aria-labelledby="depoimentos">
        <SectionHead
          id="depoimentos"
          title="Conhecimento que começa na formação e chega à prática."
          text="Alunos do Caminhos da Inclusão contam como foi a formação."
        />
        <ul className="caminhos-prints">
          {PRINTS.map((p, i) => (
            <li key={p.src} data-reveal style={stagger(i)}>
              <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 720px) 100vw, 400px" />
            </li>
          ))}
        </ul>
      </section>

      {/* 11. Experiência de estudo */}
      <section className="band-soft" aria-labelledby="estudo">
        <div className="section container">
          <div className="split align-top">
            <h2 id="estudo" data-reveal>
              Estude do seu jeito: uma formação completa que acompanha sua rotina.
            </h2>
            <ul className="tear-rows" data-reveal>
              {ESTUDO.map((e) => (
                <li key={e.title}>
                  <strong className="caminhos-row-title">{e.title}</strong>
                  {e.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 12. Conteúdo programático */}
      <section id="conteudo-formacao" className="section container" aria-labelledby="conteudo-title">
        <SectionHead
          id="conteudo-title"
          title="Uma formação estruturada do fundamento à prática."
          text="Veja tudo o que você vai aprender."
        />
        <ol className="tear-rows numbered narrow" data-reveal>
          {MODULOS.map((m, i) => (
            <li key={m.title}>
              <span className="tear-num" aria-hidden>
                {pad(i)}
              </span>
              <span>
                <span className="sr-only">Módulo {pad(i)}: </span>
                {m.title}
                <span className="caminhos-row-text">{m.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="tear-after-steps" data-reveal>
          <a href={CAMINHOS_URL} target="_blank" rel="noopener" className="btn btn-outline btn-wrap">
              Conheça o site do Caminhos
              {novaAba}
            </a>
        </div>
      </section>

      {/* 13. Oferta e garantia */}
      <section id="inscricao" className="band-soft" aria-labelledby="oferta">
        <div className="section container">
          <div className="split align-top">
            <div className="stack" data-reveal>
              <h2 id="oferta">Sua inscrição no Caminhos da Inclusão inclui:</h2>
              <CheckList items={INCLUI} />
            </div>
            <div className="stack" data-reveal>
              <div className="tear-prazo">
                <p className="tear-prazo-label">Turma limitada · Apenas 60 vagas</p>
                <p className="tear-prazo-text">Hoje por</p>
                <p className="tear-prazo-data">12x de R$20,37</p>
                <p className="tear-prazo-text">ou R$197 à vista</p>
              </div>
              <div>
                <a href={CAMINHOS_OFERTA} target="_blank" rel="noopener" className="btn btn-orange btn-wrap">
                  Quero garantir minha vaga
                  {novaAba}
                </a>{" "}
                <a href={CAMINHOS_URL} target="_blank" rel="noopener" className="btn btn-outline btn-wrap">
                  Conheça o site do Caminhos
                  {novaAba}
                </a>
              </div>
              <p className="tear-note">Compra segura · 30 dias de garantia · Pagamento seguro</p>
              <div className="stack-tight tear-block">
                <h3 className="tear-subhead">Você tem 30 dias para conhecer a formação.</h3>
                <p className="lead">Sua decisão não precisa ser um salto no escuro.</p>
                <p className="body">
                  Faça sua inscrição e conheça o conteúdo. Caso entenda que a formação não atende ao que procura, a
                  garantia seguirá as condições definidas para a oferta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="section container" aria-labelledby="faq">
        <SectionHead id="faq" title="Perguntas frequentes" />
        <div className="narrow">
          <Faq items={FAQ} />
        </div>
      </section>

      {/* 15. Fechamento */}
      <section className="band-navy tear-final" aria-labelledby="fechamento">
        <div className="section container">
          <div className="section-head narrow" data-reveal>
            <h2 id="fechamento" className="on-navy">
              Quando chegar o momento de agir, você quer estar tentando descobrir o que fazer, ou quer estar mais
              preparado?
            </h2>
            <p className="body">
              A inclusão acontece todos os dias dentro das escolas. Cada situação pode exigir compreensão,
              responsabilidade, conhecimento e preparo.
            </p>
            <p className="body">
              <strong>Você não precisa esperar estar diante do desafio para começar a se preparar.</strong>
            </p>
            <p className="tear-subhead on-navy">Comece agora sua jornada no Caminhos da Inclusão.</p>
            <div className="actions">
              <a href={CAMINHOS_OFERTA} target="_blank" rel="noopener" className="btn btn-orange btn-wrap">
                Quero começar minha formação
                {novaAba}
              </a>
              <a href={CAMINHOS_URL} target="_blank" rel="noopener" className="btn btn-outline-light btn-wrap">
                Conheça a formação completa
                {novaAba}
              </a>
            </div>
            <p className="body">30 dias de garantia</p>
          </div>
        </div>
        <div className="pattern-band" aria-hidden />
      </section>

      <Ponte>
        O relatório defende o direito à educação de qualidade ao longo da vida, para todas as pessoas. Uma escola que
        inclui cumpre esse contrato.
      </Ponte>

      <FiosLigados slug="inclusao" />
    </>
  );
}
