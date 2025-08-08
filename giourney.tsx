import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bike, Mountain, Compass, MapPin, Mail, Globe2, Clock, Plane, MessageSquare, Instagram, Youtube } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ---------------- i18n ----------------
const translations = {
  en: {
    brandTag: "Giourney — expeditions where the map fades",
    subhero: "Guided by Giovanni Valentini — bikepacking and trekking in places most people skip. Trips in English; Spanish and Italian available.",
    nav: { trips: "Trips", dest: "Destinations", about: "About", journal: "Journal", maps: "Maps & GPX", contact: "Contact" },
    ctaExplore: "Explore Trips",
    ctaHow: "How I Guide",
    services: [
      { title: "Custom Itineraries", desc: "Routes tailored to season, fitness, and curiosity — open to all kinds of travellers." },
      { title: "Local Fixers", desc: "Permits, transport, and trustworthy hosts in places guidebooks skip." },
      { title: "Expedition Logistics", desc: "Bike boxes, satcom check-ins, resupply drops, and risk planning." },
      { title: "Small Groups Only", desc: "4–8 travelers max for flexibility, safety, and real connections." },
    ],
    featured: "Featured Expeditions",
    customRoute: "Request a custom route",
    why: "Why off‑the‑beaten path?",
    points: [
      "Fewer footprints: flexible permits & seasonal windows reduce impact.",
      "Real contact: homestays, yurt camps, and local fixers — not crowds.",
      "Challenge with purpose: routes picked for story, geology, and culture.",
      "Safety mindset: robust risk planning and satellite check‑ins.",
    ],
    journal: "Journal & Route Notes",
    askGpx: "Ask for GPX files",
    mapsTitle: "Maps & GPX",
    komootLabel: "Komoot tour embed (sample)",
    gpxLabel: "Download sample GPX",
    contactTitle: "Plan your expedition",
    contactLead: "Tell me dates, region, group size, and experience. I’ll reply within 48 hours.",
    form: { name: "Name", email: "Email", dest: "Destination(s) of interest", details: "Dates, group size, experience, goals", send: "Send enquiry", sla: "Reply within 48h" },
    footer: (y: number) => `© ${y} Giourney — Giovanni Valentini`,
    languages: "English / Español / Italiano",
  },
  es: {
    brandTag: "Giourney — expediciones donde el mapa se desvanece",
    subhero: "Guiado por Giovanni Valentini — bikepacking y trekking en lugares que pocos visitan. Viajes en inglés; también en español e italiano.",
    nav: { trips: "Viajes", dest: "Destinos", about: "Sobre mí", journal: "Diario", maps: "Mapas y GPX", contact: "Contacto" },
    ctaExplore: "Explorar viajes",
    ctaHow: "Cómo guío",
    services: [
      { title: "Itinerarios a medida", desc: "Rutas adaptadas a temporada, forma física y curiosidad — abiertos a todo tipo de viajeros." },
      { title: "Fixers locales", desc: "Permisos, transporte y anfitriones fiables en lugares sin masificar." },
      { title: "Logística de expedición", desc: "Cajas de bici, check‑ins por satélite, reabastecimiento y gestión de riesgos." },
      { title: "Grupos pequeños", desc: "Máx. 4–8 viajeros para flexibilidad, seguridad y conexiones reales." },
    ],
    featured: "Expediciones destacadas",
    customRoute: "Solicita una ruta a medida",
    why: "¿Por qué fuera de ruta?",
    points: [
      "Menor impacto: permisos flexibles y ventanas estacionales.",
      "Contacto real: homestays, campamentos de yurtas y fixers locales.",
      "Desafío con propósito: rutas por su historia, geología y cultura.",
      "Seguridad: planificación sólida y check‑ins por satélite.",
    ],
    journal: "Diario y notas de ruta",
    askGpx: "Pide archivos GPX",
    mapsTitle: "Mapas y GPX",
    komootLabel: "Embed de Komoot (ejemplo)",
    gpxLabel: "Descargar GPX de ejemplo",
    contactTitle: "Planifica tu expedición",
    contactLead: "Cuéntame fechas, región, tamaño del grupo y experiencia. Respondo en 48 h.",
    form: { name: "Nombre", email: "Correo", dest: "Destino(s) de interés", details: "Fechas, grupo, experiencia, objetivos", send: "Enviar consulta", sla: "Respuesta en 48 h" },
    footer: (y: number) => `© ${y} Giourney — Giovanni Valentini`,
    languages: "Español / English / Italiano",
  },
  it: {
    brandTag: "Giourney — spedizioni dove la mappa svanisce",
    subhero: "Guidato da Giovanni Valentini — bikepacking e trekking in luoghi poco battuti. Viaggi in inglese; parlo anche spagnolo e italiano.",
    nav: { trips: "Viaggi", dest: "Destinazioni", about: "Chi sono", journal: "Diario", maps: "Mappe & GPX", contact: "Contatti" },
    ctaExplore: "Scopri i viaggi",
    ctaHow: "Come guido",
    services: [
      { title: "Itinerari su misura", desc: "Percorsi su stagione, forma e curiosità — aperti a tutti i viaggiatori." },
      { title: "Fixer locali", desc: "Permessi, trasporti e ospiti fidati in luoghi fuori dai radar." },
      { title: "Logistica di spedizione", desc: "Scatole bici, check‑in satellitari, rifornimenti e gestione rischi." },
      { title: "Solo piccoli gruppi", desc: "4–8 persone max per flessibilità, sicurezza e relazioni autentiche." },
    ],
    featured: "Spedizioni in evidenza",
    customRoute: "Richiedi un itinerario su misura",
    why: "Perché fuori dalle rotte?",
    points: [
      "Meno impatto: permessi flessibili e stagionalità.",
      "Vero contatto: homestay, yurte e fixer locali.",
      "Sfida con senso: percorsi scelti per storia, geologia e cultura.",
      "Sicurezza: pianificazione solida e check‑in satellitari.",
    ],
    journal: "Diario e note di percorso",
    askGpx: "Richiedi file GPX",
    mapsTitle: "Mappe & GPX",
    komootLabel: "Embed Komoot (esempio)",
    gpxLabel: "Scarica GPX di esempio",
    contactTitle: "Pianifica la tua spedizione",
    contactLead: "Dimmi date, regione, dimensione gruppo ed esperienza. Rispondo entro 48 ore.",
    form: { name: "Nome", email: "Email", dest: "Destinazioni di interesse", details: "Date, gruppo, esperienza, obiettivi", send: "Invia richiesta", sla: "Risposta entro 48h" },
    footer: (y: number) => `© ${y} Giourney — Giovanni Valentini`,
    languages: "Italiano / English / Español",
  },
};

