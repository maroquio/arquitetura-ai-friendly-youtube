import { expect, test } from "bun:test";
import { Leitor } from "../dominio/leitor";
import { LeitoresEmMemoria } from "./leitores-em-memoria";

test("encontra o leitor que está com um exemplar", async () => {
  const repositorio = new LeitoresEmMemoria();
  const ana = new Leitor("ana");
  ana.emprestar("X1", new Date("2026-03-02"));
  await repositorio.salvar(ana);
  expect(await repositorio.buscar("ana")).toBe(ana);
  expect(await repositorio.comExemplar("X1")).toBe(ana);
  expect(await repositorio.comExemplar("X9")).toBeNull();
});
