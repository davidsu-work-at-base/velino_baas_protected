import React from "react";
import { ChevronDown } from "lucide-react";

const LOGO_URL =
  "https://media.base44.com/images/public/6af960cf90c89add7479aa49/98b2ad782_prot_velino.png";

export default function HeroLogo() {
  return (
    <section className="flex h-[100svh] min-h-[520px] w-full flex-col items-center justify-center bg-[hsl(var(--theme-background-background-2))] px-6">
      <img
        src={LOGO_URL}
        alt="Velino"
        className="max-h-[52vh] w-auto max-w-[86vw] object-contain"
      />
      <div className="mt-10 flex flex-col items-center gap-2 text-[hsl(var(--theme-muted-foreground-text-2))]">
        <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
          Scroll to manage your tasks
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}