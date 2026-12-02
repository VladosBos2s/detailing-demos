import React, { Suspense } from "react";
import PreviewClient from "./PreviewClient";

export default function PreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#090a0d] text-sm text-zinc-400">
          Ładowanie podglądu studia...
        </div>
      }
    >
      <PreviewClient />
    </Suspense>
  );
}
