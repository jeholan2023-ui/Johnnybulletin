const TONE_ICON = { encourageante: "🌟", neutre: "📊", exigeante: "🎯" };

export default function HistoryPanel({ history, onSelect, onClear }) {
  if (history.length === 0) {
    return (
      <div className="text-center text-slate-400 text-sm py-8">
        <p className="text-2xl mb-2">🕐</p>
        <p>Aucune génération dans cette session</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-slate-700">Historique ({history.length})</p>
        <button
          onClick={onClear}
          className="text-xs text-slate-400 hover:text-red-500 transition-colors"
        >
          Tout effacer
        </button>
      </div>

      {history.map((entry) => (
        <button
          key={entry.id}
          onClick={() => onSelect(entry)}
          className="w-full text-left rounded-lg border border-slate-200 hover:border-indigo-300 bg-white p-3 transition-colors"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">{TONE_ICON[entry.tonalite]}</span>
            <span className="text-xs font-semibold text-slate-700">{entry.matiere} — {entry.niveau}</span>
            <span className="ml-auto text-xs text-slate-400">{entry.note}/20</span>
          </div>
          <p className="text-xs text-slate-500 line-clamp-2">{entry.appreciations?.[0]}</p>
        </button>
      ))}
    </div>
  );
}
