import { expect, test } from "bun:test";
import { Emprestimo } from "./emprestimo";
import { Prazo } from "./prazo";

const prazo = Prazo.aPartirDe(new Date("2026-03-02"));

test("um empréstimo novo está ativo", () => {
  const emprestimo = new Emprestimo("E1", "X1", prazo);
  expect(emprestimo.ativo).toBe(true);
});

test("devolver encerra o empréstimo e informa o atraso", () => {
  const emprestimo = new Emprestimo("E1", "X1", prazo);
  expect(emprestimo.devolver(new Date("2026-03-18"))).toBe(2);
  expect(emprestimo.ativo).toBe(false);
});

test("não aceita a mesma devolução duas vezes", () => {
  const emprestimo = new Emprestimo("E1", "X1", prazo);
  emprestimo.devolver(new Date("2026-03-10"));
  const repetir = () => emprestimo.devolver(new Date("2026-03-11"));
  expect(repetir).toThrow("já foi devolvido");
});
