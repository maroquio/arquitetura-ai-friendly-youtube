import type { Database } from "bun:sqlite";
import { Emprestimo } from "../dominio/emprestimo";
import { Leitor } from "../dominio/leitor";
import { Prazo } from "../dominio/prazo";
import type { RepositorioDeLeitores } from "../dominio/repositorio-de-leitores";

type Linha = {
  id: string;
  exemplar_id: string;
  inicio: string;
  devolvido_em: string | null;
};

// Adaptador de saída: a mesma porta, agora com SQLite.
export class LeitoresSqlite implements RepositorioDeLeitores {
  constructor(private readonly db: Database) {
    db.run("CREATE TABLE IF NOT EXISTS leitores (id TEXT PRIMARY KEY)");
    db.run(`CREATE TABLE IF NOT EXISTS emprestimos (
      id TEXT PRIMARY KEY, leitor_id TEXT, exemplar_id TEXT,
      inicio TEXT, fim TEXT, devolvido_em TEXT)`);
  }

  async buscar(id: string) {
    const existe = this.db.query("SELECT 1 FROM leitores WHERE id = ?").get(id);
    if (!existe) return null;
    const linhas = this.db
      .query("SELECT * FROM emprestimos WHERE leitor_id = ?")
      .all(id) as Linha[];
    return new Leitor(id, linhas.map(paraEmprestimo));
  }

  async comExemplar(exemplarId: string) {
    const linha = this.db
      .query(`SELECT leitor_id FROM emprestimos
        WHERE exemplar_id = ? AND devolvido_em IS NULL`)
      .get(exemplarId) as { leitor_id: string } | null;
    return linha ? this.buscar(linha.leitor_id) : null;
  }

  async salvar(leitor: Leitor) {
    this.db.run("INSERT OR IGNORE INTO leitores VALUES (?)", [leitor.id]);
    for (const e of leitor.historico) {
      this.db.run("INSERT OR REPLACE INTO emprestimos VALUES (?, ?, ?, ?, ?, ?)", [
        e.id,
        leitor.id,
        e.exemplarId,
        e.prazo.inicio.toISOString(),
        e.prazo.fim.toISOString(),
        e.devolvidoEm?.toISOString() ?? null,
      ]);
    }
  }
}

function paraEmprestimo(linha: Linha): Emprestimo {
  const prazo = Prazo.aPartirDe(new Date(linha.inicio));
  const devolucao = linha.devolvido_em ? new Date(linha.devolvido_em) : null;
  return new Emprestimo(linha.id, linha.exemplar_id, prazo, devolucao);
}
