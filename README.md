# Lazy German

A German language learning tool built with plain HTML/JS/CSS. No frameworks.

## Features

### Vergangenheit (Past Tense Quiz)
- Interactive quiz table with 301 German verbs
- Fill in Präteritum and Perfekt forms
- Green/red feedback with correct answers shown on mistakes
- Score bar with percentage
- Filters: German level (A1–C2), verb type (stark/schwach/gemischt), search box
- Random shuffle

### Präpositionen (Verbs with Prepositions Quiz)
- 117 verb+preposition combinations
- Type the preposition and case (Akkusativ/Dativ/Nominativ) for each verb
- Flexible case input ("Akkusativ", "Akk", "A" all accepted)
- Example sentences revealed after verification
- Filters: case (Akk/Dat/Nom), type (reflexiv/mit Objekt/einfach), search

### Shared Features (both pages)
- **Quiz mode** — "Quiz (10)" button picks 10 random items from your current filters for a quick test
- **Answer history** — last 5 attempts per verb are saved in LocalStorage and shown as colored dots (green = correct, red = wrong)
- **Error filter** — "Nur Fehler" mode shows only verbs with at least one wrong answer in the last 5 attempts

## File Structure

| File | Description |
|------|-------------|
| `index.html` | Landing page with two quiz cards |
| `vergangenheit.html` | Past tense verb quiz (blue theme) |
| `praepositionen.html` | Verbs with prepositions quiz (orange theme) |
| `verben-vergangenheit.js` | 301 verbs with conjugations |
| `verben-praep.js` | 117 verbs with prepositions data |
