import type { RepositorioDeLeitores } from "../../dominio/repositorio-de-leitores";
import type { Catalogo, Pendencias } from "../../portas";

export type PedidoDeEmprestimo = { leitorId: string; exemplarId: string };

// Caso de uso: coordena o pedido; as regras ficam no domínio.
export class Emprestar {
  constructor(
    private readonly leitores: RepositorioDeLeitores,
    private readonly catalogo: Catalogo,
    private readonly pendencias: Pendencias,
    private readonly hoje = () => new Date(),
  ) {}

  async executar(pedido: PedidoDeEmprestimo) {
    const leitor = await this.leitores.buscar(pedido.leitorId);
    if (!leitor) throw new Error("Leitor não encontrado");
    if (!(await this.catalogo.existe(pedido.exemplarId))) {
      throw new Error("Exemplar fora do acervo");
    }
    if (await this.leitores.comExemplar(pedido.exemplarId)) {
      throw new Error("Exemplar já emprestado");
    }
    if (await this.pendencias.temMulta(leitor.id)) {
      throw new Error("Leitor com multa pendente");
    }
    const emprestimo = leitor.emprestar(pedido.exemplarId, this.hoje());
    await this.leitores.salvar(leitor);
    return { id: emprestimo.id, devolverAte: emprestimo.prazo.fim };
  }
}
