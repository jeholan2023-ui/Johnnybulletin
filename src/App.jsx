import { useState } from "react";
import StudentForm from "./components/StudentForm";
import ResultPanel from "./components/ResultPanel";
import HistoryPanel from "./components/HistoryPanel";
import { compose } from "./lib/composeAppreciation";
import { useHistory } from "./hooks/useHistory";

export default function App() {
  const [appreciations, setAppreciations] = useState(null);
  const [lastParams, setLastParams]       = useState(null);
  const [currentParams, setCurrentParams] = useState(null);
  const [lastTone, setLastTone]           = useState("encourageante");
  const [lastPrenom, setLastPrenom]       = useState("");
  const [showHistory, setShowHistory]     = useState(false);

  const { history, addEntry, clearHistory } = useHistory();

  const handleGenerate = (params) => {
    setLastParams(params);
    setLastTone(params.tonalite);
    setLastPrenom(params.prenom || "");
    const results = compose(params);
    setAppreciations(results);
    addEntry({ ...params, appreciations: results });
  };

  const handleRegenerate = () => {
    const params = currentParams || lastParams;
    if (!params) return;
    setLastTone(params.tonalite);
    setLastPrenom(params.prenom || "");
    const results = compose(params);
    setAppreciations(results);
  };

  const handleHistorySelect = (entry) => {
    setAppreciations(entry.appreciations);
    setLastTone(entry.tonalite);
    setLastPrenom(entry.prenom || "");
    setLastParams(entry);
    setShowHistory(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">🧱</span>
          <div>
            <h1 className="font-bold text-slate-800 text-sm leading-none">Johnny Bulletin</h1>
            <p className="text-xs text-slate-400">Faire ses bulletins en 1 heure pour pouvoir carreler sa salle de bain</p>
          </div>
        </div>
        <button
          onClick={() => setShowHistory((v) => !v)}
          className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
            showHistory
              ? "border-indigo-500 bg-indigo-50 text-indigo-700"
              : "border-slate-200 text-slate-600 hover:border-slate-300"
          }`}
        >
          🕐 Historique {history.length > 0 && `(${history.length})`}
        </button>
      </header>

      {/* Corps — 2 colonnes */}
      <div className="flex-1 overflow-hidden">
        {showHistory ? (
          /* Panneau historique plein écran */
          <div className="max-w-2xl mx-auto p-4 h-full overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
              <HistoryPanel
                history={history}
                onSelect={handleHistorySelect}
                onClear={clearHistory}
              />
            </div>
          </div>
        ) : (
          <div className="flex h-full gap-0">
            {/* Colonne gauche — formulaire */}
            <div className="w-1/2 border-r border-slate-200 overflow-y-auto p-4">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
                <StudentForm onSubmit={handleGenerate} onParamsChange={setCurrentParams} />
              </div>
            </div>

            {/* Colonne droite — résultats */}
            <div className="w-1/2 flex flex-col p-4 min-h-0">
              {appreciations ? (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-3 flex flex-col flex-1 min-h-0">
                  {lastPrenom && (
                    <p className="text-xs text-slate-400 mb-2 font-medium flex-shrink-0">
                      Appréciation pour <span className="text-indigo-600 font-semibold">{lastPrenom}</span>
                    </p>
                  )}
                  <ResultPanel
                    appreciations={appreciations}
                    tonalite={lastTone}
                    loading={false}
                    error={null}
                    onRegenerate={handleRegenerate}
                  />
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-300 gap-3">
                  <span className="text-4xl">📋</span>
                  <p className="text-sm">Remplissez le formulaire<br />et cliquez sur Générer</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
