import { Dinheiro } from "./dinheiro";

// Entidade de Multas: aqui, o leitor é só um devedor.
export class Multa {
  static readonly POR_DIA = Dinheiro.reais(1);

  constructor(
    readonly id: string,
    readonly devedorId: string,
    readonly valor: Dinheiro,
    private paga = false,
  ) {}

  static porAtraso(devedorId: string, dias: number): Multa {
    const valor = Multa.POR_DIA.vezes(dias);
    return new Multa(crypto.randomUUID(), devedorId, valor);
  }

  get pendente(): boolean {
    return !this.paga;
  }

  pagar(): void {
    if (this.paga) throw new Error("Esta multa já foi paga");
    this.paga = true;
  }
}
