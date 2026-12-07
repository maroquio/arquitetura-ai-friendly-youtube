import { Emprestimo } from "./emprestimo";
import { Prazo } from "./prazo";

// Raiz do agregado: toda mudança nos empréstimos passa por ela.
export class Leitor {
  static readonly LIMITE = 3;
  private readonly emprestimos: Emprestimo[];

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
    return emprestimo;
  }

  devolver(exemplarId: string, hoje: Date): void {
    const emprestimo = this.ativos.find((e) => e.exemplarId === exemplarId);
    if (!emprestimo) {
      throw new Error("Este exemplar não está com o leitor");
    }
    emprestimo.devolver(hoje);
  }
}
