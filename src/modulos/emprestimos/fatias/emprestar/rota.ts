import { responder } from "@/compartilhado/http";
import type { Emprestar, PedidoDeEmprestimo } from "./emprestar";

// Adaptador de entrada: do HTTP para o caso de uso.
export const rotaEmprestar = (emprestar: Emprestar) => async (req: Request) => {
  const pedido = (await req.json()) as PedidoDeEmprestimo;
  return responder(() => emprestar.executar(pedido), 201);
};
