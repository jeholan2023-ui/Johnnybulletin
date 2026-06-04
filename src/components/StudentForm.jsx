import { useState, useEffect } from "react";
import ToneSelector from "./ToneSelector";
import { CRITERE_LABELS } from "../lib/composeAppreciation";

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

const LEVEL_STYLES = [
  { badge: "bg-red-100 text-red-700 border-red-200"             },
  { badge: "bg-orange-100 text-orange-700 border-orange-200"    },
  { badge: "bg-sky-100 text-sky-700 border-sky-200"             },
  { badge: "bg-emerald-100 text-emerald-700 border-emerald-200" },
];

const NOTE_LABEL = (n) => {
  if (n >= 16) return "Très bien";
  if (n >= 13) return "Bien";
  if (n >= 10) return "Assez bien";
  if (n >= 7)  return "Insuffisant";
  return "Très insuffisant";
};

const PRENOMS = [
  "Adam","Adèle","Alexis","Alice","Ambre","Amélie","Amina","Anaïs","Antoine","Arthur",
  "Axel","Axelle","Baptiste","Bastien","Camille","Capucine","Céleste","Céline","Charlotte",
  "Clara","Clémence","Clément","Edouard","Elisa","Emilie","Emma","Ethan","Eva","Félix",
  "Florian","Gabin","Gabriel","Hugo","Inès","Iris","Jade","Juliette","Julie","Julien",
  "Justine","Kevin","Laura","Léa","Léo","Léonie","Liam","Lisa","Lola","Lou","Louis",
  "Luca","Lucas","Luna","Maëlys","Mael","Manon","Margot","Marie","Marine","Mathieu",
  "Mathilde","Matteo","Maxime","Mehdi","Mia","Nathan","Nicolas","Nina","Noah","Noémie",
  "Nora","Océane","Owen","Paul","Pauline","Pierre","Quentin","Raphaël","Rayan","Rémi",
  "Robin","Samuel","Sarah","Simon","Sofia","Thomas","Thibault","Théo","Tom","Tristan",
  "Valentin","Victor","Yanis","Yasmine","Zoé",
];

const DEFAULT_LEVEL = 3;
const KEYS = Object.keys(CRITERE_OPTIONS);

export default function StudentForm({ onSubmit, onParamsChange }) {
  const [note, setNote]     = useState(12);
  const [prenom, setPrenom] = useState("");
  const [tonalite, setTonalite] = useState("encourageante");
  const [actifs, setActifs] = useState(
    Object.fromEntries(KEYS.map((k) => [k, false]))
  );
  const [sliderNiveaux, setSliderNiveaux] = useState(
    Object.fromEntries(KEYS.map((k) => [k, DEFAULT_LEVEL]))
  );

  const buildParams = (n, p, t, a, s) => ({
    note: n,
    prenom: p.trim(),
    tonalite: t,
    criteres: Object.fromEntries(
      KEYS.filter((k) => a[k]).map((k) => [k, CRITERE_OPTIONS[k][s[k] - 1]])
    ),
  });

  useEffect(() => {
    onParamsChange?.(buildParams(note, prenom, tonalite, actifs, sliderNiveaux));
  }, [note, prenom, tonalite, actifs, sliderNiveaux]);

  const toggleActif = (key) =>
    setActifs((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleSlider = (key, val) =>
    setSliderNiveaux((prev) => ({ ...prev, [key]: parseInt(val) }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(buildParams(note, prenom, tonalite, actifs, sliderNiveaux));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Prénom + Moyenne */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-0.5">
            Prénom <span className="text-slate-400 font-normal">(optionnel)</span>
          </label>
          <input
            type="text"
            list="prenoms-list"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            placeholder="Ex : Marie"
            className="w-full border border-slate-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            autoComplete="off"
          />
          <datalist id="prenoms-list">
            {PRENOMS.map((p) => <option key={p} value={p} />)}
          </datalist>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-0.5">
            Moyenne : <span className="text-indigo-600 font-bold">{note}/20</span>{" "}
            <span className="text-slate-400 font-normal">{NOTE_LABEL(note)}</span>
          </label>
          <input
            type="range" min={0} max={20} step={0.5} value={note}
            onChange={(e) => setNote(parseFloat(e.target.value))}
            className="w-full accent-indigo-600 mt-1"
          />
        </div>
      </div>

      {/* Tonalité */}
      <ToneSelector value={tonalite} onChange={setTonalite} />

      {/* Critères comportementaux — grille 2 colonnes */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">
          Critères comportementaux
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {KEYS.map((key) => {
            const isActif = actifs[key];
            const level   = sliderNiveaux[key];
            const style   = LEVEL_STYLES[level - 1];
            const label   = CRITERE_OPTIONS[key][level - 1];

            return (
              <div
                key={key}
                className={`rounded-lg border px-2 py-1.5 transition-colors ${
                  isActif
                    ? "border-indigo-300 bg-indigo-50"
                    : "border-slate-200 bg-white opacity-60"
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <input
                    type="checkbox"
                    checked={isActif}
                    onChange={() => toggleActif(key)}
                    className="accent-indigo-600 w-3 h-3 flex-shrink-0 cursor-pointer"
                  />
                  <span
                    className="text-xs font-medium text-slate-700 truncate flex-1 cursor-pointer"
                    onClick={() => toggleActif(key)}
                  >
                    {CRITERE_LABELS[key]}
                  </span>
                  {isActif && (
                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full border flex-shrink-0 ${style.badge}`}>
                      {label}
                    </span>
                  )}
                </div>
                <input
                  type="range"
                  min={1} max={4} step={1}
                  value={level}
                  onChange={(e) => handleSlider(key, e.target.value)}
                  className="w-full accent-indigo-600"
                />
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1.5 rounded-lg transition-colors text-xs"
      >
        ✨ Générer les appréciations
      </button>
    </form>
  );
}
