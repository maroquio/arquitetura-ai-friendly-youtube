import type { Database } from "bun:sqlite";
import type { AcervoApi } from "@/modulos/acervo/api";
import { Emprestar } from "./fatias/emprestar/emprestar";
import { rotaEmprestar } from "./fatias/emprestar/rota";
import { CatalogoDoAcervo } from "./infra/catalogo-do-acervo";
import { LeitoresSqlite } from "./infra/leitores-sqlite";
import type { Pendencias } from "./portas";

export type Dependencias = {
  db: Database;
  acervo: AcervoApi;
  pendencias: Pendencias;
  hoje: () => Date;
};

// Monta o módulo: o resto do sistema só enxerga as rotas.
export function criarEmprestimos(deps: Dependencias) {
  const leitores = new LeitoresSqlite(deps.db);
  const catalogo = new CatalogoDoAcervo(deps.acervo);
  const emprestar = new Emprestar(leitores, catalogo, deps.pendencias, deps.hoje);
  return {
    rotas: {
      "/emprestimos": { POST: rotaEmprestar(emprestar) },
    },
  };
}
