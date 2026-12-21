import { describe, expect, it } from "vitest";
import { bookingMessage, site, whatsappLink } from "@/lib/site";

describe("agendamento pelo WhatsApp", () => {
  it("monta a mensagem com nome, tratamento e período", () => {
    expect(bookingMessage({ nome: " Ana ", servico: "Limpeza", periodo: "tarde" })).toBe(
      "Olá! Sou Ana. Quero agendar: Limpeza, no período da tarde.",
    );
  });

  it("aponta para o WhatsApp da clínica com o texto codificado", () => {
    expect(whatsappLink("Olá! Vim pelo site.")).toBe(
      `https://wa.me/${site.whatsapp}?text=Ol%C3%A1!%20Vim%20pelo%20site.`,
    );
  });
});
