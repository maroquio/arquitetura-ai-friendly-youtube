import type { Database } from "bun:sqlite";

// Fatia de consulta: lê direto do banco, sem passar pelo domínio.
export class ListarAtrasados {
  constructor(private readonly db: Database) {}

  async executar(hoje: Date) {
    return this.db
      .query(`SELECT leitor_id AS leitor, exemplar_id AS exemplar, fim
        FROM emprestimos
        WHERE devolvido_em IS NULL AND fim < ?
        ORDER BY fim`)
      .all(hoje.toISOString());
  }
}
