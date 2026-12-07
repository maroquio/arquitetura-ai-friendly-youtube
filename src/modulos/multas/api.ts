// API pública de Multas.
export interface MultasApi {
  temPendencia(devedorId: string): Promise<boolean>;
}
