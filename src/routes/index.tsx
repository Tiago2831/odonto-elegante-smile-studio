import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  Baby,
  CalendarCheck,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Quote,
  ShieldCheck,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
  type LucideIcon,
} from "lucide-react";

import clinicaImg from "@/assets/clinica.jpg.asset.json";
import criancaImg from "@/assets/crianca.jpg.asset.json";
import heroImg from "@/assets/hero.jpg.asset.json";
import { BookingForm } from "@/components/site/BookingForm";
import { Logo } from "@/components/site/Logo";
import { SiteHeader } from "@/components/site/SiteHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

const title = "Odontosclinic | Odontologia acolhedora para toda a família";
const description =
  "Clínica odontológica com atendimento gentil para adultos e crianças. Agende sua avaliação pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const container = "mx-auto w-[min(1160px,100%-2.5rem)]";
const eyebrow = "mb-4 text-sm font-bold uppercase tracking-[0.18em] text-sage";
const h2 = "text-[clamp(2rem,4vw,3rem)] text-balance";

const highlights: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Sem surpresas", text: "Orçamento explicado antes de começar" },
  { icon: Users, title: "Para a família toda", text: "Adultos, crianças e avós" },
  { icon: Siren, title: "Urgências", text: "Atendimento rápido pelo WhatsApp" },
  { icon: Clock, title: "Horário estendido", text: "Seg. a sex. até 19h e sábados" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Sem surpresas",
    text: "Plano de tratamento e orçamento explicados antes de começar.",
  },
  {
    icon: HeartHandshake,
    title: "No seu ritmo",
    text: "Pausas quando precisar. Você está no controle.",
  },
  {
    icon: Users,
    title: "Para a família toda",
    text: "Da primeira visita da criança aos implantes dos avós.",
  },
];

const services: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Stethoscope,
    title: "Clínica geral e prevenção",
    text: "Avaliação, limpeza e restaurações para evitar que pequenos problemas cresçam.",
  },
  {
    icon: Smile,
    title: "Ortodontia",
    text: "Aparelhos fixos e alinhadores para alinhar o sorriso e melhorar a mordida.",
  },
  {
    icon: ShieldCheck,
    title: "Implantes",
    text: "Reposição de dentes para voltar a mastigar e sorrir com segurança.",
  },
  {
    icon: Baby,
    title: "Odontopediatria",
    text: "Atendimento lúdico e paciente, para a criança crescer sem medo.",
  },
  {
    icon: Syringe,
    title: "Tratamento de canal",
    text: "Alívio da dor e preservação do seu dente natural.",
  },
  {
    icon: Siren,
    title: "Urgências",
    text: "Dor, dente quebrado ou inchaço? Chame no WhatsApp.",
  },
];

const steps = [
  { title: "Conversa", text: "Começamos ouvindo você: suas queixas, receios e o que espera." },
  { title: "Avaliação", text: "Examinamos com calma e mostramos o que encontramos." },
  { title: "Plano claro", text: "Explicamos as opções e o orçamento antes de qualquer coisa." },
  { title: "Tratamento", text: "Decidimos juntos o próximo passo e seguimos no seu ritmo." },
];

const popular = [
  {
    title: "Clareamento dental",
    text: "Dentes mais claros, com acompanhamento profissional e atenção à sensibilidade.",
    cta: "Quero clarear",
    message: "Olá! Quero saber sobre clareamento.",
  },
  {
    title: "Alinhadores transparentes",
    text: "Correção discreta, com placas removíveis para comer e escovar.",
    cta: "Quero alinhar",
    message: "Olá! Quero saber sobre alinhadores.",
  },
  {
    title: "Limpeza profissional",
    text: "Remoção de tártaro e orientação para manter a gengiva saudável.",
    cta: "Agendar limpeza",
    message: "Olá! Quero agendar uma limpeza.",
  },
];

