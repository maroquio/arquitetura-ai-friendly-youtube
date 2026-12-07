import type { Isbn } from "./isbn";

// Entidade do acervo: a obra e os códigos dos seus exemplares.
export class Obra {
  constructor(
    readonly id: string,
    readonly titulo: string,
    readonly isbn: Isbn,
    private readonly exemplares: string[],
  ) {}

  possui(exemplarId: string): boolean {
    return this.exemplares.includes(exemplarId);
  }
}
