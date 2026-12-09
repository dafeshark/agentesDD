import { describe, expect, it } from "vitest";
import { initials } from "@/components/layout/Avatar";
import { ROLE_LABELS, formatMemberSince } from "@/lib/profile";

describe("perfil", () => {
  it("iniciales", () => {
    expect(initials("Ana Pérez")).toBe("AP");
    expect(initials("ana")).toBe("A");
    expect(initials("  Juan   Carlos  de la Cruz ")).toBe("JC");
    expect(initials("")).toBe("?");
  });
  it("roles en español", () => {
    expect(ROLE_LABELS.student).toBe("Estudiante");
    expect(ROLE_LABELS.admin).toBe("Administrador");
  });
  it("fecha legible", () => {
    expect(formatMemberSince(new Date(2026, 11, 9))).toMatch(/9 de diciembre de 2026/);
  });
});
