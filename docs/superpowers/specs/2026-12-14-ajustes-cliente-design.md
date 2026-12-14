# Ajustes do cliente (14/12/2026): desenho

Aprovado pelo Kaio em 14/12/2026. Branch `feat/reformulacao-conteudo` (PR #54).

## Intenção

Aplicar os pedidos do cliente: menos poluição visual, texto fiel aos documentos, leitura melhor e sem páginas vazias. A linha do tempo passa a contar a história real da Teia.

## Objetivos

- **Mentoria para Gestão Pública:** o programa usa, palavra por palavra, as páginas 6 a 9 de `2025 - Nova Proposta Mentoria.pdf` (programa, como funciona, por que escolher, público-alvo, objetivo geral). Saem os trechos reescritos (ficha de fatos, abertura, objetivos, passos, conteúdos, FAQ). Ficam o topo, a assessoria técnica (aprovada em 24/11), a ponte com o Novo Contrato Social, o formulário e os links para outras soluções.
- **Soluções:** saem os três destaques (Transformação Escolar, Caminhos, Tear). O card do Caminhos mostra o rosto da Ana Paula.
- **Home:** Missão, Visão e O que fazemos centralizados. A equipe sai da home e fica só em `/nossa-equipe`.
- **Em movimento e Conteúdos:** páginas, itens de menu e rodapé, bloco da home, sitemap e dados removidos.
- **Quem somos:** a linha do tempo abaixo substitui a atual.
- **Olimpíada:** texto ampliado a partir dos três documentos (PPTX para prefeituras, PDF para empresas, Apresentação Pocket ODS).
- **Visual:** parágrafos justificados com hifenização; pesos de fonte e ícones revisados; faixa de brasões rolando também em Projetos; mais botões para `https://caminhoinclusao.teiadesaberes.com.br/`.
- **Vídeo:** a seção "Palestra em destaque" sai até existir a versão sem o JG de Araújo.

## Linha do tempo (texto final)

- **2019:** Formação, capitaneado por Pacelli, do Coletivo Teia de Saberes, com um grupo de professores da Escola Estadual Fazenda Paraíso.
- **2020:** Encontro do Coletivo com a experiência das escolas privadas na figura Cezar Trindade.
- **2021:** Criação da Teia de Saberes conjugando a experiência da gestão pública com a gestão privada.
- **2022:** A Teia de Saberes se torna referência no estudo e propagação do Novo Contrato Social proposto pela UNESCO.
- **2023:** Implantação de uma escola de educação infantil transformada no município de Paty do Alferes no Estado do Rio de Janeiro.
- **2024:** Início das parcerias com empresas que tenham afinidade com a missão da Teia de Saberes – Promoção da Sharebaby e da AYA Educ. Antirracista.
- **2025:** Início da construção de soluções conjuntas entre a Teia de Saberes e parceiros da área de Educação Inclusiva e Computacional – Surge o TEAR e a TEIA Educação Inclusiva.
- **2026:** Teia de Saberes busca parceiros para construir Soluções para as demandas da Transformação Escolar – Surge o Colaboraí.
- **2026:** Entendendo a necessidade de ferramentas para que as SMEs cumpram as exigências do novo ECA, a Teia de Saberes se associa a GeoCompliance.
- **2027:** A TEIA DE SABERES entende que se tornou uma Central de Soluções e que, portanto, estará sempre aberta a inovações que atendam à Educação.

## Fora do escopo e proibido

- Posts de Instagram: depois do site.
- Publicar valores (mentoria e Olimpíada), contatos ou e-mails dos documentos.
- Publicar "3X mais engajamento", melhora no IDEB ou outro número sem fonte.
- Publicar da mentoria a carta, o "Sobre nós", a lista de consultores e o investimento.
- Criar variações novas no modo de aprovação.

## Restrições

- Next 16: ler o guia em `node_modules/next/dist/docs/` antes de usar API nova.
- `npm test`, `npx tsc --noEmit` e `npx next build --webpack` precisam passar.
- Conferir celular e desktop no navegador.
- Commit por página; não commitar `AGENTS.md`; sem push sem pedido.

## Abordagens

Para o conteúdo e o layout há um só caminho sensato: editar as páginas existentes e reaproveitar os componentes de `app/ui.tsx`.

Para o vídeo havia duas:

1. **Editar o arquivo** (escolhida): cortar o quadro do JG, subir no YouTube da Teia e trocar o ID. Resolve de vez, mas precisa do arquivo, e a voz continua no áudio.
2. **Cobrir o quadro por CSS:** não precisa de arquivo, mas falha em tela cheia, na miniatura e se o layout mudar. Descartada.

## Pendências de terceiros

- Pacelli: na página 8 do documento, "Duração" termina com o texto do item da SME. Fica igual até nova versão.
- Pacelli: a Apresentação Pocket ODS tem aviso de confidencialidade. Só a descrição pedagógica é usada.
- Vídeo: arquivo original e autorização do canal Minas Mais TV.

## Critério do construtor

Ícones (biblioteca `lucide-react` já instalada), pesos de fonte (Manrope e Inter já carregadas), disposição das seções novas e quais elementos estreitos ficam alinhados à esquerda.
