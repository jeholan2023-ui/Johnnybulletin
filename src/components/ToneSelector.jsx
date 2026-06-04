const TONES = [
  { id: "encourageante", label: "Encourageante", icon: "🌱", color: "border-emerald-500 bg-emerald-50 text-emerald-700", inactive: "border-slate-200 hover:border-emerald-300 text-slate-600" },
  { id: "neutre",        label: "Neutre",         icon: "📋", color: "border-blue-500 bg-blue-50 text-blue-700",           inactive: "border-slate-200 hover:border-blue-300 text-slate-600"    },
  { id: "exigeante",    label: "Exigeante",       icon: "🔥", color: "border-orange-500 bg-orange-50 text-orange-700",     inactive: "border-slate-200 hover:border-orange-300 text-slate-600"  },
];

export default function ToneSelector({ value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">Tonalité</label>
      <div className="grid grid-cols-3 gap-1.5">
        {TONES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={`rounded-lg border-2 px-2 py-1.5 text-center transition-all text-xs font-semibold ${
              value === t.id ? t.color : t.inactive + " bg-white"
            }`}
          >
            <span className="mr-1">{t.icon}</span>{t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
