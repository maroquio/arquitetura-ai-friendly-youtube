import type { AcervoApi } from "@/modulos/acervo/api";
import type { Catalogo } from "../portas";

// Adaptador: a porta de Empréstimos, atendida pela API do Acervo.
export class CatalogoDoAcervo implements Catalogo {
  constructor(private readonly acervo: AcervoApi) {}

  existe(exemplarId: string): Promise<boolean> {
    return this.acervo.exemplarExiste(exemplarId);
  }
}
