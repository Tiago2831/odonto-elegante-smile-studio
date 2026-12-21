// Dados da clínica usados em todo o site. Troque aqui e tudo se atualiza.
export const site = {
  name: "Odontosclinic",
  tagline: "Cuidado gentil para sorrisos de todas as idades.",
  whatsapp: "5511999999999",
  phoneDisplay: "(11) 99999-9999",
  email: "contato@odontosclinic.com.br",
  instagram: "@odontosclinic",
  addressLine: "Rua das Acácias, 123, Centro",
  cityLine: "Sua Cidade – SP, CEP 00000-000",
  reference: "Próximo à praça central.",
  hours: [
    { days: "Segunda a sexta", time: "8h às 19h" },
    { days: "Sábado", time: "8h às 13h" },
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+das+Ac%C3%A1cias+123",
  technical: {
    name: "Dr(a). Nome Completo",
    cro: "CRO-SP 00000",
    clinicCro: "CRO-SP 0000",
  },
} as const;

export const treatments = [
  "Avaliação geral",
  "Limpeza",
  "Clareamento",
  "Alinhadores",
  "Implante",
  "Consulta infantil",
] as const;

export const periods = ["manhã", "tarde", "noite"] as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(input: { nome: string; servico: string; periodo: string }): string {
  return `Olá! Sou ${input.nome.trim()}. Quero agendar: ${input.servico}, no período da ${input.periodo}.`;
}
