import { AlertTriangle, ArrowRight, Check, ExternalLink, FileCheck, LogIn } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RichiestaForm } from "@/components/forfettari/richiesta-form";
import { buildMetadata } from "@/lib/seo";
import {
  REQUISITI,
  VANTAGGI,
  COSA_INCLUDE,
  OFFERTA,
  CONFRONTO_MERCATO,
  PORTALE,
  AREA_CLIENTI_URL,
  NORMATIVA_REFS,
} from "@/lib/content/forfettari";

export const metadata = buildMetadata({
  title: "Regime Forfettario — Commercialista Online",
  description:
    "Apertura Partita IVA, fatturazione elettronica, dichiarazione dei redditi e consulenza continuativa per chi lavora in regime forfettario. 30€/mese + IVA, con area riservata per fatture, ricavi e tasse.",
  path: "/forfettari",
});

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Chi può aprire la Partita IVA in regime forfettario?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Chi rispetta questi requisiti: ${REQUISITI.join("; ")}.`,
      },
    },
    {
      "@type": "Question",
      name: "Quanto costa il servizio per i forfettari?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `${OFFERTA.prezzo} €/${OFFERTA.unita}, tutto incluso: ${OFFERTA.incluso.join(", ")}.`,
      },
    },
    {
      "@type": "Question",
      name: "Cosa posso vedere nell'area riservata?",
      acceptedAnswer: { "@type": "Answer", text: PORTALE.text },
    },
  ],
};

export default function ForfettariPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      {/* HERO */}
      <section className="bg-ink px-6 py-16 md:px-[60px] md:py-24 grid md:grid-cols-2 gap-10 md:gap-20 items-end">
        <div>
          <Eyebrow>Regime Forfettario</Eyebrow>
          <h1 className="font-serif text-[38px] md:text-[56px] font-light text-white leading-[1.1] tracking-tight">
            Partita IVA forfettaria,
            <br />
            <em className="text-gold">gestita senza pensieri.</em>
          </h1>
        </div>
        <p className="text-[15px] leading-relaxed text-white/55 border-l-2 border-gold/30 pl-6 font-light">
          Apertura Partita IVA, fatturazione elettronica, F24 e dichiarazione
          dei redditi inclusi in un unico abbonamento mensile. In più, un&apos;area
          riservata dove vedi sempre la tua posizione: fatture, ricavi, costi
          e tasse.
        </p>
      </section>

      {/* CTA IN EVIDENZA */}
      <a
        href="#richiesta"
        className="group flex flex-col sm:flex-row items-center justify-between gap-6 bg-gold px-6 py-8 md:px-[60px] hover:bg-[#d4b06a] transition-colors"
      >
        <div className="flex items-center gap-4 text-center sm:text-left">
          <FileCheck size={28} className="text-ink shrink-0 hidden sm:block" />
          <div>
            <p className="font-serif text-xl md:text-2xl font-medium text-ink">
              {OFFERTA.prezzo} €/{OFFERTA.unita} — tutto incluso.
            </p>
            <p className="text-[13px] text-ink/70 mt-1">{OFFERTA.nota}</p>
          </div>
        </div>
        <span className="flex items-center gap-2 bg-ink text-white text-[13px] font-medium tracking-[0.1em] uppercase px-8 py-4 whitespace-nowrap shrink-0 group-hover:bg-ink/90">
          Richiedi informazioni
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </a>

      {/* REQUISITI E VANTAGGI */}
      <section className="px-6 py-20 md:px-[60px] md:py-28">
        <Eyebrow>Come funziona</Eyebrow>
        <h2 className="font-serif text-4xl md:text-[42px] font-light text-ink leading-tight mb-10">
          Chi può accedere al regime forfettario
        </h2>
        <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-1 mb-16 max-w-3xl">
          {REQUISITI.map((r) => (
            <li key={r} className="flex items-start gap-3 text-base text-[#3a3020] py-3 border-b border-line">
              <span className="w-4 h-px bg-gold mt-3 shrink-0" />
              {r}
            </li>
          ))}
        </ul>

        <h3 className="font-serif text-2xl font-medium text-ink mb-8">
          I vantaggi del regime
        </h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {VANTAGGI.map((v) => (
            <div key={v.title} className="bg-parchment border-l-2 border-gold px-6 py-5">
              <h4 className="font-serif text-lg font-medium text-ink mb-2">{v.title}</h4>
              <p className="text-[14px] text-muted leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COSA INCLUDE IL SERVIZIO */}
      <section className="bg-parchment px-6 py-20 md:px-[60px] md:py-28">
        <Eyebrow>Il servizio</Eyebrow>
        <h2 className="font-serif text-4xl md:text-[42px] font-light text-ink leading-tight mb-14">
          Cosa include l&apos;abbonamento
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {COSA_INCLUDE.map((c) => (
            <div key={c.title} className="bg-white border-t-4 border-gold px-8 py-10">
              <h3 className="font-serif text-lg font-medium text-ink mb-3">{c.title}</h3>
              <p className="text-[14px] text-muted leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PREZZO / OFFERTA */}
      <section className="bg-ink px-6 py-20 md:px-[60px] md:py-28">
        <Eyebrow>L&apos;offerta</Eyebrow>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-serif text-4xl md:text-[42px] font-light text-white leading-tight mb-6">
              Un prezzo chiaro,
              <br />
              <em className="text-gold">senza sorprese a fine anno.</em>
            </h2>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-serif text-6xl md:text-7xl font-light text-gold">
                {OFFERTA.prezzo}€
              </span>
              <span className="text-[15px] text-white/55">/{OFFERTA.unita}</span>
            </div>
            <p className="text-[14px] text-white/50">{OFFERTA.nota}</p>
          </div>
          <div className="bg-white/5 border border-gold/20 px-8 py-10">
            <h3 className="text-[12px] tracking-[0.12em] uppercase text-gold mb-5">
              Tutto incluso
            </h3>
            <ul className="flex flex-col gap-3">
              {OFFERTA.incluso.map((i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] text-white/80 leading-snug">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CONFRONTO MERCATO */}
        <div className="mt-20 max-w-3xl">
          <h3 className="font-serif text-xl font-medium text-white mb-6">
            Come ci posizioniamo
          </h3>
          <div className="flex flex-col">
            {CONFRONTO_MERCATO.map((r, i) => (
              <div
                key={r.nome}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 ${
                  i === 0 ? "border-y-2 border-gold" : "border-b border-white/10"
                } px-4`}
              >
                <span className={`font-serif text-base ${i === 0 ? "text-gold font-medium" : "text-white/70"}`}>
                  {r.nome}
                </span>
                <span className={`text-[14px] ${i === 0 ? "text-gold" : "text-white/60"}`}>{r.prezzo}</span>
                <span className="text-[12px] text-white/40 sm:max-w-[260px] sm:text-right">{r.nota}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTALE CLIENTI */}
      <section className="bg-cream px-6 py-20 md:px-[60px] md:py-28">
        <Eyebrow>La differenza Studio Mascia</Eyebrow>
        <h2 className="font-serif text-4xl md:text-[42px] font-light text-ink leading-tight mb-8 max-w-2xl">
          {PORTALE.title}
        </h2>
        <p className="text-[16px] text-[#3a3020] leading-relaxed font-light max-w-2xl mb-8">
          {PORTALE.text}
        </p>
        <div className="flex items-start gap-3 bg-gold/10 border border-gold/30 px-5 py-4 max-w-2xl">
          <AlertTriangle size={18} className="text-gold shrink-0 mt-0.5" />
          <p className="text-[13px] text-[#7a5c1e] leading-relaxed">{PORTALE.nota}</p>
        </div>
      </section>

      {/* ACCESSO AREA RISERVATA */}
      <section className="bg-gold px-6 py-10 md:px-[60px] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h2 className="font-serif text-2xl font-medium text-ink mb-2">
            Sei già nostro cliente?
          </h2>
          <p className="text-[15px] text-ink/70 leading-relaxed">
            Accedi alla tua area riservata per vedere fatture, ricavi, costi e
            la stima delle imposte.
          </p>
        </div>
        <a
          href={AREA_CLIENTI_URL}
          className="flex items-center gap-2 bg-ink text-white text-[13px] font-medium tracking-[0.1em] uppercase px-8 py-4 whitespace-nowrap hover:bg-ink/90 shrink-0"
        >
          <LogIn size={15} /> Accedi all&apos;Area Clienti
        </a>
      </section>

      {/* NORMATIVA */}
      <section className="px-6 py-20 md:px-[60px] md:py-28">
        <Eyebrow>Riferimenti normativi</Eyebrow>
        <div className="flex flex-col gap-2 max-w-2xl">
          {NORMATIVA_REFS.map((n) => (
            <a
              key={n.title}
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 text-[14px] text-[#3a3020] py-4 border-b border-line hover:text-gold"
            >
              {n.title}
              <ExternalLink size={14} className="shrink-0 text-muted" />
            </a>
          ))}
        </div>
      </section>

      {/* RICHIESTA INFORMAZIONI */}
      <section id="richiesta" className="bg-ink px-6 py-20 md:px-[60px] md:py-28 scroll-mt-[70px] border-t-4 border-gold">
        <Eyebrow>Passa al nostro studio</Eyebrow>
        <h2 className="font-serif text-4xl md:text-[48px] font-light text-white leading-tight mb-4 max-w-2xl">
          Raccontaci la tua attività,
          <br />
          <em className="text-gold">ti rispondiamo in 24 ore.</em>
        </h2>
        <p className="text-[16px] text-white/60 leading-relaxed max-w-2xl mb-14 font-light">
          Che tu debba ancora aprire la Partita IVA o voglia solo cambiare
          commercialista, compila il modulo: ti spieghiamo come funziona il
          passaggio e quando puoi iniziare a usare la tua area riservata.
        </p>
        <div className="bg-white px-6 py-10 md:px-12 md:py-14 shadow-[0_0_0_1px_rgba(196,160,90,0.3)]">
          <RichiestaForm />
        </div>
      </section>
    </>
  );
}
