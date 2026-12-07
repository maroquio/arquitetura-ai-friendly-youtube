import type { Database } from "bun:sqlite";
import type { Barramento } from "@/compartilhado/barramento";
import type { AcervoApi } from "@/modulos/acervo/api";
import { Devolver } from "./fatias/devolver/devolver";
import { rotaDevolver } from "./fatias/devolver/rota";
import { Emprestar } from "./fatias/emprestar/emprestar";
import { rotaEmprestar } from "./fatias/emprestar/rota";
import { ListarAtrasados } from "./fatias/listar-atrasados/listar-atrasados";
import { rotaListarAtrasados } from "./fatias/listar-atrasados/rota";
import { CatalogoDoAcervo } from "./infra/catalogo-do-acervo";
import { LeitoresSqlite } from "./infra/leitores-sqlite";
import type { Pendencias } from "./portas";

export type Dependencias = {
  db: Database;
  barramento: Barramento;
  acervo: AcervoApi;
  pendencias: Pendencias;
  hoje: () => Date;
};

// Monta o módulo: o resto do sistema só enxerga as rotas.
export function criarEmprestimos(deps: Dependencias) {
  const leitores = new LeitoresSqlite(deps.db);
  const catalogo = new CatalogoDoAcervo(deps.acervo);
  const emprestar = new Emprestar(leitores, catalogo, deps.pendencias, deps.hoje);
  const devolver = new Devolver(leitores, deps.barramento, deps.hoje);
  const atrasados = new ListarAtrasados(deps.db);
  return {
    rotas: {
      "/emprestimos": { POST: rotaEmprestar(emprestar) },
      "/devolucoes": { POST: rotaDevolver(devolver) },
      "/atrasados": { GET: rotaListarAtrasados(atrasados, deps.hoje) },
    },
  };
}
