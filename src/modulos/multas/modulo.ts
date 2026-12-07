import type { Barramento } from "@/compartilhado/barramento";
import type { DevolucaoAtrasada } from "@/modulos/emprestimos/contratos";
import type { MultasApi } from "./api";
import type { Multa } from "./dominio/multa";
import { PagarMultas } from "./fatias/pagar-multas/pagar-multas";
import { rotaPagarMultas } from "./fatias/pagar-multas/rota";
import { RegistrarMulta } from "./fatias/registrar-multa/registrar-multa";

// Monta o módulo de multas: os dados ficam só aqui dentro.
export function criarMultas(barramento: Barramento) {
  const multas: Multa[] = [];
  const registrar = new RegistrarMulta(multas);
  barramento.assinar<DevolucaoAtrasada>("DevolucaoAtrasada", (evento) =>
    registrar.quandoAtrasar(evento),
  );
  const api: MultasApi = {
    async temPendencia(devedorId) {
      return multas.some((m) => m.devedorId === devedorId && m.pendente);
    },
  };
  const pagar = new PagarMultas(multas);
  return {
    api,
    rotas: {
      "/multas/pagamento": { POST: rotaPagarMultas(pagar) },
    },
  };
}
