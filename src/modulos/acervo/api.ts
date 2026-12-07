// API pública do acervo: o único arquivo que outros módulos usam.
export interface AcervoApi {
  exemplarExiste(exemplarId: string): Promise<boolean>;
}
