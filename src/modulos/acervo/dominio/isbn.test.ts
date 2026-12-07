import { describe, expect, test } from "bun:test";
import { Isbn } from "./isbn";

describe("Isbn", () => {
  test("aceita treze dígitos, com ou sem hífens", () => {
    const isbn = Isbn.criar("978-85-359-0277-1");
    expect(isbn.valor).toBe("9788535902771");
  });

  test("recusa um texto que não é ISBN", () => {
    expect(() => Isbn.criar("123")).toThrow("ISBN inválido");
  });

  test("dois ISBNs com o mesmo valor são iguais", () => {
    const a = Isbn.criar("9788535902771");
    const b = Isbn.criar("978-85-359-0277-1");
    expect(a.igual(b)).toBe(true);
  });
});
