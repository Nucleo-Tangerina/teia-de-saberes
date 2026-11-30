// Run: node --test app/aprovacao/comentarios.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { corpoAprovacao, corpoMensagem, corpoOrdem, corpoPendencia, corpoSecao, lerAprovacoes, lerConversa, lerOrdem, lerPendencias, lerSecoes, LIMITE_MENSAGEM } from "./comentarios.ts";

const c = (body: string, created_at = "2026-11-20T12:00:00Z") => ({ body, created_at });

test("a última aprovação de cada mudança vale", () => {
  const cs = [
    c(corpoAprovacao("topo", "Topo", "a", "Atual", new Date()), "1"),
    c(corpoAprovacao("munis", "Municípios", "b", "Faixa", new Date()), "2"),
    c(corpoAprovacao("topo", "Topo", "b", "Antigo", new Date()), "3"),
  ];
  assert.deepEqual(lerAprovacoes(cs), { topo: { variacao: "b", data: "3" }, munis: { variacao: "b", data: "2" } });
});

test("mensagem do cliente volta igual, sem quebrar a cerca", () => {
  const texto = "Prefiro o azul.\n````\n@alguem **negrito**";
  const [fala] = lerConversa([c(corpoMensagem("Início", texto))]);
  assert.equal(fala.autor, "cliente");
  assert.equal(fala.texto, "Prefiro o azul.\n```\n@alguem **negrito**");
});

test("mensagem longa é cortada no limite", () => {
  const [fala] = lerConversa([c(corpoMensagem("Início", "x".repeat(LIMITE_MENSAGEM + 50)))]);
  assert.equal(fala.texto.length, LIMITE_MENSAGEM);
});

test("conversa ignora comentários de planejamento e aprovações", () => {
  const cs = [
    c("Plano da issue, antes do cliente"),
    c(corpoMensagem("Início", "Oi")),
    c(corpoAprovacao("topo", "Topo", "a", "Atual", new Date())),
    c("Resposta do Kaio"),
  ];
  assert.deepEqual(
    lerConversa(cs).map((f) => [f.autor, f.texto]),
    [
      ["cliente", "Oi"],
      ["equipe", "Resposta do Kaio"],
    ],
  );
});

test("a última marca de cada seção vale, com o texto do pedido", () => {
  const cs = [
    c(corpoSecao("abertura", "Abertura", "mudar", "Trocar a foto", new Date()), "1"),
    c(corpoSecao("equipe", "Equipe", "aprovada", undefined, new Date()), "2"),
    c(corpoSecao("abertura", "Abertura", "aprovada", "", new Date()), "3"),
    c(corpoSecao("equipe", "Equipe", "mudar", "Mais fotos", new Date()), "4"),
  ];
  assert.deepEqual(lerSecoes(cs), {
    abertura: { status: "aprovada", texto: "", data: "3" },
    equipe: { status: "mudar", texto: "Mais fotos", data: "4" },
  });
});

test("pedido de mudança com crases e @menção fica dentro da cerca", () => {
  const texto = "Troque isto:\n````\n@alguem **negrito** [link](http://x)";
  const corpo = corpoSecao("abertura", "Abertura @fulano `x`", "mudar", texto, new Date());
  const antes = corpo.slice(0, corpo.indexOf("````text"));
  assert.ok(!antes.includes("@") && !antes.includes("`x`"), "nome sem menção nem código fora da cerca");
  assert.equal(lerSecoes([c(corpo)]).abertura.texto, "Troque isto:\n```\n@alguem **negrito** [link](http://x)");
  assert.equal(lerSecoes([c(corpoSecao("a", "A", "mudar", "y".repeat(LIMITE_MENSAGEM + 9), new Date()))]).a.texto.length, LIMITE_MENSAGEM);
});

test("seção com id inválido é ignorada", () => {
  const cs = [c("<!-- teia:secao Bad_ID=aprovada -->\nx"), c("<!-- teia:secao ok=talvez -->\nx")];
  assert.deepEqual(lerSecoes(cs), {});
});

test("a última ordem vale; sem ordem é null", () => {
  assert.equal(lerOrdem([c("nada")]), null);
  const cs = [c(corpoOrdem(["a", "b"], ["A", "B"], new Date())), c(corpoOrdem(["b", "a", "c"], ["B", "A", "C"], new Date()))];
  assert.deepEqual(lerOrdem(cs), ["b", "a", "c"]);
  assert.match(cs[1].body, /^<!-- teia:ordem b,a,c -->\n[\s\S]*\n1\. B\n2\. A\n3\. C$/);
});

test("marcas de seção e ordem não entram na conversa", () => {
  const cs = [
    c(corpoMensagem("Início", "Oi")),
    c(corpoSecao("abertura", "Abertura", "mudar", "Trocar", new Date())),
    c(corpoOrdem(["a"], ["A"], new Date())),
    c("Resposta"),
  ];
  assert.deepEqual(
    lerConversa(cs).map((f) => f.texto),
    ["Oi", "Resposta"],
  );
});

test("a última resposta de cada pendência vale", () => {
  const cs = [
    c(corpoPendencia("email", "E-mail único do site", "a@x.com", new Date()), "1"),
    c(corpoPendencia("grafia", "Grafia do nome", "Teia de Saberes", new Date()), "2"),
    c(corpoPendencia("email", "E-mail único do site", "b@x.com", new Date()), "3"),
    c("<!-- teia:pendencia Bad_ID -->\nx"),
  ];
  assert.deepEqual(lerPendencias(cs), {
    email: { texto: "b@x.com", data: "3" },
    grafia: { texto: "Teia de Saberes", data: "2" },
  });
});

test("resposta de pendência com crases e @menção fica dentro da cerca e fora da conversa", () => {
  const texto = "Link:\n````\n@alguem **negrito** [x](http://x)";
  const corpo = corpoPendencia("marcio", "Texto do Márcio", texto, new Date());
  assert.match(corpo, /^<!-- teia:pendencia marcio -->\n\*\*Pendência respondida pelo cliente:\*\* Texto do Márcio, em \d{2}\/\d{2}\/\d{4}\.\n\n````text\n/);
  assert.ok(!corpo.slice(0, corpo.indexOf("````text")).includes("@"));
  assert.equal(lerPendencias([c(corpo)]).marcio.texto, "Link:\n```\n@alguem **negrito** [x](http://x)");
  assert.deepEqual(lerConversa([c(corpoMensagem("Início", "Oi")), c(corpo)]).map((f) => f.texto), ["Oi"]);
});
