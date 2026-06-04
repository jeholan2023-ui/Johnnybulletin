import phrases from "../data/phrases.json";

// Doit correspondre à CRITERE_OPTIONS dans StudentForm.jsx
const CRITERE_OPTIONS = {
  assiduite:     ["Très insuffisante", "Faible", "Correcte", "Exemplaire"],
  implication:   ["Très insuffisante", "Faible", "Correcte", "Exemplaire"],
  travailMaison: ["Très insuffisant",  "Faible", "Correct",  "Exemplaire"],
  attitude:      ["Inadmissible", "Perturbatrice", "Neutre", "Positive"],
  bavardage:     ["Constant", "Fréquent", "Occasionnel", "Rare"],
  participation: ["Inexistante", "Faible", "Correcte", "Active"],
  autonomie:     ["Très insuffisante", "Faible", "Correcte", "Bonne"],
  evolution:     ["En régression", "Stable", "En progrès", "En forte progression"],
};

function noteRange(note) {
  if (note >= 16) return "tres_bien";
  if (note >= 13) return "bien";
  if (note >= 10) return "assez_bien";
  if (note >= 7)  return "insuffisant";
  return "tres_insuffisant";
}

function syntheseProfil(avg) {
  if (avg >= 3.5) return "tres_positif";
  if (avg >= 2.5) return "positif";
  if (avg >= 1.5) return "mitige";
  return "negatif";
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getPool(path) {
  let node = phrases;
  for (const key of path) {
    if (!node || node[key] === undefined) return [];
    node = node[key];
  }
  return Array.isArray(node) ? node : [];
}

function critereLevel(key, val) {
  return CRITERE_OPTIONS[key].indexOf(val) + 1; // 1-4
}

export function compose({ note, criteres, prenom, tonalite }) {
  const range = noteRange(note);
  const entries = Object.entries(criteres).filter(([, v]) => v !== null && v !== undefined);

  const introPool    = shuffle(getPool(["intro", range, tonalite]));
  const conclusionPool = shuffle(getPool(["conclusion", range, tonalite]));

  const results = [];

  for (let i = 0; i < 3; i++) {
    const parts = [];

    // 1. Intro
    const intro = introPool[i % introPool.length];
    if (intro) parts.push(intro);

    // 2. Critères comportementaux
    if (entries.length === 1) {
      // Un seul critère : phrase dédiée
      const [key, val] = entries[0];
      const pool = shuffle(getPool(["criteres", key, val, tonalite]));
      const phrase = pool[i % pool.length];
      if (phrase) parts.push(phrase);

    } else if (entries.length === 2) {
      // Deux critères : une phrase chacun
      for (const [key, val] of entries) {
        const pool = shuffle(getPool(["criteres", key, val, tonalite]));
        const phrase = pool[i % pool.length];
        if (phrase) parts.push(phrase);
      }

    } else if (entries.length >= 3) {
      // Trois critères ou plus : synthèse globale + le critère le plus saillant
      const levels = entries.map(([k, v]) => ({
        key: k, val: v, level: critereLevel(k, v),
      }));
      const avg = levels.reduce((s, c) => s + c.level, 0) / levels.length;
      const profil = syntheseProfil(avg);

      const synthesePool = shuffle(getPool(["synthese", profil, tonalite]));
      const synthese = synthesePool[i % synthesePool.length];
      if (synthese) parts.push(synthese);

      // Critère le plus saillant : le plus éloigné de la moyenne (positif ou négatif)
      const sorted = [...levels].sort((a, b) =>
        Math.abs(b.level - avg) - Math.abs(a.level - avg)
      );
      const notable = sorted[i % Math.min(sorted.length, 2)]; // varie entre les 3 variantes
      if (notable) {
        const pool = shuffle(getPool(["criteres", notable.key, notable.val, tonalite]));
        const phrase = pool[i % pool.length];
        if (phrase) parts.push(phrase);
      }
    }

    // 3. Conclusion
    const conclusion = conclusionPool[i % conclusionPool.length];
    if (conclusion) parts.push(conclusion);

    results.push(parts.join(" "));
  }

  const withPrenom = prenom
    ? results.map((t) => t.replace(/L'élève/g, prenom).replace(/l'élève/g, prenom))
    : results;

  return withPrenom.map((text) => {
    if (text.length <= 255) return text;
    const cut = text.lastIndexOf(". ", 254);
    return cut > 0 ? text.slice(0, cut + 1) : text.slice(0, 255).trimEnd() + "…";
  });
}

export const CRITERE_LABELS = {
  assiduite:     "Assiduité",
  implication:   "Implication en classe",
  travailMaison: "Travail à la maison",
  attitude:      "Attitude générale",
  bavardage:     "Bavardage",
  participation: "Participation orale",
  autonomie:     "Autonomie",
  evolution:     "Évolution",
};
