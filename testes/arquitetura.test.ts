import { Glob } from "bun";
import { expect, test } from "bun:test";
import path from "node:path";

const MODULOS = ["acervo", "emprestimos", "multas"];

// Cada import de um módulo, já com o caminho resolvido.
async function importsDe(modulo: string) {
  const imports: { arquivo: string; alvo: string }[] = [];
  for await (const arquivo of new Glob(`src/modulos/${modulo}/**/*.ts`).scan()) {
    const codigo = await Bun.file(arquivo).text();
    for (const [, caminho] of codigo.matchAll(/from "(.+)"/g)) {
      const alvo = caminho.startsWith(".")
        ? path.join(path.dirname(arquivo), caminho)
        : caminho.replace("@/", "src/");
      imports.push({ arquivo, alvo });
    }
  }
  return imports;
}

test.each(MODULOS)("%s só usa a API pública dos outros", async (modulo) => {
  for (const { arquivo, alvo } of await importsDe(modulo)) {
    const outro = alvo.match(/^src\/modulos\/([^/]+)\//)?.[1];
    if (!outro || outro === modulo) continue;
    expect(`${arquivo} -> ${alvo}`).toMatch(/\/(api|contratos)$/);
  }
});

test.each(MODULOS)("o domínio de %s não depende de fora", async (modulo) => {
  const dominio = `src/modulos/${modulo}/dominio/`;
  for (const { arquivo, alvo } of await importsDe(modulo)) {
    if (!arquivo.startsWith(dominio) || !alvo.startsWith("src/")) continue;
    expect(`${arquivo} -> ${alvo}`).toContain(`-> ${dominio}`);
  }
});
