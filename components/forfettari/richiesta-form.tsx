"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { sendRichiestaForfettari, type RichiestaState } from "@/app/forfettari/actions";
import { trackMetaEvent } from "@/lib/analytics/meta-pixel";

const fieldClass =
  "font-sans text-[15px] text-ink font-light px-[18px] py-3.5 border border-[#ddd6c8] bg-parchment outline-none focus:border-gold focus:bg-white transition-colors";
const labelClass = "text-[12px] tracking-[0.12em] uppercase text-muted";

export function RichiestaForm() {
  const [state, action, pending] = useActionState<RichiestaState, FormData>(
    sendRichiestaForfettari,
    undefined
  );

  useEffect(() => {
    if (state?.success) {
      trackMetaEvent("Lead");
    }
  }, [state?.success]);

  if (state?.success) {
    return (
      <div className="bg-[#f0f7f0] border border-gold px-6 py-4 text-[15px] text-ink max-w-[760px]">
        ✓ Grazie! Abbiamo ricevuto la tua richiesta: ti risponderemo entro 24
        ore con tutti i dettagli per aprire la Partita IVA o passare al nostro
        studio.
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-11 max-w-[760px]">
      <div className="flex flex-col gap-5">
        <span className={labelClass}>1 · I tuoi dati</span>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label className={labelClass} htmlFor="nome">
              Nome *
            </label>
            <input id="nome" name="nome" type="text" required placeholder="Mario" className={fieldClass} />
          </div>
          <div className="flex flex-col gap-2">
            <label className={labelClass} htmlFor="cognome">
              Cognome *
            </label>
            <input id="cognome" name="cognome" type="text" required placeholder="Rossi" className={fieldClass} />
          </div>
          <div className="flex flex-col gap-2">
            <label className={labelClass} htmlFor="email">
              Email *
            </label>
            <input id="email" name="email" type="email" required placeholder="mario@esempio.it" className={fieldClass} />
          </div>
          <div className="flex flex-col gap-2">
            <label className={labelClass} htmlFor="telefono">
              Telefono
            </label>
            <input id="telefono" name="telefono" type="tel" placeholder="333 1234567" className={fieldClass} />
          </div>
          <div className="md:col-span-2 flex flex-col gap-2">
            <label className={labelClass} htmlFor="attivita">
              Che attività svolgi (o vuoi avviare)?
            </label>
            <input
              id="attivita"
              name="attivita"
              type="text"
              placeholder="Es. grafico freelance, e-commerce, consulente..."
              className={fieldClass}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className={labelClass}>2 · Scrivici liberamente</span>
        <label htmlFor="messaggio" className="sr-only">
          Messaggio
        </label>
        <textarea
          id="messaggio"
          name="messaggio"
          rows={5}
          placeholder="Raccontaci la tua situazione: hai già la Partita IVA o devi aprirla, da quando lavori con questo regime, cosa vorresti sapere..."
          className={`${fieldClass} resize-none`}
        />
      </div>

      <label className="flex items-start gap-3 text-[13px] text-muted leading-relaxed">
        <input type="checkbox" name="consenso" required className="mt-1 shrink-0" />
        Ho letto la{" "}
        <Link href="/privacy" className="underline hover:text-ink">
          Privacy Policy
        </Link>{" "}
        e acconsento al trattamento dei miei dati per essere ricontattato.
      </label>

      {state?.error && <p className="text-[15px] text-red-700">{state.error}</p>}

      <div>
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-white text-[13px] font-medium tracking-[0.1em] uppercase px-10 py-4 hover:bg-gold hover:text-ink transition-colors disabled:opacity-50"
        >
          {pending ? "Invio in corso…" : "Richiedi informazioni"}
        </button>
      </div>
    </form>
  );
}
