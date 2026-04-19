"use client";

import { useState, useRef, KeyboardEvent } from "react";
import type { AnalyzeResponse } from "./api/analyze/route";

const QUICK_ADD_TOOLS = [
  "Zapier",
  "Make",
  "HubSpot",
  "Airtable",
  "Salesforce",
  "Prismatic",
  "n8n",
  "Google Sheets",
  "Manual Processes",
];

function LightningIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-zinc-950"
    >
      <path d="M13 2L4.5 13.5H11L10 22L20.5 10H14L13 2Z" />
    </svg>
  );
}

function BarChartIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-6 w-6 text-zinc-400"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

function scoreColor(score: number): string {
  if (score <= 40) return "text-emerald-400";
  if (score <= 70) return "text-amber-400";
  return "text-red-400";
}

function scoreBorderColor(score: number): string {
  if (score <= 40) return "border-emerald-400/30";
  if (score <= 70) return "border-amber-400/30";
  return "border-red-400/30";
}

function scoreBgColor(score: number): string {
  if (score <= 40) return "bg-emerald-400/10";
  if (score <= 70) return "bg-amber-400/10";
  return "bg-red-400/10";
}

export default function Home() {
  const [tools, setTools] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  function addTool(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (tools.map((t) => t.toLowerCase()).includes(trimmed.toLowerCase())) return;
    setTools((prev) => [...prev, trimmed]);
  }

  function removeTool(index: number) {
    setTools((prev) => prev.filter((_, i) => i !== index));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTool(inputValue.replace(/,/g, ""));
      setInputValue("");
    } else if (e.key === "Backspace" && inputValue === "" && tools.length > 0) {
      setTools((prev) => prev.slice(0, -1));
    }
  }

  async function handleAnalyze() {
    if (tools.length === 0) return;
    setLoading(true);
    setResult(null);
    setError(null);

    // Scroll to results area
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tools, context: context || undefined }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || `Server error: ${res.status}`);
      }

      const data: AnalyzeResponse = await res.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 relative">
      {/* SFL Cog watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.04]">
        <img src="/sfl-cog.png" alt="" className="w-[1200px] h-[1200px] object-contain select-none" />
      </div>
      <div className="relative z-10 flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/80 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/sfl-cog.png" alt="SFL" className="w-7 h-7 object-contain" />
            <span className="text-zinc-200 font-semibold tracking-tight text-sm">
              Summit Forge Labs
            </span>
          </div>
          <a
            href="https://summitforgelabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            summitforgelabs.com →
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative">
          {/* House of Cards banner */}
          <img
            src="/sfl-house-of-cards.png"
            alt="Is Your Automation Stack a House of Cards?"
            className="w-full max-h-72 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/90 to-zinc-950/40" />
          <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-700 bg-zinc-900/60 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs text-zinc-300 font-medium">Free Audit Tool</span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-200 mb-6 leading-tight">
              Is Your Automation Stack{" "}
              <span className="bg-gradient-to-r from-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                a House of Cards?
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Enter the tools in your automation stack and get an instant professional
              health report — fragility score, key risks, and a concrete migration path.
            </p>
          </div>
        </section>

        {/* Input Card */}
        <section className="max-w-3xl mx-auto px-4 pb-8 -mt-4">
          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-zinc-200 mb-1">
                Your Automation Stack
              </h2>
              <p className="text-sm text-zinc-500">
                Add every tool involved in your automations — including the ones you wish
                you didn&apos;t have.
              </p>
            </div>

            {/* Chip Input */}
            <div
              className="min-h-[52px] w-full flex flex-wrap gap-2 items-center px-3 py-2.5 rounded-xl border border-zinc-700 bg-zinc-800/50 cursor-text mb-3 focus-within:border-zinc-500 transition-colors"
              onClick={() => inputRef.current?.focus()}
            >
              {tools.map((tool, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-zinc-700 bg-zinc-800 text-zinc-200 text-sm"
                >
                  {tool}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeTool(i);
                    }}
                    className="text-zinc-500 hover:text-zinc-200 transition-colors leading-none"
                    aria-label={`Remove ${tool}`}
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => {
                  if (inputValue.trim()) {
                    addTool(inputValue);
                    setInputValue("");
                  }
                }}
                placeholder={tools.length === 0 ? "Type a tool name and press Enter…" : ""}
                className="flex-1 min-w-[140px] bg-transparent text-zinc-200 placeholder:text-zinc-600 text-sm outline-none"
              />
            </div>

            {/* Quick Add */}
            <div className="flex flex-wrap gap-2 mb-6">
              {QUICK_ADD_TOOLS.map((tool) => (
                <button
                  key={tool}
                  onClick={() => addTool(tool)}
                  disabled={tools.map((t) => t.toLowerCase()).includes(tool.toLowerCase())}
                  className="px-3 py-1 rounded-full border border-zinc-700 text-zinc-400 text-xs hover:border-zinc-500 hover:text-zinc-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {tool}
                </button>
              ))}
            </div>

            {/* Context */}
            <div className="mb-6">
              <label className="block text-sm text-zinc-400 mb-2">
                Context{" "}
                <span className="text-zinc-600">(optional)</span>
              </label>
              <textarea
                rows={3}
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="e.g. We use Zapier to sync HubSpot contacts to Airtable, then trigger Slack alerts. About 15 active zaps."
                className="w-full px-3 py-2.5 rounded-xl border border-zinc-700 bg-zinc-800/50 text-zinc-200 placeholder:text-zinc-600 text-sm outline-none focus:border-zinc-500 transition-colors resize-none"
              />
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={tools.length === 0 || loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <BarChartIcon />
              Analyze Stack
            </button>
          </div>
        </section>

        {/* Results */}
        {(loading || result || error) && (
          <section ref={resultsRef} className="max-w-3xl mx-auto px-4 pb-16">
            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 sm:p-8">
              {loading && (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <Spinner />
                  <p className="text-zinc-400 text-sm">Analyzing your stack…</p>
                </div>
              )}

              {error && !loading && (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-400/10 border border-red-400/30 flex items-center justify-center">
                    <span className="text-red-400 text-lg">!</span>
                  </div>
                  <p className="text-red-400 text-sm font-medium">Analysis failed</p>
                  <p className="text-zinc-500 text-sm text-center max-w-sm">{error}</p>
                  <button
                    onClick={handleAnalyze}
                    className="mt-2 px-4 py-2 rounded-lg border border-zinc-700 text-zinc-300 text-sm hover:border-zinc-500 transition-colors"
                  >
                    Try again
                  </button>
                </div>
              )}

              {result && !loading && (
                <div className="space-y-8">
                  {/* Fragility Score */}
                  <div className="text-center">
                    <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
                      Fragility Score
                    </p>
                    <div
                      className={`inline-flex flex-col items-center gap-2 px-8 py-6 rounded-2xl border ${scoreBorderColor(result.score)} ${scoreBgColor(result.score)}`}
                    >
                      <span className={`text-7xl font-bold tabular-nums leading-none ${scoreColor(result.score)}`}>
                        {result.score}
                      </span>
                      <span className={`text-sm font-semibold tracking-wide ${scoreColor(result.score)}`}>
                        {result.label}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 mt-3">
                      0–40: Resilient · 41–70: At Risk · 71–100: House of Cards
                    </p>
                  </div>

                  <hr className="border-zinc-800" />

                  {/* Key Risks */}
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-widest mb-4">
                      Key Risks
                    </h3>
                    <ol className="space-y-3">
                      {result.risks.map((risk, i) => (
                        <li key={i} className="flex gap-3 text-sm text-zinc-300">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs text-zinc-500 font-mono">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{risk}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <hr className="border-zinc-800" />

                  {/* Migration Path */}
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-widest mb-4">
                      Migration Path
                    </h3>
                    <ol className="space-y-3">
                      {result.migrationPath.map((step, i) => (
                        <li key={i} className="flex gap-3 text-sm text-zinc-300">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs text-zinc-500 font-mono">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <hr className="border-zinc-800" />

                  {/* CTA */}
                  <div className="text-center">
                    <p className="text-zinc-400 text-sm">
                      Want a custom implementation plan?{" "}
                      <a
                        href="https://summitforgelabs.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-200 underline underline-offset-2 hover:text-white transition-colors font-medium"
                      >
                        Contact Summit Forge Labs
                      </a>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-3 text-center">
          <img src="/sfl-cog.png" alt="Summit Forge Labs" className="w-8 h-8 object-contain opacity-60" />
          <p className="text-xs text-zinc-400 font-semibold tracking-wide uppercase">Summit Forge Labs</p>
          <p className="text-xs text-zinc-500">AI automation and workflow specialists</p>
          <p className="text-xs text-zinc-600">
            2949 17 Ave SE, Calgary, Alberta T2A 0P7
            {" · "}
            <a href="tel:4039022179" className="hover:text-zinc-400 transition-colors">403-902-2179</a>
          </p>
          <p className="text-xs text-zinc-600">
            <a href="https://summitforgelabs.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">summitforgelabs.com</a>
            {" · "}
            <a href="mailto:townclaw@summitforgelabs.com" className="hover:text-zinc-400 transition-colors">townclaw@summitforgelabs.com</a>
          </p>
          <p className="text-xs text-zinc-700 max-w-xl mt-1">
            The Integration Health Check provides general information and is not professional advice. Results may contain errors or omissions. Summit Forge Labs does not guarantee accuracy and is not responsible for actions taken based on this tool. Inputs are not stored or shared.
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}
