// Eventos de domínio: fatos que já aconteceram, no passado.
export type ExemplarEmprestado = {
  tipo: "ExemplarEmprestado";
  leitorId: string;
  exemplarId: string;
};

export type DevolucaoAtrasada = {
  tipo: "DevolucaoAtrasada";
  leitorId: string;
  exemplarId: string;
  diasDeAtraso: number;
};

export type EventoDeEmprestimo = ExemplarEmprestado | DevolucaoAtrasada;