const testimonials = [
  {
    quote:
      "Eu adiava o dentista há anos. Explicaram cada etapa e fiquei tranquila do começo ao fim.",
    name: "Mariana S.",
  },
  {
    quote: "Meu filho saiu perguntando quando vamos voltar. Para nós, isso diz tudo.",
    name: "Rafael M.",
  },
  {
    quote: "Entendi as opções e o orçamento antes de decidir. Me senti muito respeitado.",
    name: "Carlos A.",
  },
];

const faqs = [
  {
    q: "Como faço para agendar uma consulta?",
    a: "Pelo WhatsApp. Preencha o formulário desta página ou toque em qualquer botão de agendamento: nossa equipe confirma o melhor horário com você.",
  },
  {
    q: "Vocês atendem crianças?",
    a: "Sim. Temos odontopediatria com atendimento lúdico e paciente, da primeira visita em diante.",
  },
  {
    q: "Tenho medo de dentista. Como vocês lidam com isso?",
    a: "Começamos pela conversa, explicamos cada etapa e fazemos pausas sempre que você precisar. Você está no controle.",
  },
  {
    q: "Fico sabendo o valor antes de começar o tratamento?",
    a: "Sempre. O plano de tratamento e o orçamento são explicados antes de qualquer procedimento.",
  },
  {
    q: "E se eu tiver uma urgência?",
    a: "Em caso de dor, dente quebrado ou inchaço, chame no WhatsApp para orientarmos o atendimento.",
  },
  {
    q: "Quais são os horários de atendimento?",
    a: "Segunda a sexta, das 8h às 19h, e sábado, das 8h às 13h.",
  },
];

function WhatsAppButton({
  message,
  children,
  variant = "pill",
  className,
}: {
  message: string;
  children: ReactNode;
  variant?: "pill" | "pillOutline" | "sand";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} size="xl" {...(className ? { className } : {})}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </Button>
  );
}

