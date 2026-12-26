"use client";

import { useRef, useState } from "react";
import {
  ChefHat,
  LayoutGrid,
  CreditCard,
  Calculator,
  ChartPie,
  WifiOff,
  Play,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

// Mismo número que el botón flotante de WhatsApp.
const WHATSAPP_NUMBER = "529852275335";

type Feature = {
  icon: LucideIcon;
  title: { es: string; en: string };
  desc: { es: string; en: string };
};

const FEATURES: Feature[] = [
  {
    icon: ChefHat,
    title: { es: "Comandas al instante", en: "Instant kitchen tickets" },
    desc: {
      es: "Lo que pide el mesero llega a cocina y barra en segundos, con su tiempo de espera.",
      en: "Orders reach the kitchen and bar in seconds, with their waiting time.",
    },
  },
  {
    icon: LayoutGrid,
    title: { es: "Plano de mesas", en: "Floor plan" },
    desc: {
      es: "Tu restaurante tal como es: de un vistazo, qué mesa espera, cuál pidió la cuenta y cuál está por limpiar.",
      en: "Your restaurant as it is: see which table is waiting, asked for the check or needs cleaning.",
    },
  },
  {
    icon: CreditCard,
    title: { es: "Cobro rápido y mixto", en: "Fast, split payments" },
    desc: {
      es: "Efectivo, tarjeta o transferencia, cuentas divididas y propinas en una sola pantalla.",
      en: "Cash, card or transfer, split checks and tips on a single screen.",
    },
  },
  {
    icon: Calculator,
    title: { es: "Corte que cuadra", en: "Cash-outs that add up" },
    desc: {
      es: "Al cerrar el turno dice cuánto debe haber en caja y cuánta propina le toca a cada mesero.",
      en: "At closing it shows the cash expected in the drawer and each server's tips.",
    },
  },
  {
    icon: ChartPie,
    title: { es: "Costeo e ingeniería de menú", en: "Costing & menu engineering" },
    desc: {
      es: "Receta y costo de cada platillo, precio sugerido y cuáles te dejan más.",
      en: "Recipe and cost of every dish, suggested price and which ones earn you more.",
    },
  },
  {
    icon: WifiOff,
    title: { es: "Sigue sin internet", en: "Works offline" },
    desc: {
      es: "Si se cae el internet, los meseros siguen tomando órdenes y todo se sincroniza al volver.",
      en: "If the internet drops, servers keep taking orders and everything syncs when it's back.",
    },
  },
];

/** Sección del punto de venta (Audax POS): video del flujo, funciones y demo por WhatsApp. */
export function PosShowcase() {
  const { lang } = useLanguage();
  const es = lang === "es";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const message = es
    ? "Hola Audax 👋, me interesa una demo de Audax POS para mi negocio."
    : "Hi Audax 👋, I'd like a demo of Audax POS for my business.";
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  function play() {
    setStarted(true);
    void videoRef.current?.play();
  }

  return (
    <section id="pos" className="scroll-mt-28 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px]">
        {/* Encabezado a dos columnas (igual que "Lo más solicitado") */}
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-orange" />
                <span className="text-xs font-semibold uppercase tracking-wider text-orange">
                  {es ? "Nuevo · Audax POS" : "New · Audax POS"}
                </span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {es
                  ? "El punto de venta para restaurantes y hoteles"
                  : "The point of sale for restaurants and hotels"}
              </h2>
            </div>
            <p className="text-fg-muted lg:text-right">
              {es
                ? "Del pedido en la tablet al corte de caja. Rápido, sencillo y sigue tomando órdenes aunque se caiga el internet."
                : "From the order on the tablet to the end-of-shift cash-out. Fast, simple, and it keeps taking orders even if the internet goes down."}
            </p>
          </div>
        </Reveal>

        {/* Video del flujo completo */}
        <Reveal className="mt-12">
          <div className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-10 -top-6 h-40 opacity-60 blur-[60px]"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(255,107,41,0.4), transparent)",
              }}
            />
            <div className="relative overflow-hidden rounded-[28px] border border-line bg-ink-3 sm:rounded-[32px]">
              <video
                ref={videoRef}
                className="block aspect-video w-full bg-black"
                poster="/pos/portada.jpg"
                preload="none"
                playsInline
                controls={started}
                aria-label={
                  es
                    ? "Video: el flujo completo de Audax POS, del pedido al corte de caja"
                    : "Video: the full Audax POS flow, from order to cash-out"
                }
              >
                <source src="/pos/audax-pos-flujo.mp4" type="video/mp4" />
              </video>

              {!started && (
                <button
                  type="button"
                  onClick={play}
                  className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/35 sm:gap-4 transition-colors hover:bg-black/25"
                  aria-label={es ? "Ver el video" : "Watch the video"}
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange text-white shadow-[0_8px_30px_-6px_rgba(255,107,41,0.7)] transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20">
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  </span>
                  <span className="rounded-full border border-line bg-ink/70 px-3 py-1 text-xs font-medium text-fg backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-sm">
                    {es ? "Ver el flujo completo · 2 min" : "Watch the full flow · 2 min"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Funciones */}
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <RevealItem key={f.title.es}>
                {/* En celular: ícono al lado del texto (más compacto); desde sm: ícono arriba */}
                <div className="flex h-full gap-4 rounded-3xl border border-line bg-ink-3 p-5 sm:block sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-soft text-orange">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold sm:mt-5">{f.title[lang]}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-dim sm:mt-2">
                      {f.desc[lang]}
                    </p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Demo */}
        <Reveal className="mt-10">
          <div className="flex flex-col items-center gap-3 text-center">
            <Button href={whatsapp} external size="lg" className="w-full sm:w-auto">
              <MessageCircle className="h-5 w-5" />
              {es ? "Pide una demo" : "Request a demo"}
            </Button>
            <p className="text-sm text-fg-dim">
              {es
                ? "Escríbenos y te lo enseñamos con un restaurante de prueba."
                : "Message us and we'll show it to you with a sample restaurant."}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
