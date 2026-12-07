import { expect, test } from "bun:test";
import { Barramento } from "@/compartilhado/barramento";
import type { DevolucaoAtrasada } from "../../contratos";
import { Leitor } from "../../dominio/leitor";
import { LeitoresEmMemoria } from "../../infra/leitores-em-memoria";
import { Devolver } from "./devolver";

test("a devolução atrasada é publicada no barramento", async () => {
  const leitores = new LeitoresEmMemoria();
  const ana = new Leitor("ana");
  ana.emprestar("X1", new Date("2026-03-02"));
  await leitores.salvar(ana);
  const barramento = new Barramento();
  const recebidos: DevolucaoAtrasada[] = [];
  barramento.assinar<DevolucaoAtrasada>("DevolucaoAtrasada", async (evento) => {
    recebidos.push(evento);
  });
  const hoje = () => new Date("2026-03-20");
  const devolver = new Devolver(leitores, barramento, hoje);
  await devolver.executar({ leitorId: "ana", exemplarId: "X1" });
  expect(recebidos[0].diasDeAtraso).toBe(4);
});
