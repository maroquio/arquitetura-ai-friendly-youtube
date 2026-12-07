import type { Leitor } from "../dominio/leitor";
import type { RepositorioDeLeitores } from "../dominio/repositorio-de-leitores";

// Adaptador: guarda os agregados num Map, ótimo para testes.
export class LeitoresEmMemoria implements RepositorioDeLeitores {
  private readonly leitores = new Map<string, Leitor>();

  async buscar(id: string) {
    return this.leitores.get(id) ?? null;
  }

  async comExemplar(exemplarId: string) {
    for (const leitor of this.leitores.values()) {
      if (leitor.ativos.some((e) => e.exemplarId === exemplarId)) {
        return leitor;
      }
    }
    return null;
  }

  async salvar(leitor: Leitor) {
    this.leitores.set(leitor.id, leitor);
  }
}
