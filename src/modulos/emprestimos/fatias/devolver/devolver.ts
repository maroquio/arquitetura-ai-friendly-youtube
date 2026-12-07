import type { Barramento } from "@/compartilhado/barramento";
import type { RepositorioDeLeitores } from "../../dominio/repositorio-de-leitores";

export type PedidoDeDevolucao = { leitorId: string; exemplarId: string };

// Caso de uso: registra a devolução e avisa quem se interessa.
export class Devolver {
  constructor(
    private readonly leitores: RepositorioDeLeitores,
    private readonly barramento: Barramento,
    private readonly hoje = () => new Date(),
  ) {}

  async executar(pedido: PedidoDeDevolucao) {
    const leitor = await this.leitores.buscar(pedido.leitorId);
    if (!leitor) throw new Error("Leitor não encontrado");
    leitor.devolver(pedido.exemplarId, this.hoje());
    await this.leitores.salvar(leitor);
    await this.barramento.publicar(leitor.retirarEventos());
  }
}
