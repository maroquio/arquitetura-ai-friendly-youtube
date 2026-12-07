// Objeto de valor: um ISBN válido, comparado pelo valor.
export class Isbn {
  private constructor(readonly valor: string) {}

  static criar(texto: string): Isbn {
    const digitos = texto.replaceAll("-", "");
    if (!/^\d{13}$/.test(digitos)) {
      throw new Error(`ISBN inválido: ${texto}`);
    }
    return new Isbn(digitos);
  }

  igual(outro: Isbn): boolean {
    return this.valor === outro.valor;
  }
}
