import { useEffect, useState } from "react";
import { Clock, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "#sobre", label: "A clínica" },
  { href: "#servicos", label: "Tratamentos" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#local", label: "Onde estamos" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md transition-shadow",
        scrolled && "shadow-soft",
      )}
    >
      <div className="hidden bg-deep text-deep-foreground md:block">
        <div className="mx-auto flex w-[min(1160px,100%-2.5rem)] items-center justify-between py-2 text-sm">
          <p className="flex items-center gap-2">
            <Clock className="size-4 text-sand" aria-hidden="true" />
            {site.hours.map((h) => `${h.days}, ${h.time}`).join(" · ")}
          </p>
          <p className="flex items-center gap-2 font-semibold">
            <Phone className="size-4 text-sand" aria-hidden="true" />
            {site.phoneDisplay}
          </p>
        </div>
      </div>

      <div className="relative mx-auto flex w-[min(1160px,100%-2.5rem)] items-center justify-between gap-4 py-3.5">
        <a href="#inicio" aria-label={`${site.name}, início`}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[0.95rem] font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-sage after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="pill" size="lg" className="hidden sm:inline-flex">
            <a href="#agendar">Agendar consulta</a>
          </Button>
          <Button
            type="button"
            variant="pillOutline"
            size="icon-lg"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        {open && (
          <nav
            id="menu-mobile"
            aria-label="Principal"
            className="absolute inset-x-0 top-full flex flex-col rounded-b-3xl border border-t-0 border-border bg-card px-5 py-3 shadow-lift lg:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 font-semibold last:border-0"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="pill" size="xl" className="my-3">
              <a href="#agendar" onClick={() => setOpen(false)}>
                Agendar consulta
              </a>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
