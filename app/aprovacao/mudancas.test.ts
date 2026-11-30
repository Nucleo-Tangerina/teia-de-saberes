// Run: node --test app/aprovacao/mudancas.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { escreverEscolhas, lerEscolhas, reconciliar, slug, type Mudanca } from "./mudancas.ts";

const lista: Mudanca[] = [
  { id: "topo", pagina: "/", titulo: "", explicacao: "", padrao: "a", variacoes: [{ id: "a", nome: "", descricao: "" }, { id: "b", nome: "", descricao: "" }] },
  { id: "munis", pagina: "/", titulo: "", explicacao: "", padrao: "a", variacoes: [{ id: "a", nome: "", descricao: "" }] },
];

test("lê escolhas válidas e ignora o resto", () => {
  assert.deepEqual(lerEscolhas("topo:b,munis:a", lista), { topo: "b", munis: "a" });
  assert.deepEqual(lerEscolhas("topo:z,outro:a,lixo", lista), {});
  assert.deepEqual(lerEscolhas(null, lista), {});
});

test("escreve e lê de volta", () => {
  const e = { topo: "b", munis: "a" };
  assert.deepEqual(lerEscolhas(escreverEscolhas(e), lista), e);
});

test("slug tira acentos e pontuação", () => {
  assert.equal(slug("  Por que esta Pós-graduação?  "), "por-que-esta-pos-graduacao");
  assert.equal(slug("—"), "");
  assert.match(slug("a".repeat(80)), /^a{60}$/);
});

test("reconciliar mantém a ordem de referência e encaixa seções novas", () => {
  assert.deepEqual(reconciliar([], ["a", "b", "c"]), ["a", "b", "c"]);
  assert.deepEqual(reconciliar(["c", "a", "b"], ["a", "b", "c"]), ["c", "a", "b"]);
  // "x" saiu da página; "n" é nova e entra logo depois de "a", seu vizinho no DOM
  assert.deepEqual(reconciliar(["c", "x", "a", "b"], ["a", "n", "b", "c"]), ["c", "a", "n", "b"]);
  assert.deepEqual(reconciliar(["b", "a"], ["n", "a", "b"]), ["n", "b", "a"]);
  assert.deepEqual(reconciliar(["a", "a"], ["a"]), ["a"]);
});
