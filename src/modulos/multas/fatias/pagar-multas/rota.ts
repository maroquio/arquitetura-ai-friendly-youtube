import { responder } from "@/compartilhado/http";
import type { PagarMultas, PedidoDePagamento } from "./pagar-multas";

export const rotaPagarMultas = (pagar: PagarMultas) => async (req: Request) => {
  const pedido = (await req.json()) as PedidoDePagamento;
  return responder(() => pagar.executar(pedido));
};
