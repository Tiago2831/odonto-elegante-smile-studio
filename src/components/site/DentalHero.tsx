import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarCheck, HeartHandshake, Pause, Play, ShieldCheck, Users } from "lucide-react";

import heroImage from "@/assets/hero.jpg.asset.json";
import { BookingForm } from "@/components/site/BookingForm";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

const promises = [
  { icon: HeartHandshake, label: "Cuidado gentil" },
  { icon: Users, label: "Todas as idades" },
  { icon: ShieldCheck, label: "Prevenção e saúde" },
];

export function DentalHero({ videoUrl, posterUrl = heroImage.url }: { videoUrl?: string; posterUrl?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionAllowed(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  const toggleVideo = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => setFailed(true));
    else element.pause();
  };

  return (
    <section aria-label="Cuidado para o seu sorriso" className="dental-hero relative isolate mx-auto my-5 w-[min(1400px,100%-2rem)] overflow-hidden rounded-[2rem] bg-mint lg:my-7">
      <div className="dental-hero-media relative h-[300px] sm:h-[400px] lg:absolute lg:inset-0 lg:h-full">
        <img src={posterUrl} alt="Atendimento acolhedor em um consultório odontológico" width={1920} height={1080} fetchPriority="high" className="size-full object-cover object-center" />
        {videoUrl && motionAllowed && !failed && (
          <video ref={video} src={videoUrl} poster={posterUrl} autoPlay muted loop playsInline aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover object-center" />
        )}
        {videoUrl && motionAllowed && !failed && (
          <Button type="button" variant="secondary" size="sm" onClick={toggleVideo} className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-card/90 px-4 shadow-soft backdrop-blur-md">
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? "Pausar vídeo" : "Reproduzir vídeo"}
          </Button>
        )}
      </div>
      <div aria-hidden="true" className="dental-hero-shade pointer-events-none absolute inset-0 hidden lg:block" />
      <div className="dental-hero-content relative z-10 mx-auto grid w-[min(1160px,100%-2.5rem)] items-center gap-8 py-9 lg:min-h-[660px] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:py-12 xl:gap-20">
        <div className="dental-hero-intro max-w-[460px] lg:max-w-[445px]">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-primary">Cuidando hoje. Sorrindo sempre.</p>
          <h1 className="font-sans text-[clamp(2.7rem,4.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.045em]">
            Sorrisos saudáveis.<br />
            <span className="text-hero-accent">Vidas mais felizes.</span>
          </h1>
          <p className="mt-6 max-w-[350px] text-lg leading-relaxed text-foreground/85">Odontologia gentil para você e sua família. Cuidado próximo, explicações claras e um motivo a mais para sorrir.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Button asChild variant="pill" size="xl" className="px-6">
              <a href={whatsappLink("Olá! Gostaria de agendar uma avaliação.")} target="_blank" rel="noopener noreferrer">Agendar consulta <ArrowRight aria-hidden="true" /></a>
            </Button>
            <a href="#servicos" className="inline-flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline">Ver tratamentos <ArrowRight className="size-4" aria-hidden="true" /></a>
          </div>
          <ul className="mt-9 grid grid-cols-3 gap-3 border-t border-primary/10 pt-6">
            {promises.map(({ icon: Icon, label }) => (
              <li key={label} className="flex min-w-0 flex-col items-start gap-2 text-xs font-semibold leading-snug sm:flex-row sm:items-center">
                <Icon className="size-7 shrink-0 text-primary" strokeWidth={1.4} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-card/80 bg-card/85 p-6 shadow-soft backdrop-blur-xl lg:p-6">
          <div className="mb-5 flex items-start gap-3">
            <CalendarCheck className="mt-1 size-7 shrink-0 text-primary" strokeWidth={1.7} aria-hidden="true" />
            <div>
              <h2 className="font-sans text-xl font-extrabold leading-tight">Seu próximo sorriso começa aqui</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Agende sua avaliação. A gente cuida de você desde a primeira conversa.</p>
            </div>
          </div>
          <BookingForm variant="hero" />
        </div>
      </div>
    </section>
  );
}