import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { Leitor } from "../dominio/leitor";
import { LeitoresSqlite } from "./leitores-sqlite";

test("salva e recupera o leitor com seus empréstimos", async () => {
  const repositorio = new LeitoresSqlite(new Database(":memory:"));
  const ana = new Leitor("ana");
  ana.emprestar("X1", new Date("2026-03-02"));
  await repositorio.salvar(ana);
  const lida = await repositorio.buscar("ana");
  expect(lida?.ativos[0].exemplarId).toBe("X1");
  expect(await repositorio.comExemplar("X1")).not.toBeNull();
});
