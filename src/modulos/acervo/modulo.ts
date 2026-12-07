import type { AcervoApi } from "./api";
import { Isbn } from "./dominio/isbn";
import { Obra } from "./dominio/obra";

// Monta o módulo e devolve só a API pública.
export function criarAcervo(): AcervoApi {
  const obras = [
    new Obra("O1", "Dom Casmurro", Isbn.criar("978-85-359-0277-1"), ["X1", "X2"]),
    new Obra("O2", "Vidas Secas", Isbn.criar("978-85-01-01276-0"), ["X3"]),
  ];
  return {
    async exemplarExiste(exemplarId) {
      return obras.some((obra) => obra.possui(exemplarId));
    },
  };
}
