import { Dinheiro } from "../../dominio/dinheiro";
import type { Multa } from "../../dominio/multa";

export type PedidoDePagamento = { devedorId: string };

// Funcionalidade nova, fatia nova: tudo dela mora nesta pasta.
export class PagarMultas {
  constructor(private readonly multas: Multa[]) {}

  async executar(pedido: PedidoDePagamento) {
    const pendentes = this.multas.filter(
      (m) => m.devedorId === pedido.devedorId && m.pendente,
    );
    if (pendentes.length === 0) throw new Error("Nenhuma multa pendente");
    for (const multa of pendentes) multa.pagar();
    const centavos = pendentes.reduce((soma, m) => soma + m.valor.centavos, 0);
    return { pago: Dinheiro.reais(centavos / 100).formatado() };
  }
}
