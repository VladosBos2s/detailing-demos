"use client";

import React, { useMemo, useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  ShieldCheck,
  Sparkles,
  Check,
  Car,
  ChevronRight,
  MessageSquare,
  Send,
  SlidersHorizontal,
  Award,
} from "lucide-react";
import type { AccentTheme, StudioConfig } from "@/data/studios";

const BODY_TYPES = [
  { id: "small", label: "Miejskie / Hatchback", example: "np. Golf, Yaris, A3", multiplier: 1.0 },
  { id: "sedan", label: "Sedan / Kombi / Coupe", example: "np. BMW 3/5, A4/A6, Passat", multiplier: 1.15 },
  { id: "suv", label: "SUV / Limuzyna / Van", example: "np. Q5/Q7, X5, XC60, GLE", multiplier: 1.3 },
] as const;

const ADDONS = [
  { id: "glass", name: "Niewidzialna wycieraczka (wszystkie szyby)", price: 120 },
  { id: "leather", name: "Impregnacja skór / hydrofobizacja tkanin", price: 180 },
  { id: "ozone", name: "Ozonowanie wnętrza i odgrzybianie nawiewów", price: 90 },
  { id: "rims", name: "Powłoka ochronna na felgi (komplet)", price: 220 },
] as const;

const THEME_STYLES: Record<
  AccentTheme,
  {
    badge: string;
    btnPrimary: string;
    borderActive: string;
    textAccent: string;
    glow: string;
    ring: string;
  }
> = {
  amber: {
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    btnPrimary: "bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold shadow-lg shadow-amber-500/20",
    borderActive: "border-amber-500 bg-amber-500/10",
    textAccent: "text-amber-400",
    glow: "from-amber-500/20 via-amber-500/5 to-transparent",
    ring: "focus:ring-amber-500/40",
  },
  red: {
    badge: "bg-red-500/15 text-red-300 border-red-500/30",
    btnPrimary: "bg-red-600 hover:bg-red-500 text-white font-semibold shadow-lg shadow-red-600/25",
    borderActive: "border-red-500 bg-red-500/10",
    textAccent: "text-red-400",
    glow: "from-red-600/20 via-red-600/5 to-transparent",
    ring: "focus:ring-red-500/40",
  },
  cyan: {
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    btnPrimary: "bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold shadow-lg shadow-cyan-500/20",
    borderActive: "border-cyan-500 bg-cyan-500/10",
    textAccent: "text-cyan-400",
    glow: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    ring: "focus:ring-cyan-500/40",
  },
  emerald: {
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    btnPrimary: "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold shadow-lg shadow-emerald-500/20",
    borderActive: "border-emerald-500 bg-emerald-500/10",
    textAccent: "text-emerald-400",
    glow: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    ring: "focus:ring-emerald-500/40",
  },
};

