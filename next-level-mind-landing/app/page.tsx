'use client'

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Star, ArrowRight, Shield, Clock, Users, Calendar, Phone, Mail, User, BadgeEuro, HelpCircle, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const NEXT_COHORT_ISO = "2025-10-01T09:00:00+02:00"; // Modifica data/ora prossima edizione

function useCountdown(targetISO: string) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, expired: diff === 0 };
}

function useUTM() {
  const [utm, setUtm] = useState<Record<string, string>>({});
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref", "gclid", "fbclid"];
    const obj: Record<string, string> = {};
    keys.forEach((k) => {
      const v = params.get(k);
      if (v) obj[k] = v;
    });
    setUtm(obj);
  }, []);
  return utm;
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-xl bg-primary/10"><Icon className="h-5 w-5" /></div>
      <div>
        <div className="text-sm text-slate-500">{label}</div>
        <div className="font-semibold">{value}</div>
      </div>
    </div>
  );
}

export default function Page() {
  const { days, hours, minutes, seconds } = useCountdown(NEXT_COHORT_ISO);
  const utm = useUTM();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    note: "",
    cohort: "1 Ottobre 2025",
    gdpr: true,
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.name || !form.email || !form.gdpr) {
      setError("Per favore compila nome, email e accetta il consenso privacy.");
      return;
    }
    setLoading(true);
    try {
      const endpoint = "/api/lead"; // 👉 Sostituisci con il tuo webhook (Make/Zapier/Google Sheet ecc.)
      const payload = { ...form, ...utm, page: window.location.href, submittedAt: new Date().toISOString() };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Invio non riuscito");
      setSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setError("C'è stato un problema con l'invio. Riprova o scrivi a info@nextlevelmind.it");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-semibold">NEXT LEVEL MIND Academy</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#programma" className="hover:text-primary">Programma</a>
            <a href="#bonus" className="hover:text-primary">Bonus</a>
            <a href="#testimonianze" className="hover:text-primary">Testimonianze</a>
            <a href="#faq" className="hover:text-primary">FAQ</a>
          </div>
          <Button className="hidden md:inline-flex">
            Prenota il tuo posto
          </Button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-12 pb-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              NEXT LEVEL MIND: <span className="text-primary">la tua Academy di crescita</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Un percorso in 9 incontri mensili per sviluppare una vera mentalità imprenditoriale: disciplina, resilienza, leadership e risultati concreti.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Stat icon={Calendar} label="Prossima edizione" value="1 Ottobre 2025" />
              <Stat icon={Users} label="Posti disponibili" value="Limitati (piccolo gruppo)" />
              <Stat icon={Clock} label="Durata" value="9 mesi, 2h a incontro" />
            </div>
            <div className="mt-8 flex gap-3">
              <Button className="h-12 px-6 text-base" onClick={()=>document.getElementById('prenota')?.scrollIntoView({behavior:'smooth'})}>
                Prenota ora <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" className="h-12 px-6 text-base" onClick={()=>document.getElementById('programma')?.scrollIntoView({behavior:'smooth'})}>
                Scopri il programma
              </Button>
            </div>
            <p className="mt-3 text-sm text-slate-600 flex items-center gap-2">
              <Shield className="h-4 w-4" /> Garanzia soddisfatta o rimborsata entro 14 giorni dall'avvio.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="border-primary/20 shadow-xl" id="prenota">
              <CardHeader>
                <CardTitle>Prenota il tuo posto</CardTitle>
                <CardDescription>Compila il modulo: riceverai conferma e le istruzioni via email.</CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold flex items-center gap-2"><Star className="h-5 w-5"/> Richiesta inviata!</h3>
                    <p className="text-slate-600">Ti abbiamo inviato una mail con i prossimi passi. Se non la vedi, controlla nello spam o scrivimi su WhatsApp.</p>
                    <div className="text-sm text-slate-500">Prossima edizione: 1 Ottobre 2025 – posti limitati.</div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nome e cognome</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
                          <Input id="name" placeholder="Es. Valentina Marinoni" className="pl-9" value={form.name} onChange={(e)=>update("name", e.target.value)} />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
                          <Input id="email" type="email" placeholder="nome@email.it" className="pl-9" value={form.email} onChange={(e)=>update("email", e.target.value)} />
                        </div>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Telefono (facoltativo)</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
                          <Input id="phone" placeholder="Es. +39 333 1234567" className="pl-9" value={form.phone} onChange={(e)=>update("phone", e.target.value)} />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="cohort">Edizione</Label>
                        <Input id="cohort" value={form.cohort} onChange={(e)=>update("cohort", e.target.value)} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="note">Obiettivi o domande</Label>
                      <Textarea id="note" placeholder="Raccontami in 2 righe cosa ti aspetti dal percorso" value={form.note} onChange={(e)=>update("note", e.target.value)} />
                    </div>
                    <div className="flex items-center justify-between gap-3 rounded-xl border p-3">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium">Consenso privacy (GDPR)</div>
                        <p className="text-xs text-slate-500">Acconsento al trattamento dei dati ai fini di ricontatto e invio informazioni sul corso.</p>
                      </div>
                      <Switch checked={form.gdpr} onCheckedChange={(v)=>update("gdpr", v)} />
                    </div>

                    {Object.keys(utm).length > 0 && (
                      <div className="text-xs text-slate-500">
                        <div className="font-medium mb-1">Tracciamento campagna</div>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(utm).map(([k,v]) => (
                            <span key={k} className="px-2 py-1 rounded bg-slate-100">{k}: {v}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {error && <div className="text-sm text-red-600">{error}</div>}

                    <Button className="w-full" disabled={loading}>
                      {loading ? "Invio in corso…" : "Prenota ora"}
                    </Button>
                    <p className="text-xs text-slate-500 text-center">Paghi solo dopo la conferma del posto. Nessun addebito ora.</p>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <div className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-center gap-6 text-sm">
          <Clock className="h-4 w-4" />
          <span>Chiude tra</span>
          <strong className="tabular-nums">{days}g {hours}h {minutes}m {seconds}s</strong>
          <span>| Blocca il tuo posto adesso</span>
        </div>
      </div>

      <section id="programma" className="max-w-6xl mx-auto px-4 py-14">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold">Cosa imparerai (9 incontri)</h2>
          <p className="mt-2 text-slate-600">Ogni modulo include formazione, esercizi pratici, sfida operativa e KPI da misurare nel mese.</p>
        </div>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            ["Identità imprenditoriale", "Dalle scuse alle scelte: definisci standard, responsabilità e priorità."],
            ["Disciplina e abitudini", "Routine minime non negoziabili, focus e gestione dell'energia."],
            ["Gestione degli alti & bassi", "Come rimanere costanti quando la motivazione cala."],
            ["Decision making", "Criteri, rischi calcolati, velocità e revisione post-mortem."],
            ["Productivity system", "Calendario, tasking settimanale, batching contenuti, automazioni."],
            ["Vendita & follow-up", "Script etici, pipeline, CRM semplice e duplicabile."],
            ["Leadership & team", "Feedback, accountability, riunioni efficaci, cultura Next Level Mind."],
            ["Brand & posizionamento", "Contenuti autorevoli, bio, offerte e call to action chiare."],
            ["Piano 90 giorni", "Roadmap obiettivi, KPI e revisione finale con piano successivo."],
          ].map(([title, desc], i) => (
            <Card key={i} className="h-full">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {title}</CardTitle>
                <CardDescription>{desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="bonus" className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5 text-primary"/> Bonus #1</CardTitle>
              <CardDescription>Quaderno di crescita personale (PDF) + schede esercizi mensili.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BadgeEuro className="h-5 w-5 text-primary"/> Bonus #2</CardTitle>
              <CardDescription>Template di offerte e script di vendita etica duplicabili per il team.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary"/> Bonus #3</CardTitle>
              <CardDescription>1 sessione Q&A live di gruppo aggiuntiva (registrata).</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <Card className="border-primary/30">
          <CardHeader>
            <CardTitle className="text-2xl">Investimento</CardTitle>
            <CardDescription>Valorizza ciò che costruirai: puoi scegliere pagamento unico o rate mensili.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 items-end">
              <div className="p-6 rounded-2xl border">
                <div className="text-sm font-medium text-primary">Early Bird</div>
                <div className="mt-2 text-3xl font-bold">€ 497</div>
                <p className="mt-2 text-sm text-slate-600">se prenoti entro il 15/09</p>
              </div>
              <div className="p-6 rounded-2xl border bg-primary text-white shadow-lg">
                <div className="text-sm font-medium">Standard</div>
                <div className="mt-2 text-3xl font-bold">€ 597</div>
                <p className="mt-2 text-sm opacity-90">pagamento unico</p>
              </div>
              <div className="p-6 rounded-2xl border">
                <div className="text-sm font-medium text-primary">Rate</div>
                <div className="mt-2 text-3xl font-bold">€ 69/mese</div>
                <p className="mt-2 text-sm text-slate-600">per 9 mesi • totale € 621</p>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button className="h-12 px-6 text-base" onClick={()=>document.getElementById('prenota')?.scrollIntoView({behavior:'smooth'})}>Prenota ora</Button>
              <Button variant="outline" className="h-12 px-6 text-base" onClick={()=>document.getElementById('faq')?.scrollIntoView({behavior:'smooth'})}>Domande frequenti</Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="testimonianze" className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold">Cosa dicono le partecipanti</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {["Mi ha sbloccata sull'azione quotidiana e sul follow-up.", "Ho finalmente impostato routine e KPI semplici.", "Leadership pratica e zero fuffa: il team è cambiato."].map((quote, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-slate-700">“{quote}”</p>
                <div className="mt-4 text-sm text-slate-500">— Partecipante Next Level Mind</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="faq" className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            ["È adatto se sono all'inizio?", "Sì. Il corso è progettato per costruire fondamenta solide e scalare con disciplina."],
            ["Come si svolgono gli incontri?", "Live su Zoom (registrazioni incluse). Gruppo dedicato per accountability."],
            ["Quanti posti ci sono?", "Piccolo gruppo per dare spazio a tutte (quando chiudono, si va in lista d'attesa)."],
            ["Posso rateizzare?", "Sì, puoi scegliere il piano a rate mensili al checkout dopo la conferma del posto."],
          ].map(([q, a], i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><HelpCircle className="h-4 w-4 text-primary"/>{q}</CardTitle>
                <CardDescription>{a}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2 font-semibold"><Sparkles className="h-5 w-5"/> NEXT LEVEL MIND Academy</div>
            <p className="mt-2 text-sm text-slate-500">Un progetto di Valentina Marinoni · P.IVA 00000000000</p>
          </div>
          <div className="text-sm">
            <div className="font-medium mb-2">Contatti</div>
            <p>Email: info@nextlevelmind.it</p>
            <p>WhatsApp: +39 333 0000000</p>
          </div>
          <div className="text-sm">
            <div className="font-medium mb-2">Legale</div>
            <p><a href="#" className="underline">Privacy Policy</a> · <a href="#" className="underline">Termini di servizio</a></p>
            <p className="mt-2">© {new Date().getFullYear()} Tutti i diritti riservati.</p>
          </div>
        </div>
        <div className="sticky bottom-3 flex justify-center px-4">
          <div className="w-full max-w-2xl rounded-full shadow-lg border bg-white/90 backdrop-blur p-2 flex items-center justify-between">
            <div className="flex items-center gap-2 pl-2">
              <Sparkles className="h-5 w-5 text-primary"/>
              <span className="text-sm">Pronta a fare il salto? Posti limitati</span>
            </div>
            <Button className="rounded-full h-9 px-4" onClick={()=>document.getElementById('prenota')?.scrollIntoView({behavior:'smooth'})}>
              Prenota ora
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}