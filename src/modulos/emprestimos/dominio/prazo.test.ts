import { expect, test } from "bun:test";
import { Prazo } from "./prazo";

const prazo = Prazo.aPartirDe(new Date("2026-03-02"));

test("o prazo termina catorze dias depois", () => {
  expect(prazo.fim).toEqual(new Date("2026-03-16"));
});

test("devolver até o último dia não tem atraso", () => {
  expect(prazo.diasDeAtraso(new Date("2026-03-16"))).toBe(0);
});

test("conta os dias de atraso", () => {
  expect(prazo.diasDeAtraso(new Date("2026-03-19"))).toBe(3);
});
