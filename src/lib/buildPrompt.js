const TONE_INSTRUCTIONS = {
  encourageante:
    "Adopte une tonalité encourageante et bienveillante : valorise les efforts, les progrès et les points positifs de l'élève, même si les résultats sont modestes.",
  neutre:
    "Adopte une tonalité neutre et factuelle : dresse un constat objectif des résultats et du comportement, sans jugement de valeur excessif.",
  exigeante:
    "Adopte une tonalité exigeante : souligne clairement les lacunes et les axes d'amélioration prioritaires, fixe des attentes précises pour la suite.",
};

const NOTE_LABEL = (n) => {
  if (n >= 16) return "très bons résultats";
  if (n >= 13) return "bons résultats";
  if (n >= 10) return "résultats satisfaisants";
  if (n >= 7) return "résultats insuffisants";
  return "résultats très insuffisants";
};

export function buildPrompt({ matiere, niveau, note, criteres, commentaire, tonalite }) {
  const criteresActifs = Object.entries(criteres)
    .filter(([, v]) => v !== null && v !== undefined)
    .map(([k, v]) => `- ${CRITERE_LABELS[k]} : ${v}`)
    .join("\n");

  return `Tu es un enseignant expérimenté qui rédige des appréciations de bulletin scolaire en français.

Contexte de l'élève :
- Matière : ${matiere}
- Niveau : ${niveau}
- Note globale : ${note}/20 (soit ${NOTE_LABEL(note)})
${criteresActifs ? `Critères comportementaux :\n${criteresActifs}` : ""}
${commentaire ? `Remarque de l'enseignant : ${commentaire}` : ""}

Consigne de tonalité : ${TONE_INSTRUCTIONS[tonalite]}

Rédige exactement 3 appréciations DISTINCTES (formulations différentes, ne répète pas les mêmes tournures).
Chaque appréciation doit :
- Faire entre 2 et 4 phrases
- Être rédigée en français soutenu, adapté à un bulletin scolaire officiel
- Ne PAS mentionner la note en chiffres
- Ne PAS utiliser le prénom de l'élève
- Refléter fidèlement les critères fournis

Réponds UNIQUEMENT avec un objet JSON valide, sans texte avant ou après :
{ "appreciations": ["...", "...", "..."] }`;
}

export const CRITERE_LABELS = {
  assiduite: "Assiduité",
  implication: "Implication en classe",
  travailMaison: "Travail à la maison",
  attitude: "Attitude générale",
  bavardage: "Bavardage",
  participation: "Participation orale",
  autonomie: "Autonomie",
};
