# Ajustes do cliente (14/12) Implementation Plan

> **For agentic workers:** execução nesta sessão (superpowers:executing-plans). O Kaio pediu para começar direto.

**Goal:** aplicar os pedidos do cliente de 14/12/2026.

**Architecture:** editar as páginas existentes, reaproveitando `app/ui.tsx`. Nada de dependência nova.

**Tech Stack:** Next 16, React 19, CSS em `app/globals.css`, `lucide-react`.

**Spec:** `docs/superpowers/specs/2026-12-14-ajustes-cliente-design.md`

## Global Constraints

- Texto da mentoria e da linha do tempo: literal.
- Sem valores, contatos, e-mails ou números sem fonte.
- Cada tarefa: `npm test` e `npx tsc --noEmit` passam, depois commit. Sem push; `AGENTS.md` fora.
- Mudança de texto e layout não ganha teste novo; a verificação é tipo, build e navegador.

## Review Focus

- Links internos para `/blog` ou `/em-movimento` que sobrem depois da remoção.
- Justificado em coluna estreita (celular) abrindo buracos entre palavras.
- `data-reveal` em blocos novos ficando invisível.
- Rosto cortado no card 16:9 do Caminhos.
- Faixa de brasões com animação reduzida: continua rolável à mão.

### Task 1: Remover Em movimento e Conteúdos

- [ ] Apagar `app/em-movimento/`, `app/blog/`, `app/movimento.ts`, `app/movimento-blocks.tsx`, `public/images/art*.jpg`.
- [ ] `app/content.ts`: tirar o item de `nav`, os dois do rodapé, `Article`, `articles`, `publishedArticles`, `pautas`, `formatDate`.
- [ ] Limpar `app/page.tsx`, `app/sitemap.ts`, `sectionOf` em `app/interactive.tsx`, `paginas` em `app/aprovacao/mudancas.ts`, `app/aprovacao/pendencias.ts` e CSS órfão (`.article*`, `.empty`).
- [ ] Verificar: busca por `em-movimento|/blog|movimento-blocks` em `app` sem resultado. Commit.

### Task 2: Home, Soluções e Projetos

- [ ] `app/page.tsx`: tirar a seção Equipe; centralizar os três `.mv-panel`.
- [ ] `app/solucoes-educacionais/page.tsx`: tirar a seção `.destaques` e imports órfãos.
- [ ] `app/content.ts`: card `inclusao` usa `/caminhos/ana-paula-blazer.jpg`, com `object-position` no rosto.
- [ ] Extrair a faixa para `MunicipiosTicker()` em `app/ui.tsx`; usar na home e em `app/projetos/page.tsx`.
- [ ] Commit.

### Task 3: Quem somos

- [ ] `timeline` com os 10 itens da spec; `title` = ano, `text` = frase. Layout vertical (10 nós não cabem na horizontal de `StepsThread`).
- [ ] Commit.

### Task 4: Mentoria para Gestão Pública

- [ ] Texto literal das páginas 6 a 9 do PDF. Manter topo (só com texto do documento ou o título atual), assessoria (`#assessoria-tecnica`), `Ponte`, formulário, `FiosLigados`.
- [ ] Tirar `facts`, abertura, `objetivos`, `steps`, `conteudos`, `faq`.
- [ ] Verificar: cada frase da página contra `pdftotext` do documento. Commit.

### Task 5: Olimpíada

- [ ] Seções, nesta ordem: o que é (processo formativo), parceria Vertere e Teia, três fases detalhadas, o que muda nas escolas (5 itens), abordagem pedagógica, evento final, valor para a gestão, pilares, rede x empresas. Sem cotas, contatos, "3X", IDEB.
- [ ] Commit.

### Task 6: Vídeo e botões do Caminhos

- [ ] `app/palestras-rodas-de-conversa/page.tsx`: tirar a seção "Palestra em destaque"; apagar `video.tsx` e CSS `.video-*`.
- [ ] Botão "Conheça o site do Caminhos" (`CAMINHOS_URL`, nova aba) na home, no hero e na oferta de `/caminhos-da-inclusao`, e no card de Soluções se couber.
- [ ] Commit.

### Task 7: Texto, pesos e ícones

- [ ] `app/globals.css`: parágrafos justificados com `hyphens: auto`; à esquerda em cards estreitos e abaixo de 420px.
- [ ] Revisar pesos (800 só em h1/números, 700 em títulos, 400/500 no corpo) e ícones (`.icon-dot`, `.icon-square`).
- [ ] `npx next build --webpack`; conferir no navegador em 390px e 1280px. Commit.
