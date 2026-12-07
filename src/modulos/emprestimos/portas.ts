// Portas de saída: o que os casos de uso precisam de fora.
export interface Catalogo {
  existe(exemplarId: string): Promise<boolean>;
}

export interface Pendencias {
  temMulta(leitorId: string): Promise<boolean>;
}
