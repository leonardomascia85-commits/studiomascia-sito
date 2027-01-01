export const REQUISITI = [
  "Ricavi o compensi entro 85.000 € annui",
  "Spese per lavoro accessorio, dipendenti e collaboratori entro 20.000 € annui",
  "Nessuna partecipazione contemporanea in società di persone, associazioni professionali o SRL trasparenti",
  "Reddito da lavoro dipendente nell'anno precedente non superiore a 35.000 €, salvo rapporto cessato",
] as const;

export const VANTAGGI = [
  {
    title: "Tassazione agevolata",
    text: "Imposta sostitutiva unica del 15% (5% per i primi 5 anni, se in possesso dei requisiti di start-up) in luogo di IRPEF, addizionali regionali/comunali e IRAP.",
  },
  {
    title: "Niente IVA da versare",
    text: "Nessuna liquidazione periodica né dichiarazione IVA: le fatture si emettono senza addebito d'imposta.",
  },
  {
    title: "Contabilità semplificata",
    text: "Obblighi contabili ridotti al minimo: solo conservazione delle fatture emesse e ricevute, nessun registro IVA o bilancio da tenere.",
  },
  {
    title: "Coefficiente di redditività",
    text: "L'imposta si calcola su una percentuale forfettaria del fatturato (dal 40% all'86% secondo il codice ATECO), non sull'utile reale: spese reali più basse del forfait restano comunque dedotte al coefficiente.",
  },
] as const;

export const COSA_INCLUDE = [
  {
    title: "Apertura Partita IVA",
    text: "Scelta del codice ATECO corretto, verifica dei requisiti di accesso e attivazione del regime, senza costi aggiuntivi di avvio.",
  },
  {
    title: "Collegamento al cassetto fiscale",
    text: "Accesso diretto al tuo cassetto fiscale tramite delega, per estrarre i dati fiscali e le fatture necessarie alla tua gestione, senza che tu debba raccogliere e inviarci nulla a mano.",
  },
  {
    title: "F24 e versamenti",
    text: "Calcolo e predisposizione di acconti, saldo e contributi previdenziali, con avviso prima di ogni scadenza.",
  },
  {
    title: "Dichiarazione dei redditi",
    text: "Modello Redditi PF annuale incluso nell'abbonamento, senza costi a sorpresa a fine anno.",
  },
  {
    title: "Consulenza continuativa",
    text: "Un commercialista vero a cui scrivere o telefonare per le domande operative, non un bot o un form automatico.",
  },
  {
    title: "Area riservata online",
    text: "Accesso con codice e password alla tua posizione: fatture emesse, fatture da emettere, ricavi, costi e stima delle imposte sempre aggiornati.",
  },
] as const;

export const OFFERTA = {
  prezzo: "30",
  unita: "mese + IVA",
  nota: "Nessun vincolo annuale: puoi disdire con un preavviso di 30 giorni.",
  incluso: [
    "Apertura Partita IVA (se non già aperta)",
    "Collegamento diretto al cassetto fiscale per l'estrazione dei dati",
    "F24 e versamenti contributivi",
    "Dichiarazione dei redditi annuale",
    "Consulenza continuativa via telefono ed email",
    "Accesso all'area riservata con dashboard personale",
  ],
} as const;

export const CONFRONTO_MERCATO = [
  { nome: "Studio Mascia", prezzo: "30 €/mese + IVA", nota: "Tutto incluso + area riservata con dashboard" },
  { nome: "Fiscozen", prezzo: "49,90 €/mese", nota: "Tutto incluso, nessuna area clienti con dashboard ricavi/costi" },
  { nome: "Quickfisco", prezzo: "~36,50 €/mese", nota: "Tutto incluso" },
  { nome: "Commercialista tradizionale", prezzo: "~60 €/mese (media)", nota: "Parcella classica, spesso senza servizi digitali" },
] as const;

export const PORTALE = {
  title: "La tua posizione fiscale, sempre a portata di mano",
  text: "Con un codice e una password accedi alla tua area riservata: trovi le fatture che hai emesso, quelle ancora da emettere, il riepilogo di ricavi e costi dell'anno e una stima chiara di quanto dovrai versare. Aggiorniamo noi i tuoi dati: niente software da imparare, niente fogli Excel da compilare.",
  nota: "I dati sono inseriti e verificati dallo studio: non è (ancora) un collegamento automatico e in tempo reale con il cassetto fiscale dell'Agenzia delle Entrate — l'integrazione diretta è nella nostra roadmap, non appena le API dell'Agenzia la renderanno tecnicamente possibile per tutti i servizi.",
} as const;

export const AREA_CLIENTI_URL = "https://area-clienti.studiomascia.com/accedi";

export const NORMATIVA_REFS = [
  {
    title: "Legge 23 dicembre 2014, n. 190 — Istituzione del regime forfettario",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2014-12-23;190",
  },
  {
    title: "Legge 29 dicembre 2022, n. 197 — Soglia 85.000 € e aliquota 5% per le nuove attività",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2022-12-29;197",
  },
  {
    title: "Agenzia delle Entrate — Regime forfettario, guida aggiornata",
    url: "https://www.agenziaentrate.gov.it/portale/web/guest/regime-forfetario",
  },
] as const;
