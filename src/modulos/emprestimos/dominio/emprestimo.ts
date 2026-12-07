import type { Prazo } from "./prazo";

// Entidade: tem identidade própria e muda com o tempo.
export class Emprestimo {
  constructor(
    readonly id: string,
    readonly exemplarId: string,
    readonly prazo: Prazo,
    private devolucao: Date | null = null,
  ) {}

  get ativo(): boolean {
    return this.devolucao === null;
  }

  get devolvidoEm(): Date | null {
    return this.devolucao;
  }

  devolver(data: Date): number {
    if (!this.ativo) {
      throw new Error("Este empréstimo já foi devolvido");
    }
    this.devolucao = data;
    return this.prazo.diasDeAtraso(data);
  }
}
