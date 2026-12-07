export type Evento = { tipo: string };
type Assinante<E> = (evento: E) => Promise<void>;

// Barramento em memória: um módulo publica, outros assinam.
export class Barramento {
  private readonly assinantes: Record<string, Assinante<never>[]> = {};

  assinar<E extends Evento>(tipo: E["tipo"], assinante: Assinante<E>) {
    (this.assinantes[tipo] ??= []).push(assinante);
  }

  async publicar(eventos: Evento[]) {
    for (const evento of eventos) {
      for (const assinante of this.assinantes[evento.tipo] ?? []) {
        await assinante(evento as never);
      }
    }
  }
}
