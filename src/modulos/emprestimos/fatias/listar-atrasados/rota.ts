import { responder } from "@/compartilhado/http";
import type { ListarAtrasados } from "./listar-atrasados";

export const rotaListarAtrasados =
  (listar: ListarAtrasados, hoje: () => Date) => async () =>
    responder(() => listar.executar(hoje()));
