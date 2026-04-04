# 🧮 MatematikSpil – Sjovt Matematik for Børn

> **Et farverigt, interaktivt matematikspil til børn – med gang, plus og minus!**
>
> 🌐 **Live:** [gangespil.kaasfrich.dk](https://gangespil.kaasfrich.dk/)

<p align="center">
  <img src="screenshots/gangespil.png" width="720" alt="Gangespil">
</p>

MatematikSpil er et browserspil bygget til at gøre matematik sjovt for børn. Det er skrevet i ren HTML, CSS og JavaScript – ingen frameworks, ingen afhængigheder – bare ren sjov og læring.

---

## ✨ Funktioner

### 🎮 Tre Spiltilstande

| Tilstand | Beskrivelse |
|----------|-------------|
| **✖️ Gangespil** | Træn gangetabellerne (1–10). Lås ét eller begge tal for at fokusere på en bestemt tabel. |
| **➕ Plusspil** | Træn addition med tre sværhedsgrader. |
| **➖ Minusspil** | Træn subtraktion med tre sværhedsgrader. |

<p align="center">
  <img src="screenshots/plusspil.png" width="360" alt="Plusspil">
  <img src="screenshots/minusspil.png" width="360" alt="Minusspil">
</p>

### 📊 Sværhedsgrader (Plus & Minus)

| Niveau | Beskrivelse |
|--------|-------------|
| 🖐️ **Nem** | Tal op til 10 |
| 💪 **Mellem** | Tal op til 20 |
| 🧠 **Svær** | Store tal |

### 🔒 Lås Tal (Gangespil)
Vil du øve en bestemt gangetabel? Lås ét af tallene! For eksempel, lås tal 1 til `7` og øv hele 7-tabellen.

### ⭐ Stjerner & Fremskridt
- Optjen en ⭐ for hver 10 rigtige svar
- Score og stjerner gemmes automatisk i browseren (localStorage)
- Nulstil fremskridt når som helst

### 🎆 Fyrværkeri!
Svar rigtigt og bliv belønnet med et farverigt fyrværkeri-show på hele skærmen!

### 💬 Sjove Beskeder
Spillet giver sjove danske beskeder ved hvert svar:

**Rigtigt svar:**
> *"Fantastisk! Du er en matematikstjerne! ⭐"*
> *"Sejt! Du regner som en computer! 🚀"*
> *"Du er et geni!"*

**Forkert svar:**
> *"Hovsa! Prøv igen, din slyngel! 😜"*
> *"Godt at det ikke er en matematikprøve"*
> *"Du er vidst lidt træt i dag"*

### 📱 Responsivt Design
Virker på telefoner, tablets og computere med et fedt neo-brutalistisk design.

### 📋 Hjælpetabeller
I gangespillet kan du vise/skjule gangetabellerne for begge tal – perfekt til at lære undervejs.

<p align="center">
  <img src="screenshots/hjælpetabeller.png" width="720" alt="Hjælpetabeller">
</p>

---

## 🚀 Kom i Gang

### Mulighed 1: Åbn Direkte

Bare åbn `index.html` i din browser – det er alt der skal til!

```bash
# Klon projektet
git clone https://github.com/mikkelkaas/gangespil.git
cd gangespil

# Åbn i browseren
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

### Mulighed 2: Kør med Docker

```bash
# Byg Docker-imaget
docker build -t gangespil .

# Start containeren
docker run -d -p 8080:80 --name gangespil gangespil

# Åbn http://localhost:8080 i din browser
```

#### Docker-kommandoer

| Kommando | Beskrivelse |
|----------|-------------|
| `docker stop gangespil` | Stop containeren |
| `docker start gangespil` | Start containeren igen |
| `docker rm gangespil` | Fjern containeren |

### Mulighed 3: Lokal Webserver

```bash
# Med Python
python3 -m http.server 8080

# Med Node.js
npx serve .
```

---

## 🗂️ Projektstruktur

```
gangespil/
├── index.html        # Hoved HTML-fil
├── script.js         # Spilmekanik og logik
├── style.css         # Neo-brutalistisk styling
├── Dockerfile        # Docker-opsætning med nginx
├── screenshots/      # Screenshots til README
├── right1-4.jpg      # Billeder til rigtige svar
├── wrong1-4.jpg      # Billeder til forkerte svar
└── README.md         # Denne fil
```

---

## 🎨 Design

Spillet bruger et **neo-brutalistisk** design med:
- Tykke sorte kanter og hårde skygger
- Klare, glade farver (`#f582ae`, `#8bd3dd`, `#a7ff83`)
- Store, tydelige knapper og tekst – perfekt til børn
- Animerede stjerner og pop-up modaler

---

## 🛠️ Teknologi

- **HTML5** – Semantisk struktur
- **CSS3** – Responsivt layout, animationer og keyframes
- **JavaScript (Vanilla)** – Ingen frameworks, ingen build-trin
- **localStorage** – Gem fremskridt lokalt
- **Docker + nginx** – Enkel deployment

---

## 📄 Licens

Lav med ❤️ til børn der vil lære matematik.
