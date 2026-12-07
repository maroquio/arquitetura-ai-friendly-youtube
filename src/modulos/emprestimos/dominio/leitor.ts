import { Emprestimo } from "./emprestimo";
import type { EventoDeEmprestimo } from "./eventos";
import { Prazo } from "./prazo";

// Raiz do agregado: toda mudança nos empréstimos passa por ela.
export class Leitor {
  static readonly LIMITE = 3;
  private readonly emprestimos: Emprestimo[];
  private eventos: EventoDeEmprestimo[] = [];

  constructor(readonly id: string, emprestimos: Emprestimo[] = []) {
    this.emprestimos = [...emprestimos];
  }

  get historico(): readonly Emprestimo[] {
    return this.emprestimos;
  }

  get ativos(): Emprestimo[] {
    return this.emprestimos.filter((e) => e.ativo);
  }

  emprestar(exemplarId: string, hoje: Date): Emprestimo {
    if (this.ativos.length >= Leitor.LIMITE) {
      throw new Error("Limite de empréstimos atingido");
    }
    const prazo = Prazo.aPartirDe(hoje);
    const emprestimo = new Emprestimo(crypto.randomUUID(), exemplarId, prazo);
    this.emprestimos.push(emprestimo);
    this.eventos.push({ tipo: "ExemplarEmprestado", leitorId: this.id, exemplarId });
    return emprestimo;
  }

  devolver(exemplarId: string, hoje: Date): void {
    const emprestimo = this.ativos.find((e) => e.exemplarId === exemplarId);
    if (!emprestimo) {
      throw new Error("Este exemplar não está com o leitor");
    }
    const diasDeAtraso = emprestimo.devolver(hoje);
    if (diasDeAtraso > 0) {
      this.eventos.push({
        tipo: "DevolucaoAtrasada",
        leitorId: this.id,
        exemplarId,
        diasDeAtraso,
      });
    }
  }

  retirarEventos(): EventoDeEmprestimo[] {
    const eventos = this.eventos;
    this.eventos = [];
    return eventos;
  }
}