const trips = [
  { title: "Bikepacking — Iceland Highlands", region: "Iceland", blurb: "Lava fields, river fords, and remote huts across the Sprengisandur desert.", tags: ["Bikepacking", "Highlands", "Camping"], img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1600&auto=format&fit=crop" },
  { title: "Bikepacking — Carretera Austral", region: "Patagonia (Chile/Argentina)", blurb: "Glacier-fed lakes, ferry crossings, and lenga forests on gravel heaven.", tags: ["Bikepacking", "Patagonia", "Gravel"], img: "https://images.unsplash.com/photo-1495748191252-1f54cc229c76?q=80&w=1600&auto=format&fit=crop" },
  { title: "Bikepacking — Karakoram Highway", region: "Pakistan/China", blurb: "High-altitude passes, Hunza hospitality, and the world’s giants overhead.", tags: ["Bikepacking", "High Altitude", "Cultural"], img: "https://images.unsplash.com/photo-1500043357865-c6b8827edf61?q=80&w=1600&auto=format&fit=crop" },
  { title: "Bikepacking — Pamir Highway", region: "Tajikistan/Kyrgyzstan", blurb: "Wind-carved plateaus, Pamiri villages, and endless horizons.", tags: ["Bikepacking", "Expedition", "Remote"], img: "https://images.unsplash.com/photo-1516939884455-1445c8652f83?q=80&w=1600&auto=format&fit=crop" },
  { title: "Trekking — Tien Shan Traverse", region: "Kyrgyzstan", blurb: "Yurts, alpine lakes, and horse-supported crossings on shepherd trails.", tags: ["Trekking", "Tien Shan", "Yurtstays"], img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop" },
  { title: "Trekking — Svaneti Ridgeway", region: "Georgia", blurb: "Svan watchtowers, glacier tongues, and wildflower meadows.", tags: ["Trekking", "Caucasus", "Culture"], img: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1600&auto=format&fit=crop" },
  { title: "Trekking — Peaks of the Balkans", region: "Albania/Kosovo/Montenegro", blurb: "Karst ridgelines, border crossings, and homestays in alpine valleys.", tags: ["Trekking", "Balkans", "Homestays"], img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop" },
];

const navFor = (t: any) => ([
  { label: t.nav.trips, href: "#trips" },
  { label: t.nav.dest, href: "#destinations" },
  { label: t.nav.about, href: "#about" },
  { label: t.nav.journal, href: "#journal" },
  { label: t.nav.maps, href: "#maps" },
  { label: t.nav.contact, href: "#contact" },
]);

export default function GiourneySite() {
  const [lang, setLang] = useState<keyof typeof translations>("en");
  const t = useMemo(() => translations[lang], [lang]);

  // ------- CONFIG: Set your real email + social links here -------
  const CONTACT_EMAIL = "giovanni@giourney.com"; // TODO: replace with your real email
  const INSTAGRAM_URL = "https://instagram.com/giourney"; // TODO
  const YOUTUBE_URL = "https://youtube.com/@giourney"; // TODO
  const FORMSPREE_ACTION = ""; // Optional: set to your Formspree endpoint to enable POST
  // ---------------------------------------------------------------

  const nav = navFor(t);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());

    if (FORMSPREE_ACTION) {
      fetch(FORMSPREE_ACTION, { method: "POST", headers: { "Accept": "application/json" }, body: fd })
        .then(() => alert("Thanks! I’ll get back to you within 48h."))
        .catch(() => alert("Submission error. Please email me instead."));
    } else {
      // Mailto fallback
      const subject = encodeURIComponent("Trip Enquiry — Giourney");
      const body = encodeURIComponent(
        `Name: ${data.name || ""}
Email: ${data.email || ""}
Destinations: ${data.dest || ""}
Details: ${data.details || ""}`
      );
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight text-lg">Giourney</a>
          <nav className="hidden md:flex gap-6 items-center text-sm">
            {nav.map((n) => (
              <a key={n.label} href={n.href} className="hover:text-zinc-700">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <select
              aria-label="language selector"
              className="border rounded-xl px-2 py-1 text-sm"
              value={lang}
              onChange={(e) => setLang(e.target.value as any)}
            >
              <option value="en">EN</option>
              <option value="es">ES</option>
              <option value="it">IT</option>
            </select>
            <Button asChild className="rounded-2xl">
              <a href="#contact"><Plane className="w-4 h-4 mr-2"/>{t.ctaExplore}</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1520972792064-786a56bc5d05?q=80&w=2400&auto=format&fit=crop" 
            alt="Remote gravel road through volcanic highlands"
            className="w-full h-full object-cover opacity-70"/>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-32">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-semibold tracking-tight text-white drop-shadow">
            {t.brandTag}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="mt-4 max-w-2xl text-white/90 text-lg">
            {t.subhero}
          </motion.p>
          <div className="mt-6 flex gap-3">
            <Button asChild className="rounded-2xl"><a href="#trips"><Compass className="w-4 h-4 mr-2"/>{t.ctaExplore}</a></Button>
            <Button asChild variant="outline" className="rounded-2xl"><a href="#about"><MessageSquare className="w-4 h-4 mr-2"/>{t.ctaHow}</a></Button>
          </div>
        </div>
      </section>

      {/* Services / About */}
      <section className="max-w-6xl mx-auto px-4 py-16" id="about">
        <div className="mb-6"><p className="text-zinc-700">I welcome all kinds of travellers — solo, friends, families, and mixed levels. Trips are run in English; Español e Italiano también disponibles.</p></div>
        <div className="grid md:grid-cols-4 gap-4">
          {t.services.map((s) => (
            <Card key={s.title} className="rounded-2xl"><CardContent className="p-5"><div className="flex items-start gap-3"><div className="p-2 rounded-xl bg-zinc-100"><Compass className="w-6 h-6"/></div><div><h3 className="font-medium">{s.title}</h3><p className="text-sm text-zinc-600">{s.desc}</p></div></div></CardContent></Card>
          ))}
        </div>
      </section>

      {/* Featured Trips */}
      <section id="trips" className="bg-white border-y border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.featured}</h2>
            <a href="#contact" className="text-sm underline">{t.customRoute}</a>
          </div>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {trips.map((tr) => (
              <Card key={tr.title} className="overflow-hidden rounded-2xl">
                <div className="h-48 w-full overflow-hidden"><img src={tr.img} alt={tr.title} className="w-full h-full object-cover"/></div>
                <CardContent className="p-5">
                  <div className="text-xs uppercase tracking-wide text-zinc-500">{tr.region}</div>
                  <h3 className="mt-1 font-medium">{tr.title}</h3>
                  <p className="text-sm text-zinc-600 mt-1">{tr.blurb}</p>
                  <div className="mt-3 flex flex-wrap gap-2">{tr.tags.map((tag) => (<span key={tag} className="text-xs bg-zinc-100 rounded-full px-2 py-0.5">{tag}</span>))}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations philosophy */}
      <section id="destinations" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.why}</h2>
            <ul className="mt-4 space-y-3 text-zinc-700">{t.points.map((p, i) => (<li key={i}>• {p}</li>))}</ul>
          </div>
          <div className="rounded-2xl overflow-hidden border border-zinc-200">
            <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1600&auto=format&fit=crop" alt="High plateau trail with distant peaks" className="w-full h-full object-cover"/>
          </div>
        </div>
      </section>

      {/* Journal preview */}
      <section id="journal" className="bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.journal}</h2>
            <a href="#maps" className="text-sm underline">{t.askGpx}</a>
          </div>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {[1,2,3].map((i) => (
              <Card key={i} className="rounded-2xl overflow-hidden"><CardContent className="p-5"><div className="text-xs uppercase tracking-wide text-zinc-500">Field Notes</div><h3 className="mt-1 font-medium">Sample post title {i}</h3><p className="text-sm text-zinc-600 mt-1">Short teaser for a story, gear insight, or route update. Replace with your writing.</p><a href="#" className="text-sm underline mt-3 inline-block">Read more</a></CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      {/* Maps & GPX */}
      <section id="maps" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.mapsTitle}</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <Card className="rounded-2xl overflow-hidden"><CardContent className="p-0">
            <div className="p-4 text-sm text-zinc-600">{t.komootLabel}</div>
            {/* Replace the 'tour' id with your own Komoot tour id */}
            <iframe title="Komoot tour" src="https://www.komoot.com/tour/12615730/embed" style={{border:0}} className="w-full h-[420px]" loading="lazy" />
          </CardContent></Card>

          <Card className="rounded-2xl overflow-hidden"><CardContent className="p-5">
            <div className="text-sm text-zinc-600">{t.gpxLabel}</div>
            <div className="mt-3 flex items-center gap-3">
              <Button asChild variant="outline" className="rounded-2xl"><a href="/routes/sample.gpx" download>GPX</a></Button>
              <Button asChild className="rounded-2xl"><a href="#contact">{t.customRoute}</a></Button>
            </div>
            <p className="text-xs text-zinc-500 mt-3">Add your own files under <code>/public/routes</code> and link them here.</p>
          </CardContent></Card>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl p-6 border border-zinc-200">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{t.contactTitle}</h2>
          <p className="text-zinc-600 mt-2">{t.contactLead}</p>
          <form onSubmit={handleSubmit} className="mt-6 grid md:grid-cols-2 gap-4">
            <input name="name" className="border rounded-xl px-3 py-2" placeholder={t.form.name} required/>
            <input name="email" className="border rounded-xl px-3 py-2" placeholder={t.form.email} type="email" required/>
            <input name="dest" className="border rounded-xl px-3 py-2 md:col-span-2" placeholder={t.form.dest}/>
            <textarea name="details" className="border rounded-xl px-3 py-2 md:col-span-2" rows={4} placeholder={t.form.details}/>
            <div className="md:col-span-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-zinc-600"><Clock className="w-4 h-4"/> {t.form.sla}</div>
              <Button className="rounded-2xl" type="submit">{t.form.send}</Button>
            </div>
          </form>
          <div className="mt-4 text-sm text-zinc-600">Or email me directly: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-zinc-500">{translations[lang].footer(new Date().getFullYear())}</div>
          <div className="flex items-center gap-4 text-sm">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-center gap-1"><Instagram className="w-4 h-4"/> Instagram</a>
            <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="flex items-center gap-1"><Youtube className="w-4 h-4"/> YouTube</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-1"><Mail className="w-4 h-4"/> {CONTACT_EMAIL}</a>
            <div className="flex items-center gap-1"><Globe2 className="w-4 h-4"/> {t.languages}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