export default function DetailingStudioLanding({ studio }: { studio: StudioConfig }) {
  const theme = THEME_STYLES[studio.accent] || THEME_STYLES.amber;

  const [bodyId, setBodyId] = useState<(typeof BODY_TYPES)[number]["id"]>("sedan");
  const [packageId, setPackageId] = useState<string>(studio.packages[2]?.id ?? studio.packages[0].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["glass"]);
  const [sliderPos, setSliderPos] = useState<number>(54);

  const [carModel, setCarModel] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [preferredDay, setPreferredDay] = useState("W tym tygodniu");
  const [submitted, setSubmitted] = useState(false);

  const activeBody = BODY_TYPES.find((b) => b.id === bodyId) ?? BODY_TYPES[1];
  const activePackage = studio.packages.find((p) => p.id === packageId) ?? studio.packages[0];

  const addonsTotal = useMemo(
    () =>
      ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((acc, item) => acc + item.price, 0),
    [selectedAddons]
  );

  const totalPrice = useMemo(() => {
    const base = Math.round((activePackage.basePrice * activeBody.multiplier) / 10) * 10;
    return base + addonsTotal;
  }, [activePackage, activeBody, addonsTotal]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const smsSummary = useMemo(() => {
    const addonNames = ADDONS.filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.name.split(" (")[0])
      .join(", ");
    const msg = `Dzień dobry (${studio.shortName}), proszę o wolny termin: ${activeBody.label}${
      carModel ? ` (${carModel})` : ""
    } — ${activePackage.name}${addonNames ? ` + ${addonNames}` : ""}. Wycena ze strony: ok. ${totalPrice} zł.`;
    return `sms:${studio.phoneClean}?body=${encodeURIComponent(msg)}`;
  }, [studio, activeBody, carModel, activePackage, selectedAddons, totalPrice]);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${studio.mapsQuery}`;

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-[#090a0d] text-zinc-100 pb-24 md:pb-8">
      {/* Ambient top glow */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b ${theme.glow}`}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090a0d]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-base font-bold tracking-tight sm:text-lg">
                {studio.name}
              </span>
            </div>
            <p className="truncate text-xs text-zinc-400">
              {studio.city} • {studio.address.split(",")[0]}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#wycena"
              className="hidden rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10 sm:inline-flex"
            >
              Kalkulator ceny
            </a>
            <a
              href={`tel:${studio.phoneClean}`}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm transition ${theme.btnPrimary}`}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Zadzwoń</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-6xl px-4 pt-8 pb-10 sm:pt-14 sm:pb-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${theme.badge}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {studio.heroBadge}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <strong>{studio.rating}/5.0</strong> ({studio.reviewsCount}+ opinii Google)
              </span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {studio.heroTitle}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {studio.heroSubtitle}
            </p>

            {studio.ownerGreeting && (
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                {studio.ownerGreeting} • Indywidualne podejście do każdego egzemplarza
              </p>
            )}

            {/* Mobile-first primary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#wycena"
                className={`inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm sm:text-base transition ${theme.btnPrimary}`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Wyceń swoje auto w 30 sekund</span>
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
              >
                <MapPin className="h-4 w-4 text-zinc-300" />
                <span>Nawiguj: {studio.address.split(",")[0]}</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="mt-7 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-5 text-xs text-zinc-300 sm:gap-4 sm:text-sm">
              <div className="flex items-start gap-2">
                <ShieldCheck className={`mt-0.5 h-4 w-4 shrink-0 ${theme.textAccent}`} />
                <span>Bezpieczna chemia pH-neutral</span>
              </div>
              <div className="flex items-start gap-2">
                <Award className={`mt-0.5 h-4 w-4 shrink-0 ${theme.textAccent}`} />
                <span>Gwarancja na powłoki ochronne</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className={`mt-0.5 h-4 w-4 shrink-0 ${theme.textAccent}`} />
                <span>Jasna cena przed zostawieniem auta</span>
              </div>
            </div>
          </div>

          {/* Interactive Before / After Paint Correction Showcase */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/80 p-4 shadow-2xl">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-zinc-200">
                  Symulacja korekty lakieru (Przesuń suwak)
                </span>
                <span className={theme.textAccent}>Przed / Po</span>
              </div>

              <div className="relative h-56 sm:h-64 w-full select-none overflow-hidden rounded-2xl border border-white/10">
                {/* AFTER Layer: Deep Mirror Gloss */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-4">
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-2xl"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.22),transparent_48%)]" />
                  <div className="relative flex justify-end">
                    <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      PO KOREKCIE & CERAMICE
                    </span>
                  </div>
                  <div className="relative text-right">
                    <p className="text-sm font-bold text-white">Głębia koloru & szklisty połysk</p>
                    <p className="text-[11px] text-zinc-300">Usunięte rysy • Efekt hydrofobowy 9H</p>
                  </div>
                </div>

                {/* BEFORE Layer: Dull Swirled Paintwork */}
                <div
                  className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white"
                  style={{ width: `${sliderPos}%` }}
                >
                  <div className="relative flex h-full w-full flex-col justify-between bg-zinc-700/90 p-4">
                    {/* Simulated swirl marks / oxidation */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-35"
                      style={{
                        backgroundImage:
                          "repeating-radial-gradient(circle at 35% 45%, rgba(255,255,255,0.38) 0px, rgba(255,255,255,0.04) 2px, transparent 5px)",
                      }}
                    />
                    <div>
                      <span className="rounded-full bg-zinc-900/80 border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-300">
                        PRZED (ZMATOWIENIA)
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-200">Rysy po szczotkach</p>
                      <p className="text-[11px] text-zinc-300">Szary, zmatowiony lakier i hologramy</p>
                    </div>
                  </div>
                </div>

                {/* Range overlay */}
                <input
                  type="range"
                  min={12}
                  max={88}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Porównanie lakieru przed i po korekcie"
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />

                {/* Visual Handle */}
                <div
                  className="pointer-events-none absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-zinc-950/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-lg"
                  style={{ left: `${sliderPos}%` }}
                >
                  ↔
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                <span>📍 {studio.address}</span>
                <a href={`tel:${studio.phoneClean}`} className={`font-semibold ${theme.textAccent}`}>
                  {studio.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 30-Second Quote Calculator */}
      <section id="wycena" className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <div className="rounded-3xl border border-white/10 bg-zinc-900/60 p-4 sm:p-8 shadow-2xl">
          <div className="mb-6">
            <span className={`text-xs font-bold uppercase tracking-wider ${theme.textAccent}`}>
              Interaktywny Cennik Online
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Oblicz orientacyjną wycenę dla Twojego auta
            </h2>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
              Wybierz wielkość nadwozia i pakiet — zobaczysz dokładny zakres prac, czas i koszt.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-6 lg:col-span-7">
              {/* Step 1: Car Size */}
              <div>
                <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  1. Wybierz gabaryt samochodu
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {BODY_TYPES.map((b) => {
                    const active = b.id === bodyId;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBodyId(b.id)}
                        className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition ${
                          active
                            ? theme.borderActive
                            : "border-white/10 bg-zinc-950/60 hover:border-white/25"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <Car className={`h-4 w-4 ${active ? theme.textAccent : "text-zinc-400"}`} />
                          {active && <Check className={`h-4 w-4 ${theme.textAccent}`} />}
                        </div>
                        <span className="mt-2 text-sm font-bold text-white">{b.label}</span>
                        <span className="mt-0.5 text-[11px] text-zinc-400">{b.example}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Main Package */}
              <div>
                <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  2. Wybierz główną usługę
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {studio.packages.map((pkg) => {
                    const active = pkg.id === packageId;
                    const scaledPrice =
                      Math.round((pkg.basePrice * activeBody.multiplier) / 10) * 10;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setPackageId(pkg.id)}
                        className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                          active
                            ? theme.borderActive
                            : "border-white/10 bg-zinc-950/60 hover:border-white/25"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-zinc-200">
                              {pkg.tag}
                            </span>
                            <span className="text-xs text-zinc-400">{pkg.duration}</span>
                          </div>
                          <h3 className="mt-2 text-sm font-bold text-white sm:text-base">
                            {pkg.name}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            {pkg.description}
                          </p>
                        </div>
                        <div className="mt-3 flex items-baseline justify-between border-t border-white/10 pt-2.5">
                          <span className="text-[11px] text-zinc-400">Cena dla nadwozia:</span>
                          <span className={`text-base font-extrabold ${theme.textAccent}`}>
                            od {scaledPrice} zł
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Add-ons */}
              <div>
                <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  3. Dodatki ochronne (opcjonalnie)
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                          checked
                            ? theme.borderActive
                            : "border-white/10 bg-zinc-950/50 hover:border-white/20"
                        }`}
                      >
                        <span className="pr-2 font-medium text-zinc-200">{addon.name}</span>
                        <span className="shrink-0 font-bold text-white">+{addon.price} zł</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Sticky Summary & Fast Booking */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-zinc-950 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-xs text-zinc-400">Szacunkowy koszt pakietu</span>
                    <div className="mt-0.5 text-3xl font-extrabold text-white">
                      {totalPrice} <span className="text-lg font-semibold text-zinc-400">zł</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-zinc-400">Czas realizacji</span>
                    <p className="mt-0.5 text-sm font-semibold text-zinc-200">
                      {activePackage.duration}
                    </p>
                  </div>
                </div>

                {/* Included checklist */}
                <div className="mt-4">
                  <p className="text-xs font-semibold text-zinc-300">W cenie wybranego pakietu:</p>
                  <ul className="mt-2 space-y-1.5">
                    {activePackage.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${theme.textAccent}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Reservation Form */}
                {!submitted ? (
                  <form onSubmit={handleLeadSubmit} className="mt-5 space-y-3 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold text-white">
                      Zapytaj o najbliższy wolny termin (oddzwonimy w 15 min):
                    </p>
                    <input
                      type="text"
                      placeholder="Marka i model auta (np. Audi A6)"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className={`w-full rounded-xl border border-white/15 bg-zinc-900 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:ring-2 ${theme.ring}`}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="tel"
                        required
                        placeholder="Twój nr telefonu *"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className={`w-full rounded-xl border border-white/15 bg-zinc-900 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:ring-2 ${theme.ring}`}
                      />
                      <select
                        value={preferredDay}
                        onChange={(e) => setPreferredDay(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2.5 text-xs text-white outline-none"
                      >
                        <option>W tym tygodniu</option>
                        <option>W przyszłym tygodniu</option>
                        <option>Jak najszybciej</option>
                        <option>Tylko sobota</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm transition ${theme.btnPrimary}`}
                    >
                      <Send className="h-4 w-4" />
                      <span>Wyślij zapytanie o termin</span>
                    </button>

                    <a
                      href={smsSummary}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Lub wyślij gotową wycenę SMS-em jednym kliknięciem</span>
                    </a>
                  </form>
                ) : (
                  <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
                    <p className="text-sm font-bold text-emerald-300">
                      Dziękujemy! Zapytanie zostało zapisane.
                    </p>
                    <p className="mt-1 text-xs text-zinc-300">
                      Skontaktujemy się pod numerem <strong>{clientPhone}</strong>, aby potwierdzić termin w{" "}
                      {studio.shortName}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-3 text-xs underline text-zinc-400 hover:text-white"
                    >
                      Zmień parametry wyceny
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${theme.textAccent}`}>
              Opinie kierowców z regionu ({studio.city})
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">Dlaczego klienci wracają do nas?</h2>
          </div>
          <span className="text-xs text-zinc-400">
            Średnia ocena Google Maps: <strong className="text-white">{studio.rating} / 5.0 ★</strong>
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {studio.reviews.map((rev) => (
            <div
              key={rev.author}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">“{rev.text}”</p>
              <div className="mt-4 border-t border-white/10 pt-3 text-xs">
                <p className="font-bold text-white">{rev.author}</p>
                <p className="text-zinc-400">{rev.car}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location & Contact Footer */}
      <footer className="mx-auto max-w-6xl px-4 pt-6 pb-10">
        <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-bold text-white">{studio.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Profesjonalna pielęgnacja samochodów osobowych, SUV-ów i aut klasy premium w miejscowości{" "}
                {studio.city}.
              </p>
            </div>
            <div className="space-y-2 text-xs text-zinc-300 sm:text-sm">
              <p className="flex items-center gap-2">
                <MapPin className={`h-4 w-4 shrink-0 ${theme.textAccent}`} />
                <span>{studio.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className={`h-4 w-4 shrink-0 ${theme.textAccent}`} />
                <span>{studio.hours}</span>
              </p>
            </div>
            <div className="flex flex-col justify-center gap-2.5">
              <a
                href={`tel:${studio.phoneClean}`}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm transition ${theme.btnPrimary}`}
              >
                <Phone className="h-4 w-4" />
                <span>Zadzwoń: {studio.phoneDisplay}</span>
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
              >
                <MapPin className="h-4 w-4" />
                <span>Otwórz trasę w Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar (Thumb Zone!) */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#090a0d]/95 p-3 backdrop-blur-lg md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-zinc-900 py-3 text-xs font-semibold text-zinc-100"
          >
            <MapPin className="h-4 w-4 text-zinc-300" />
            <span>Dojazd (Mapa)</span>
          </a>
          <a
            href={`tel:${studio.phoneClean}`}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-3 text-xs transition ${theme.btnPrimary}`}
          >
            <Phone className="h-4 w-4" />
            <span>Zadzwoń teraz</span>
          </a>
        </div>
      </div>
    </div>
  );
}
