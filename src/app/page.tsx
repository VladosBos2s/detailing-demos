"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { STUDIOS, type AccentTheme } from "@/data/studios";
import { ExternalLink, Copy, Check, Sparkles } from "lucide-react";

export default function DemoLauncherDashboard() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("+48 ");
  const [owner, setOwner] = useState("");
  const [accent, setAccent] = useState<AccentTheme>("amber");
  const [copied, setCopied] = useState(false);

  const previewHref = useMemo(() => {
    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (city.trim()) params.set("city", city.trim());
    if (address.trim()) params.set("address", address.trim());
    if (phone.trim()) params.set("phone", phone.trim());
    if (owner.trim()) params.set("owner", owner.trim());
    params.set("accent", accent);
    return `/preview?${params.toString()}`;
  }, [name, city, address, phone, owner, accent]);

  const copyFullLink = async () => {
    const fullUrl = `${window.location.origin}${previewHref}`;
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 text-zinc-100">
      <div className="mb-8 rounded-3xl border border-white/10 bg-zinc-900/70 p-6 sm:p-8">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          Panel Sprzedaży — Demo dla Studiów Detailingu
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Gotowe strony demo dla Twoich klientów
        </h1>
        <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
          Wysyłaj klientom bezpośredni link do ich dedykowanej podstrony (np.{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-amber-300">/lift-car</code> lub{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-amber-300">/zytnia</code>), a nie
          stronę główną tego panelu.
        </p>

        {/* Ready-made Studio Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {Object.values(STUDIOS).map((studio) => (
            <div
              key={studio.slug}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950 p-5"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {studio.city} • /{studio.slug}
                </span>
                <h2 className="mt-1 text-lg font-bold text-white">{studio.name}</h2>
                <p className="mt-1 text-xs text-zinc-400">{studio.address}</p>
                <p className="mt-0.5 text-xs text-zinc-400">Tel: {studio.phoneDisplay}</p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <Link
                  href={`/${studio.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
                >
                  <span>Otwórz demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instant 15-second Generator for ANY new Google Maps Detailing Lead */}
      <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white">
          Szybki generator dla kolejnego detailingu z Google Maps (bez kodowania!)
        </h2>
        <p className="mt-1 text-xs text-zinc-400">
          Wpisz dane nowego studia znalezionego na mapie — od razu dostaniesz spersonalizowany link
          z ich nazwą, miastem, telefonem i cennikiem.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Nazwa studia (np.shine-car Auto Detailing)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none"
          />
          <input
            type="text"
            placeholder="Miasto (np. Gdańsk)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none"
          />
          <input
            type="text"
            placeholder="Adres (np. ul. Grunwaldzka 15, Gdańsk)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none"
          />
          <input
            type="text"
            placeholder="Telefon (np. +48 600 700 800)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none"
          />
          <input
            type="text"
            placeholder="Opcjonalny podtytuł (np. Studio Piotra Nowaka)"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none"
          />
          <select
            value={accent}
            onChange={(e) => setAccent(e.target.value as AccentTheme)}
            className="rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-xs text-white outline-none"
          >
            <option value="amber">Kolor: Złoty / Bursztyn (Premium)</option>
            <option value="red">Kolor: Sportowa Czerwień</option>
            <option value="cyan">Kolor: Lodowy Błękit</option>
            <option value="emerald">Kolor: Szmaragd</option>
          </select>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href={previewHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-xs font-semibold text-white hover:bg-white/15"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Podgląd wygenerowanej strony</span>
          </Link>
          <button
            type="button"
            onClick={copyFullLink}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold text-zinc-950 hover:bg-amber-400"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Skopiowano link!" : "Kopiuj link dla klienta"}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
