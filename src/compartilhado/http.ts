// Traduz o resultado de um caso de uso para uma resposta HTTP.
export async function responder(acao: () => Promise<unknown>, status = 200) {
  try {
    const corpo = await acao();
    if (corpo === undefined) return new Response(null, { status: 204 });
    return Response.json(corpo, { status });
  } catch (erro) {
    const mensagem = (erro as Error).message;
    return Response.json({ erro: mensagem }, { status: 422 });
  }
}
