import { Database } from "bun:sqlite";
import { criarAcervo } from "@/modulos/acervo/modulo";
import { criarEmprestimos } from "@/modulos/emprestimos/modulo";

// Raiz de composição: liga os módulos; só ela conhece todos.
const db = new Database("biblioteca.sqlite");
const hoje = () => new Date(process.env.HOJE ?? Date.now());
const acervo = criarAcervo();
const emprestimos = criarEmprestimos({
  db,
  acervo,
  pendencias: { temMulta: async () => false },
  hoje,
});
db.run("INSERT OR IGNORE INTO leitores VALUES ('ana'), ('bruno')");

const servidor = Bun.serve({
  port: 4000,
  routes: { ...emprestimos.rotas },
});
console.log(`Biblioteca no ar em ${servidor.url}`);
