import { useState } from "react";

export default function ApiKeyGate({ onKey }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const key = value.trim();
    if (!key) { setError("Veuillez saisir une clé."); return; }

    // Validation légère : test un appel minimal
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: "Bonjour" }] }], generationConfig: { maxOutputTokens: 5 } }),
        }
      );
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d?.error?.message || "Clé invalide");
      }
      sessionStorage.setItem("gemini_key", key);
      onKey(key);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">📝</div>
          <h1 className="text-2xl font-bold text-slate-800">Générateur d'appréciations</h1>
          <p className="text-slate-500 mt-2 text-sm">Entrez votre clé API Google Gemini pour commencer</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Clé API Gemini</label>
            <input
              type="password"
              value={value}
              onChange={(e) => { setValue(e.target.value); setError(""); }}
              placeholder="AIza..."
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition-colors"
          >
            Valider la clé
          </button>
        </form>

        <p className="text-xs text-slate-400 mt-4 text-center">
          Obtenez votre clé gratuite sur{" "}
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-500 underline"
          >
            Google AI Studio
          </a>
          . La clé n'est jamais transmise à nos serveurs.
        </p>
      </div>
    </div>
  );
}
