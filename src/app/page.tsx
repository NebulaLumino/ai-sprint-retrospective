"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ sprintNumber: "", sprintGoal: "", teamSize: "", wentWell: "", didntGoWell: "", blockages: "", teamDynamics: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.sprintNumber) { setError("Sprint number is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-rose-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent mb-3">Sprint Retrospective Generator</h1>
          <p className="text-slate-400">Complete retro guides with activities, action items, and team health metrics.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Sprint Number *</label>
              <input name="sprintNumber" value={form.sprintNumber} onChange={handleChange} placeholder="e.g., Sprint 23, Sprint 14"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Sprint Goal</label>
              <input name="sprintGoal" value={form.sprintGoal} onChange={handleChange}
                placeholder="What was the sprint trying to achieve?"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Team Size</label>
              <input name="teamSize" value={form.teamSize} onChange={handleChange} placeholder="e.g., 7 engineers"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">What Went Well</label>
              <textarea name="wentWell" value={form.wentWell} onChange={handleChange} rows={2}
                placeholder="What's the team most proud of from this sprint?"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none resize-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">What Didn't Go Well</label>
              <textarea name="didntGoWell" value={form.didntGoWell} onChange={handleChange} rows={2}
                placeholder="What was challenging or didn't meet expectations?"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none resize-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Blockers Experienced</label>
              <textarea name="blockages" value={form.blockages} onChange={handleChange} rows={2}
                placeholder="What impediments came up? Any recurring issues?"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none resize-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Team Dynamics Notes</label>
              <input name="teamDynamics" value={form.teamDynamics} onChange={handleChange}
                placeholder="e.g., New members onboarded, Remote-first this sprint"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-rose-600 hover:bg-rose-500 disabled:bg-rose-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate Retrospective Guide"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-rose-300">Retrospective Guide</h2>
              {result && <button onClick={copy} className="text-sm text-rose-400 hover:text-rose-300 border border-rose-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Guide will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
