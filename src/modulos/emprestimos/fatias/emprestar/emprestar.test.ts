import { beforeEach, expect, test } from "bun:test";
import { Leitor } from "../../dominio/leitor";
import { LeitoresEmMemoria } from "../../infra/leitores-em-memoria";
import { Emprestar } from "./emprestar";

let multados: string[];
let emprestar: Emprestar;

beforeEach(async () => {
  const leitores = new LeitoresEmMemoria();
  await leitores.salvar(new Leitor("ana"));
  await leitores.salvar(new Leitor("bruno"));
  multados = [];
  const catalogo = { existe: async (id: string) => id.startsWith("X") };
  const pendencias = { temMulta: async (id: string) => multados.includes(id) };
  emprestar = new Emprestar(leitores, catalogo, pendencias);
});

test("empresta um exemplar do acervo", async () => {
  const resultado = await emprestar.executar({ leitorId: "ana", exemplarId: "X1" });
  expect(resultado.id).toBeString();
});

test("recusa um exemplar que está com outro leitor", async () => {
  await emprestar.executar({ leitorId: "ana", exemplarId: "X1" });
  const pedido = emprestar.executar({ leitorId: "bruno", exemplarId: "X1" });
  await expect(pedido).rejects.toThrow("já emprestado");
});

test("recusa leitor com multa pendente", async () => {
  multados.push("ana");
  const pedido = emprestar.executar({ leitorId: "ana", exemplarId: "X1" });
  await expect(pedido).rejects.toThrow("multa pendente");
});
