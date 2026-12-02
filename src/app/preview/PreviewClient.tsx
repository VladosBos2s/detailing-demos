"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { DEFAULT_PACKAGES, type AccentTheme, type StudioConfig } from "@/data/studios";
import DetailingStudioLanding from "@/components/DetailingStudioLanding";

const VALID_ACCENTS: AccentTheme[] = ["amber", "red", "cyan", "emerald"];

export default function PreviewClient() {
  const sp = useSearchParams();

  const studio = useMemo<StudioConfig>(() => {
    const name = sp.get("name")?.trim() || "Premium Auto Detailing";
    const city = sp.get("city")?.trim() || "Polska";
    const address = sp.get("address")?.trim() || `${city}, Centrum`;
    const phoneDisplay = sp.get("phone")?.trim() || "+48 500 600 700";
    const phoneClean = phoneDisplay.replace(/\s+/g, "");
    const owner = sp.get("owner")?.trim() || undefined;
    const rawAccent = (sp.get("accent")?.trim() || "amber") as AccentTheme;
    const accent: AccentTheme = VALID_ACCENTS.includes(rawAccent) ? rawAccent : "amber";

    return {
      slug: "preview",
      name,
      shortName: name.split(" ").slice(0, 2).join(" "),
      ownerGreeting: owner,
      city,
      address,
      phoneDisplay,
      phoneClean,
      hours: "Pon–Pt: 08:00–18:00 • Sob: 09:00–14:00",
      rating: "5.0",
      reviewsCount: 55,
      accent,
      heroBadge: `${city} • Profesjonalne Studio Detailingu`,
      heroTitle: "Salonowy blask i trwała ochrona Twojego auta.",
      heroSubtitle: `Sprawdź orientacyjny koszt usług w ${name} (${city}) w 30 sekund — wybierz gabaryt pojazdu poniżej i zapytaj o najbliższy wolny termin prosto z telefonu.`,
      mapsQuery: encodeURIComponent(`${name} ${address}`),
      packages: DEFAULT_PACKAGES,
      reviews: [
        {
          author: "Piotr M.",
          car: "BMW Serii 3",
          text: `Świetna robota! Lakier po korekcie wygląda jak nowy z salonu, a kontakt z ekipą ${name} na najwyższym poziomie.`,
        },
        {
          author: "Anna K.",
          car: "Audi Q5",
          text: "Wnętrze i tapicerka wyczyszczone perfekcyjnie, zero zacieków, pachnie świeżością. Szczerze polecam!",
        },
        {
          author: "Dawid L.",
          car: "Mercedes GLC",
          text: "Powłoka ceramiczna położona wzorowo — mycie auta zajmuje teraz 5 minut na bezdotyku.",
        },
      ],
    };
  }, [sp]);

  return <DetailingStudioLanding studio={studio} />;
}
