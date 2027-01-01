"use server";

import { getResendClient } from "@/lib/email/resend";
import { STUDIO_INFO } from "@/lib/content/studio-info";

export type RichiestaState = { success?: boolean; error?: string } | undefined;

export async function sendRichiestaForfettari(
  _prevState: RichiestaState,
  formData: FormData
): Promise<RichiestaState> {
  const nome = String(formData.get("nome") || "").trim();
  const cognome = String(formData.get("cognome") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const telefono = String(formData.get("telefono") || "").trim();
  const attivita = String(formData.get("attivita") || "").trim();
  const messaggio = String(formData.get("messaggio") || "").trim();
  const consenso = formData.get("consenso");

  if (!nome || !cognome || !email) {
    return { error: "Compila nome, cognome ed email." };
  }
  if (!consenso) {
    return { error: "Devi accettare il trattamento dei dati personali per procedere." };
  }

  try {
    const resend = getResendClient();
    const { error } = await resend.emails.send({
      from: `Sito Studio Mascia <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`,
      to: STUDIO_INFO.email,
      replyTo: email,
      subject: `Richiesta regime forfettario — ${nome} ${cognome}`,
      text: `Nuova richiesta dalla pagina Forfettari.\n\nNome: ${nome}\nCognome: ${cognome}\nEmail: ${email}\nTelefono: ${telefono || "-"}\nAttività/settore: ${attivita || "-"}\n\nMessaggio:\n${messaggio || "-"}`,
    });

    if (error) {
      return {
        error: `Impossibile inviare la richiesta. Scrivici direttamente a ${STUDIO_INFO.email}.`,
      };
    }

    resend.emails
      .send({
        from: `Studio Mascia <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`,
        to: email,
        subject: "Abbiamo ricevuto la tua richiesta — Studio Mascia",
        text: `Ciao ${nome},\n\nabbiamo ricevuto la tua richiesta di informazioni sul regime forfettario: ti risponderemo entro 24 ore con tutti i dettagli.\n\nA presto,\nStudio Mascia\n${STUDIO_INFO.address} · ${STUDIO_INFO.city}\n${STUDIO_INFO.email}`,
      })
      .catch(() => {});
  } catch {
    return {
      error: `Impossibile inviare la richiesta. Scrivici direttamente a ${STUDIO_INFO.email}.`,
    };
  }

  return { success: true };
}
