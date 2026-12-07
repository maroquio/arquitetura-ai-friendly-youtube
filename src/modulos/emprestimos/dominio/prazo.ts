const DIA = 24 * 60 * 60 * 1000;

// Objeto de valor: o período de um empréstimo.
export class Prazo {
  static readonly DIAS = 14;

  private constructor(
    readonly inicio: Date,
    readonly fim: Date,
  ) {}

  static aPartirDe(inicio: Date): Prazo {
    const fim = new Date(inicio.getTime() + Prazo.DIAS * DIA);
    return new Prazo(inicio, fim);
  }

  diasDeAtraso(data: Date): number {
    const atraso = data.getTime() - this.fim.getTime();
    return atraso > 0 ? Math.ceil(atraso / DIA) : 0;
  }
}
