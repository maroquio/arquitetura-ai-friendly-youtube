import { describe, expect, test } from "bun:test";
import { Leitor } from "./leitor";

const hoje = new Date("2026-03-02");

describe("Leitor", () => {
  test("empresta até o limite de três exemplares", () => {
    const leitor = new Leitor("ana");
    leitor.emprestar("X1", hoje);
    leitor.emprestar("X2", hoje);
    leitor.emprestar("X3", hoje);
    expect(() => leitor.emprestar("X4", hoje)).toThrow("Limite");
  });

  test("a devolução libera espaço para outro empréstimo", () => {
    const leitor = new Leitor("ana");
    leitor.emprestar("X1", hoje);
    leitor.devolver("X1", hoje);
    expect(leitor.ativos).toHaveLength(0);
  });
});
