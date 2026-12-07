import type { Leitor } from "./leitor";

// Porta: o domínio diz do que precisa; a infraestrutura implementa.
export interface RepositorioDeLeitores {
  buscar(id: string): Promise<Leitor | null>;
  comExemplar(exemplarId: string): Promise<Leitor | null>;
  salvar(leitor: Leitor): Promise<void>;
}
