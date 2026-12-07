import { expect, test } from "bun:test";
import { Multa } from "../../dominio/multa";
import { PagarMultas } from "./pagar-multas";

test("paga todas as multas pendentes do devedor", async () => {
  const multas = [Multa.porAtraso("ana", 3), Multa.porAtraso("ana", 2)];
  const pagar = new PagarMultas(multas);
  const recibo = await pagar.executar({ devedorId: "ana" });
  expect(recibo.pago).toBe("R$ 5,00");
  expect(multas.every((m) => !m.pendente)).toBe(true);
});

test("avisa quando não há o que pagar", async () => {
  const pagar = new PagarMultas([]);
  await expect(pagar.executar({ devedorId: "ana" })).rejects.toThrow("Nenhuma");
});
