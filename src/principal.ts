import { Database } from "bun:sqlite";
import { Barramento } from "@/compartilhado/barramento";
import { criarAcervo } from "@/modulos/acervo/modulo";
import { criarEmprestimos } from "@/modulos/emprestimos/modulo";
import { criarMultas } from "@/modulos/multas/modulo";

// Raiz de composição: liga os módulos; só ela conhece todos.
const db = new Database("biblioteca.sqlite");
const barramento = new Barramento();
const hoje = () => new Date(process.env.HOJE ?? Date.now());
const acervo = criarAcervo();
const multas = criarMultas(barramento);
const emprestimos = criarEmprestimos({
  db,
  barramento,
  acervo,
  pendencias: { temMulta: (id) => multas.api.temPendencia(id) },
  hoje,
});
db.run("INSERT OR IGNORE INTO leitores VALUES ('ana'), ('bruno')");

const servidor = Bun.serve({
  port: 4000,
  routes: { ...emprestimos.rotas, ...multas.rotas },
});
console.log(`Biblioteca no ar em ${servidor.url}`);
