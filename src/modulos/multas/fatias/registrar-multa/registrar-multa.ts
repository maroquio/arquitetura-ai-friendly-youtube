import type { DevolucaoAtrasada } from "@/modulos/emprestimos/contratos";
import { Multa } from "../../dominio/multa";

// Fatia disparada por evento: reage a um fato de outro módulo.
export class RegistrarMulta {
  constructor(private readonly multas: Multa[]) {}

  async quandoAtrasar(evento: DevolucaoAtrasada) {
    const multa = Multa.porAtraso(evento.leitorId, evento.diasDeAtraso);
    this.multas.push(multa);
    console.log(`Multa de ${multa.valor.formatado()} para ${multa.devedorId}`);
  }
}