function Index() {
  return (
    <div id="inicio" className="min-h-screen overflow-x-clip">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-card focus:px-4 focus:py-3 focus:shadow-lift"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />

      <main id="conteudo">
        {/* Abertura */}
        <section className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-40 -top-24 -z-10 size-[38rem] rounded-full bg-mint blur-3xl"
          />
          <div
            className={`${container} grid items-center gap-12 pb-20 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-28 lg:pt-20`}
          >
            <div className="rise-in">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-sm font-bold">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
                Odontologia para adultos e crianças
              </p>
              <h1 className="text-[clamp(2.7rem,6.4vw,4.9rem)] text-balance">
                Seu sorriso se sente <em className="font-normal text-primary">em casa</em> aqui
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg text-muted-foreground sm:text-xl">
                Odontologia gentil para adultos e crianças, com explicações claras, sem pressa e
                com todo o cuidado para você relaxar na cadeira.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <WhatsAppButton message="Olá! Gostaria de agendar uma avaliação.">
                  <MessageCircle aria-hidden="true" />
                  Agendar pelo WhatsApp
                </WhatsAppButton>
                <Button asChild variant="pillOutline" size="xl">
                  <a href="#servicos">Ver tratamentos</a>
                </Button>
              </div>
              <p className="mt-8 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-sage" aria-hidden="true" />
                {site.addressLine} · {site.hours[0].days.toLowerCase()}, {site.hours[0].time}
              </p>
            </div>

            <div className="rise-in relative mx-auto w-full max-w-[440px] [animation-delay:120ms]">
              <div
                aria-hidden="true"
                className="arch absolute -inset-x-4 -bottom-4 top-8 -z-10 bg-sand"
              />
              <img
                src={heroImg.url}
                alt="Dentista sorrindo enquanto conversa com um paciente no consultório"
                width={1152}
                height={1440}
                fetchPriority="high"
                className="arch aspect-[4/5] w-full object-cover shadow-lift"
              />
              <div className="absolute -left-3 bottom-10 flex max-w-[15rem] items-center gap-3 rounded-2xl bg-card p-4 shadow-lift sm:-left-10">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-primary">
                  <CalendarCheck className="size-5" aria-hidden="true" />
                </span>
                <p className="text-sm leading-snug">
                  <strong className="block">Avaliação com calma</strong>
                  <span className="text-muted-foreground">Primeiro ouvimos você</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Destaques */}
        <section aria-label="Diferenciais" className="border-y border-border bg-card">
          <ul className={`${container} grid gap-x-8 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4`}>
            {highlights.map(({ icon: Icon, title: t, text }) => (
              <li key={t} className="flex items-start gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="min-w-0 leading-snug">
                  <strong className="block">{t}</strong>
                  <span className="text-sm text-muted-foreground">{text}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* A clínica */}
        <section id="sobre" className="py-20 lg:py-28">
          <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
            <div className="reveal relative">
              <img
                src={clinicaImg.url}
                alt="Recepção da clínica, com poltronas verdes, madeira clara e plantas"
                width={1536}
                height={1024}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft"
              />
              <img
                src={criancaImg.url}
                alt="Dentista cumprimentando uma criança sorridente na cadeira"
                width={1536}
                height={1024}
                loading="lazy"
                className="absolute -bottom-10 -right-2 hidden aspect-[4/3] w-1/2 rounded-3xl border-[6px] border-background object-cover shadow-lift sm:block lg:-right-8"
              />
            </div>
            <div className="reveal">
              <p className={eyebrow}>A clínica</p>
              <h2 className={h2}>Cuidado que começa na conversa</h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Sabemos que muita gente sente um frio na barriga antes do dentista. Por isso, na
                Odontosclinic a primeira coisa que fazemos é ouvir. Depois, mostramos o que
                encontramos e decidimos juntos o próximo passo.
              </p>
              <ul className="mt-8 grid gap-5">
                {values.map(({ icon: Icon, title: t, text }) => (
                  <li key={t} className="flex gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mint text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl">{t}</h3>
                      <p className="mt-1 text-muted-foreground">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Tratamentos */}
        <section id="servicos" className="bg-mint py-20 lg:py-28">
          <div className={container}>
            <div className="reveal max-w-2xl">
              <p className={eyebrow}>Tratamentos</p>
              <h2 className={h2}>Nossos tratamentos</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Do check-up de rotina à reabilitação completa.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ icon: Icon, title: t, text }) => (
                <article
                  key={t}
                  className="reveal group rounded-3xl border border-border bg-card p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid size-13 place-items-center rounded-2xl bg-mint text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[1.35rem]">{t}</h3>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className="py-20 lg:py-28">
          <div className={container}>
            <div className="reveal max-w-2xl">
              <p className={eyebrow}>Como funciona</p>
              <h2 className={h2}>Do primeiro oi ao sorriso cuidado</h2>
            </div>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="reveal border-t-2 border-sage pt-6">
                  <span className="font-display text-5xl text-sage">0{i + 1}</span>
                  <h3 className="mt-3 text-xl">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Mais procurados */}
        <section className="bg-mint py-20 lg:py-28">
          <div className={container}>
            <div className="reveal mx-auto max-w-2xl text-center">
              <p className={eyebrow}>Destaques</p>
              <h2 className={h2}>Os mais procurados</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Tudo começa com uma avaliação para indicar o que é certo para você.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {popular.map((p) => (
                <article
                  key={p.title}
                  className="reveal flex flex-col items-center gap-4 rounded-t-[10rem] rounded-b-3xl border border-border bg-card px-7 pb-9 pt-16 text-center transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-sand text-sand-foreground">
                    <Sparkles className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl">{p.title}</h3>
                  <p className="text-muted-foreground">{p.text}</p>
                  <WhatsAppButton message={p.message} className="mt-auto">
                    {p.cta}
                  </WhatsAppButton>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section id="depoimentos" className="py-20 lg:py-28">
          <div className={container}>
            <div className="reveal max-w-2xl">
              <p className={eyebrow}>Depoimentos</p>
              <h2 className={h2}>Quem passou por aqui</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="reveal flex flex-col rounded-[1.75rem] rounded-bl-md bg-sand p-8 text-sand-foreground"
                >
                  <Quote className="size-8 text-primary/60" aria-hidden="true" />
                  <blockquote className="mt-4 font-display text-xl leading-snug">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-6 font-bold">
                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground"
                    >
                      {t.name.charAt(0)}
                    </span>
                    {t.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Dúvidas */}
        <section id="duvidas" className="bg-mint py-20 lg:py-28">
          <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <div className="reveal">
              <p className={eyebrow}>Dúvidas frequentes</p>
              <h2 className={h2}>Perguntas que a gente ouve sempre</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Não achou a sua? Chame a nossa equipe no WhatsApp.
              </p>
              <WhatsAppButton
                message="Olá! Tenho uma dúvida."
                variant="pillOutline"
                className="mt-7"
              >
                <MessageCircle aria-hidden="true" />
                Tirar uma dúvida
              </WhatsAppButton>
            </div>
            <Accordion
              type="single"
              collapsible
              className="reveal rounded-3xl border border-border bg-card px-6 sm:px-8"
            >
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="py-5 text-left text-lg font-bold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Onde estamos */}
        <section id="local" className="py-20 lg:py-28">
          <div className={`${container} grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16`}>
            <div className="reveal">
              <p className={eyebrow}>Onde estamos</p>
              <h2 className={h2}>Venha nos visitar</h2>
              <dl className="mt-8 grid gap-6">
                <div className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mint text-primary">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-bold">{site.addressLine}</dt>
                    <dd className="text-muted-foreground">
                      {site.cityLine}
                      <br />
                      {site.reference}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mint text-primary">
                    <Clock className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-bold">Horário de atendimento</dt>
                    {site.hours.map((h) => (
                      <dd key={h.days} className="text-muted-foreground">
                        {h.days}, das {h.time}
                      </dd>
                    ))}
                  </div>
                </div>
              </dl>
            </div>
            <div
              className="reveal grid min-h-[340px] place-items-center rounded-[2rem] border border-border bg-mint"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(35deg, transparent 0 62px, var(--card) 62px 76px), repeating-linear-gradient(-55deg, transparent 0 90px, var(--card) 90px 102px)",
              }}
            >
              <div className="flex flex-col items-center gap-4">
                <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift">
                  <MapPin className="size-7" aria-hidden="true" />
                </span>
                <Button asChild variant="pill" size="xl">
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Abrir no Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Agendar */}
        <section id="agendar" className="bg-deep py-20 text-deep-foreground lg:py-28">
          <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
            <div className="reveal">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-sand">
                Agende sua consulta
              </p>
              <h2 className={h2}>Que tal cuidar do seu sorriso esta semana?</h2>
              <p className="mt-5 max-w-lg text-lg text-deep-foreground/80">
                Preencha os dados e continue a conversa no WhatsApp. Nossa equipe confirma o melhor
                horário com você.
              </p>
            </div>
            <div className="reveal">
              <BookingForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="pb-28 pt-16">
        <div className={`${container} grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]`}>
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-muted-foreground">{site.tagline}</p>
          </div>
          <div>
            <h3 className="font-sans text-base font-bold">Contato</h3>
            <p className="mt-3 text-muted-foreground">
              {site.phoneDisplay}
              <br />
              <a href={`mailto:${site.email}`} className="break-all hover:text-foreground">
                {site.email}
              </a>
              <br />
              {site.instagram}
            </p>
          </div>
          <div>
            <h3 className="font-sans text-base font-bold">Endereço</h3>
            <p className="mt-3 text-muted-foreground">
              {site.addressLine}
              <br />
              {site.cityLine}
            </p>
          </div>
          <div>
            <h3 className="font-sans text-base font-bold">Responsável técnico</h3>
            <p className="mt-3 text-muted-foreground">
              {site.technical.name}
              <br />
              {site.technical.cro}
              <br />
              Registro da clínica: {site.technical.clinicCro}
            </p>
          </div>
        </div>
        <div
          className={`${container} mt-12 border-t border-border pt-6 text-sm text-muted-foreground`}
        >
          © {site.name}. Todos os direitos reservados.
        </div>
      </footer>

      <a
        href={whatsappLink("Olá! Vim pelo site.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a clínica pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-5 font-bold text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5 active:scale-[0.97]"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
