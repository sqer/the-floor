# The Floor – Wizualny Timer i Baza Obrazków (PWA)

Aplikacja webowa (mobile-first + PWA, gotowa pod **GitHub Pages**) wspierająca fizyczną grę planszową **The Floor**. Zamiast kart z pierwszą literą i zewnętrznego stopera wyświetla obrazki jak w teleturnieju telewizyjnym, wraz z dwoma zegarami i 2-etapową weryfikacją odpowiedzi.

## Zasady i sterowanie
- **Start:** Zawsze zaczyna **Wyzywający** (lewy zegar), pojedynek toczy się w kategorii **Wyzywanego** (prawy zegar).
- **Sprawdzenie odpowiedzi (`Spacja` / przycisk `Pokaż odpowiedź`):** Natychmiast pauzuje zegar i ujawnia prawidłową odpowiedź (wraz z synonimami).
- **Poprawna (`→` / zielony przycisk):** Brak kary, przełączenie na drugiego gracza i od razu nowy obrazek.
- **Niepoprawna (`←` / czerwony przycisk):** Zamrożenie na **3 sekundy** z wyświetloną odpowiedzią i dalej lecącym zegarem tej samej osoby, a następnie nowy obrazek dla niej.
- **PAS (`P` / `↓` / przycisk `PAS`):** Natychmiastowe ujawnienie odpowiedzi + 3-sekundowe zamrożenie z lecącym zegarem.
- **Pauza (`Esc`):** Zatrzymanie zegara w dowolnym momencie.

## Uruchomienie lokalne
```bash
npm install
npm run dev
```

## Publikacja na GitHub Pages
Aplikacja jest publikowana na gałęzi `gh-pages` (folder `dist/` po `npm run build`).
Adres live: https://sqer.github.io/the-floor/
