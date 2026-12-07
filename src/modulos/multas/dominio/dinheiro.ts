// Objeto de valor: uma quantia guardada em centavos.
export class Dinheiro {
  private constructor(readonly centavos: number) {}

  static reais(valor: number): Dinheiro {
    return new Dinheiro(Math.round(valor * 100));
  }

  vezes(fator: number): Dinheiro {
    return new Dinheiro(this.centavos * fator);
  }

  formatado(): string {
    const reais = (this.centavos / 100).toFixed(2);
    return `R$ ${reais.replace(".", ",")}`;
  }
}
