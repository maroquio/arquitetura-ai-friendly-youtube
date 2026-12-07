import { responder } from "@/compartilhado/http";
import type { Devolver, PedidoDeDevolucao } from "./devolver";

// Adaptador de entrada da devolução.
export const rotaDevolver = (devolver: Devolver) => async (req: Request) => {
  const pedido = (await req.json()) as PedidoDeDevolucao;
  return responder(() => devolver.executar(pedido));
};
