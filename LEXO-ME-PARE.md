# Bubbo Creators – brief për dev-in

## 1. Çfarë është projekti

**Bubbo Creators** është një rrjet prindërish (jo influencerë) që filmojnë video të shkurtra vertikale (9:16, 15–45 sek) me produktet e markave. Agjencia zgjedh prindërit, u jep udhëzime, kontrollon dhe monton videot, dhe ia dorëzon markës gati për reklama.

- Pjesë e familjes së markës **Mr. Bubbo** (produkte për fëmijë), që shërben si "laborator" për testimin e formateve.
- **Dy audienca** në të njëjtën faqe:
  1. **Markat** (klientët që paguajnë): kërkojnë ofertë.
  2. **Prindërit** (krijuesit): aplikojnë për t'u bërë pjesë e rrjetit.
- Gjuha: **shqip**. Tregu: Shqipëri, Kosovë dhe diaspora.

## 2. Çfarë ka në këtë folder

| Skedari | Përshkrimi |
|---|---|
| `faqja/index.html` | Faqja e internetit (landing page), e plotë dhe funksionale. Një skedar i vetëm HTML + CSS, pa JavaScript dhe pa build. |
| `permbajtja/01-rekrutimi-i-prinderve.md` | Tekstet e rekrutimit dhe **specifikimi i formularit të aplikimit** për prindërit (seksioni D: 17 fusha). |
| `permbajtja/02-udhezuesi-i-krijuesit.md` | Udhëzuesi për prindërit: si filmohet, rregullat për fëmijët, dorëzimi, shablloni i brief-it. |

Linke në llogarinë Claude (për referencë, të hapen nga pronari i projektit):
- Prezantimi për markat: https://claude.ai/artifact/XBzeAug1nSLemP2eJhZRBh
- Versioni online i faqes: https://claude.ai/artifact/TLztqq18ktEpYAv56s12s5

## 3. Faqja – detaje teknike

- **Stack:** HTML statik + CSS i brendshëm (`<style>` në `<head>`). Asnjë varësi, asnjë framework.
- **Fontet:** Google Fonts – *Fredoka* (tituj) dhe *Nunito Sans* (tekst).
- **Ngjyrat** (variabla CSS në `:root`): navy `#1F2A44`, krem `#FBF7F0`, e verdhë `#FFD166`, koral `#E8553A`.
- **Responsive:** breakpoint-e në 980px dhe 560px; respekton `prefers-reduced-motion`.
- **Seksionet** (me anchor): hero → ideja → `#si-funksionon` → `#formatet` → pse ne → `#paketat` → siguria → `#prinderit` → FAQ → `#kontakt` → footer.
- **Paketat:** Provë 350–500 € (5 video) · Rritje 1.000–1.500 €/muaj (15 video) · Fushatë e plotë nga 2.500 €/muaj (30 video).
- Për ta parë: hap `faqja/index.html` direkt në shfletues.

## 4. Çfarë duhet bërë (detyrat për dev-in)

### Patjetër, para publikimit
1. **Hosting + domain:** publikimi në Netlify / Vercel (ose tjetër) dhe lidhja me domain-in.
2. **Kontaktet:** zëvendëso `[numri]`, `[email]`, `[@bubbocreators]` në seksionin `#kontakt` (rreshtat ~413–415). Telefoni mund të bëhet link `https://wa.me/…`, emaili `mailto:`, Instagrami link i profilit.
3. **Butonat "Apliko":** tani të gjithë çojnë te `#kontakt`. Butonat për prindërit (hero "Je prind? Apliko" dhe "Apliko tani" te `#prinderit`) duhet të çojnë te **formulari i aplikimit**.
4. **Formulari i aplikimit për prindërit:** ndërto sipas seksionit D te `permbajtja/01-rekrutimi-i-prinderve.md`. Ose Google Forms (më e thjeshtë), ose formular në faqe (p.sh. Netlify Forms / Tally / Typeform). **Kujdes:** fusha 15 kërkon **ngarkim videoje** (15–30 sek), dhe dy pëlqimet (16–17) janë të detyrueshme.
5. **Butonat "Kërko ofertë" për markat:** vendos një mënyrë kontakti (formular i shkurtër ose WhatsApp/email me tekst të parapërgatitur).

### Mirë të bëhet
6. Favicon, imazh për ndarje në rrjete sociale (Open Graph / `og:image`) dhe meta tags.
7. Analytics (p.sh. Plausible ose GA4) + Meta Pixel, sepse projekti mbështetet te reklamat.
8. Faqe e shkurtër **Privatësia / GDPR**, sepse mblidhen të dhëna prindërish dhe video me fëmijë.
9. QR kod që çon te formulari (për kartën në paketim, seksioni C i dokumentit 01).

## 5. Çfarë mungon ende (e jep pronari)

- Numri, emaili dhe Instagrami
- Domain-i dhe llogaria e hosting-ut
- Linku i formularit (nëse përdoret Google Forms)
- Shifrat nga testi me Mr. Bubbo (për prezantimin)
- Kontrata e krijuesve dhe pëlqimi për fëmijët (në kontroll te avokati)

## 6. Rregull i rëndësishëm

Çdo gjë që lidhet me fëmijët (të dhënat në formular, videot) trajtohet me kujdes: mos mblidhni emrat e fëmijëve (vetëm moshat), dhe videot e ngarkuara ruhen në vend privat, jo publik.
