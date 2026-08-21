const personalPronomen = [
    { person: "ich",       en: "I",            nom: "ich",  akk: "mich", dat: "mir",    gen: "meiner" },
    { person: "du",        en: "you (sg.)",     nom: "du",   akk: "dich", dat: "dir",    gen: "deiner" },
    { person: "er",        en: "he",            nom: "er",   akk: "ihn",  dat: "ihm",    gen: "seiner" },
    { person: "sie (sg.)", en: "she",           nom: "sie",  akk: "sie",  dat: "ihr",    gen: "ihrer" },
    { person: "es",        en: "it",            nom: "es",   akk: "es",   dat: "ihm",    gen: "seiner" },
    { person: "wir",       en: "we",            nom: "wir",  akk: "uns",  dat: "uns",    gen: "unser" },
    { person: "ihr",       en: "you (pl.)",     nom: "ihr",  akk: "euch", dat: "euch",   gen: "euer" },
    { person: "sie (pl.)", en: "they",          nom: "sie",  akk: "sie",  dat: "ihnen",  gen: "ihrer" },
    { person: "Sie",       en: "you (formal)",  nom: "Sie",  akk: "Sie",  dat: "Ihnen",  gen: "Ihrer" }
];

const possessivPronomen = [
    {
        person: "ich", en: "my", stamm: "mein",
        nom: { m: "mein",   f: "meine",  n: "mein",   pl: "meine" },
        akk: { m: "meinen", f: "meine",  n: "mein",   pl: "meine" },
        dat: { m: "meinem", f: "meiner", n: "meinem", pl: "meinen" },
        gen: { m: "meines", f: "meiner", n: "meines", pl: "meiner" }
    },
    {
        person: "du", en: "your (sg.)", stamm: "dein",
        nom: { m: "dein",   f: "deine",  n: "dein",   pl: "deine" },
        akk: { m: "deinen", f: "deine",  n: "dein",   pl: "deine" },
        dat: { m: "deinem", f: "deiner", n: "deinem", pl: "deinen" },
        gen: { m: "deines", f: "deiner", n: "deines", pl: "deiner" }
    },
    {
        person: "er", en: "his", stamm: "sein",
        nom: { m: "sein",   f: "seine",  n: "sein",   pl: "seine" },
        akk: { m: "seinen", f: "seine",  n: "sein",   pl: "seine" },
        dat: { m: "seinem", f: "seiner", n: "seinem", pl: "seinen" },
        gen: { m: "seines", f: "seiner", n: "seines", pl: "seiner" }
    },
    {
        person: "sie (sg.)", en: "her", stamm: "ihr",
        nom: { m: "ihr",   f: "ihre",  n: "ihr",   pl: "ihre" },
        akk: { m: "ihren", f: "ihre",  n: "ihr",   pl: "ihre" },
        dat: { m: "ihrem", f: "ihrer", n: "ihrem", pl: "ihren" },
        gen: { m: "ihres", f: "ihrer", n: "ihres", pl: "ihrer" }
    },
    {
        person: "es", en: "its", stamm: "sein",
        nom: { m: "sein",   f: "seine",  n: "sein",   pl: "seine" },
        akk: { m: "seinen", f: "seine",  n: "sein",   pl: "seine" },
        dat: { m: "seinem", f: "seiner", n: "seinem", pl: "seinen" },
        gen: { m: "seines", f: "seiner", n: "seines", pl: "seiner" }
    },
    {
        person: "wir", en: "our", stamm: "unser",
        nom: { m: "unser",   f: "unsere",  n: "unser",   pl: "unsere" },
        akk: { m: "unseren", f: "unsere",  n: "unser",   pl: "unsere" },
        dat: { m: "unserem", f: "unserer", n: "unserem", pl: "unseren" },
        gen: { m: "unseres", f: "unserer", n: "unseres", pl: "unserer" }
    },
    {
        person: "ihr", en: "your (pl.)", stamm: "euer",
        nom: { m: "euer",  f: "eure",  n: "euer",  pl: "eure" },
        akk: { m: "euren", f: "eure",  n: "euer",  pl: "eure" },
        dat: { m: "eurem", f: "eurer", n: "eurem", pl: "euren" },
        gen: { m: "eures", f: "eurer", n: "eures", pl: "eurer" }
    },
    {
        person: "sie (pl.)", en: "their", stamm: "ihr",
        nom: { m: "ihr",   f: "ihre",  n: "ihr",   pl: "ihre" },
        akk: { m: "ihren", f: "ihre",  n: "ihr",   pl: "ihre" },
        dat: { m: "ihrem", f: "ihrer", n: "ihrem", pl: "ihren" },
        gen: { m: "ihres", f: "ihrer", n: "ihres", pl: "ihrer" }
    },
    {
        person: "Sie", en: "your (formal)", stamm: "Ihr",
        nom: { m: "Ihr",   f: "Ihre",  n: "Ihr",   pl: "Ihre" },
        akk: { m: "Ihren", f: "Ihre",  n: "Ihr",   pl: "Ihre" },
        dat: { m: "Ihrem", f: "Ihrer", n: "Ihrem", pl: "Ihren" },
        gen: { m: "Ihres", f: "Ihrer", n: "Ihres", pl: "Ihrer" }
    }
];
