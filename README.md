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

### Nomen (Nouns with Articles and Plurals Quiz)
- 2979 nouns: given the English word, type the German translation with correct Artikel and plural form
- Artikel column (Der/Die/Das) hidden during quiz, revealed on verification
- Nouns without a plural form show "kein Plural" instead of an input field
- Score bar with percentage

### Pronomen (Pronouns Quiz)
- Two modes: **Deklination** (fill-in tables) and **Lückensätze** (gap-fill sentences)
- Deklination mode covers Personalpronomen (Nom/Akk/Dat/Gen) and Possessivpronomen (Nom/Akk/Dat/Gen × m/n/f/pl)
- Lückensätze mode: fill the blank with the correct pronoun or article
- Filters: type (Personal/Possessiv/Artikel), case (Nom/Akk/Dat/Gen)
- Sentence data includes Genitiv: possessive pronouns, definite articles (des/der), and demonstrative pronouns (dieses/dieser)

### Shared Features (all pages)
- **Quiz mode** — "Quiz (10)" button picks 10 random items from your current filters for a quick test
- **Answer history** — last 5 attempts per verb are saved in LocalStorage and shown as colored dots (green = correct, red = wrong)
- **Error filter** — "Nur Fehler" mode shows only verbs with at least one wrong answer in the last 5 attempts

## File Structure

| File | Description |
|------|-------------|
| `index.html` | Landing page with four quiz cards |
| `vergangenheit.html` | Past tense verb quiz (blue theme) |
| `praepositionen.html` | Verbs with prepositions quiz (orange theme) |
| `nomen.html` | Nouns with articles and plurals quiz (green theme) |
| `pronomen.html` | Pronouns quiz (red theme) |
| `artifacts/verben-vergangenheit.js` | 301 verbs with conjugations |
| `artifacts/verben-praep.js` | 117 verbs with prepositions data |
| `artifacts/nomen-artikels-and-plurals.js` | 2979 nouns with articles and plurals |
| `artifacts/pronomen-saetze.js` | Gap-fill sentences for pronouns and articles |
