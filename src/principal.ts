import { Database } from "bun:sqlite";
import { Leitor } from "@/modulos/emprestimos/dominio/leitor";
import { Emprestar } from "@/modulos/emprestimos/fatias/emprestar/emprestar";
import { rotaEmprestar } from "@/modulos/emprestimos/fatias/emprestar/rota";
import { LeitoresSqlite } from "@/modulos/emprestimos/infra/leitores-sqlite";

// Raiz de composição: o único lugar que conhece todas as peças.
const leitores = new LeitoresSqlite(new Database("biblioteca.sqlite"));
await leitores.salvar(new Leitor("ana"));
const catalogo = { existe: async (id: string) => id.startsWith("X") };
const pendencias = { temMulta: async () => false };
const emprestar = new Emprestar(leitores, catalogo, pendencias);

const servidor = Bun.serve({
  port: 4000,
  routes: {
    "/emprestimos": { POST: rotaEmprestar(emprestar) },
  },
});
console.log(`Biblioteca no ar em ${servidor.url}`);
