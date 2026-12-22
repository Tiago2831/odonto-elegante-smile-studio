import { useId, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bookingMessage, periods, treatments, whatsappLink } from "@/lib/site";

const fieldClass = "h-13 rounded-2xl border-0 bg-card px-4 text-base text-card-foreground shadow-none";

export function BookingForm({ variant = "default" }: { variant?: "default" | "hero" }) {
  const id = useId();
  const compact = variant === "hero";
  const [nome, setNome] = useState("");
  const [servico, setServico] = useState<string>(treatments[0]);
  const [periodo, setPeriodo] = useState<string>(periods[0]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = whatsappLink(bookingMessage({ nome, servico, periodo }));
    if (!window.open(url, "_blank", "noopener")) window.location.href = url;
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-label={compact ? "Agendamento na abertura" : "Agendamento de consulta"}
      className={compact
        ? "grid gap-4 text-card-foreground"
        : "grid gap-5 rounded-[2rem] bg-deep-foreground/10 p-6 ring-1 ring-deep-foreground/15 sm:p-8"}
    >
      <div className="grid gap-2">
        <Label htmlFor={`${id}-nome`} className="text-base font-bold">
          Seu nome
        </Label>
        <Input
          id={`${id}-nome`}
          name="nome"
          required
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className={compact ? `${fieldClass} border border-border bg-background/90` : fieldClass}
          placeholder={compact ? "Como podemos chamar você?" : undefined}
        />
      </div>

      <div className={compact ? "grid gap-4" : "grid gap-5 sm:grid-cols-2"}>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-servico`} className="text-base font-bold">
            Tratamento
          </Label>
          <Select value={servico} onValueChange={setServico}>
            <SelectTrigger id={`${id}-servico`} className={compact ? `${fieldClass} border border-border bg-background/90` : fieldClass}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {treatments.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-periodo`} className="text-base font-bold">
            Período
          </Label>
          <Select value={periodo} onValueChange={setPeriodo}>
            <SelectTrigger id={`${id}-periodo`} className={compact ? `${fieldClass} border border-border bg-background/90` : fieldClass}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {periods.map((p) => (
                <SelectItem key={p} value={p} className="capitalize">
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button type="submit" variant={compact ? "pill" : "sand"} size="xl" className="mt-1 w-full px-4">
        <MessageCircle aria-hidden="true" />
        Continuar no WhatsApp
      </Button>
      <p className={compact ? "text-center text-xs leading-relaxed text-muted-foreground" : "text-center text-sm text-deep-foreground/75"}>
        Você será levado ao WhatsApp com a mensagem pronta para enviar.
      </p>
    </form>
  );
}
