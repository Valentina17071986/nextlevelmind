
# NEXT LEVEL MIND – Landing Page

Progetto Next.js + Tailwind con la landing per prenotazione corso.

## Come usarla (senza terminale)
1. Apri **GitHub Desktop** → `File` → `Add Local Repository` → `Choose…` e seleziona questa cartella.
2. Scrivi un messaggio di commit (es. `Prima versione`) → `Commit to main` → `Push origin`.
3. Vai su **Vercel** → `New Project` → scegli il repository → `Deploy`.

## Dove mettere il tuo webhook
Nel file `app/page.tsx`, cerca `const endpoint = "/api/lead"` e sostituisci con l'URL del tuo **Make/Zapier webhook**.

## Personalizza
- Data prossima edizione: cerca `NEXT_COHORT_ISO` in `app/page.tsx`.
- Prezzi, testi, contatti nel footer nello stesso file.
