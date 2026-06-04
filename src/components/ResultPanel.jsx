import CopyButton from "./CopyButton";

const TONE_COLORS = {
  encourageante: "border-emerald-200 bg-emerald-50",
  neutre: "border-blue-200 bg-blue-50",
  exigeante: "border-orange-200 bg-orange-50",
};

const BADGE_COLORS = {
  encourageante: "bg-emerald-100 text-emerald-700",
  neutre: "bg-blue-100 text-blue-700",
  exigeante: "bg-orange-100 text-orange-700",
};

export default function ResultPanel({ appreciations, tonalite, loading, error, onRegenerate }) {
  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        <div className="w-6 h-6 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700 text-xs">
        <strong>Erreur :</strong> {error}
      </div>
    );
  }

  if (!appreciations || appreciations.length === 0) return null;

  const borderBg = TONE_COLORS[tonalite] || "border-slate-200 bg-slate-50";
  const badge    = BADGE_COLORS[tonalite] || "bg-slate-100 text-slate-700";

  return (
    <div className="flex flex-col flex-1 min-h-0 gap-2">
      {/* Bouton Régénérer compact */}
      <div className="flex justify-end flex-shrink-0">
        <button
          onClick={onRegenerate}
          className="text-xs px-2 py-0.5 rounded border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition-colors"
        >
          🔄 Régénérer
        </button>
      </div>

      {/* 3 cartes — chacune prend 1/3 de la hauteur disponible */}
      {appreciations.map((text, i) => (
        <div key={i} className={`flex-1 min-h-0 rounded-xl border-2 px-3 py-2 flex flex-col ${borderBg}`}>
          <div className="flex items-center justify-between mb-1 flex-shrink-0">
            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${badge}`}>
              {i + 1}
            </span>
            <CopyButton text={text} />
          </div>
          <p className="text-slate-800 text-sm leading-snug overflow-hidden flex-1">{text}</p>
        </div>
      ))}
    </div>
  );
}
