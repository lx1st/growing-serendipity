"use client";

import { useState } from "react";
import { members } from "@/lib/members";

function getInitials(name: string): string {
  const trimmed = name.trim();
  // For CJK names, take first char; for Latin, take first letters of words
  if (/[\u4e00-\u9fff]/.test(trimmed[0])) {
    return trimmed[0];
  }
  return trimmed
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function highlight(text: string, query: string): React.ReactNode {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-cyan-400/20 text-cyan-300 rounded px-0.5">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = members.filter((m) => {
    if (!query) return true;
    return m.seeking.some((s) =>
      s.toLowerCase().includes(query.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-10 max-w-3xl mx-auto">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
          <span className="text-xs text-cyan-400 uppercase tracking-widest font-medium">
            Skill Exchange · Seattle
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-2">
          Growing Serendipity
        </h1>
        <p className="text-zinc-400 mt-1 text-sm">
          A curated skill exchange for interesting humans
        </p>

        {/* Search */}
        <div className="mt-6 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">
            ⌕
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by what people are seeking…"
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-8 pr-4 py-2.5 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition"
          />
          {query && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500">
              {filtered.length} match{filtered.length !== 1 ? "es" : ""}
            </span>
          )}
        </div>
      </header>

      {/* Member List */}
      <main className="max-w-3xl mx-auto px-6 py-6 space-y-3">
        {filtered.length === 0 && (
          <p className="text-zinc-500 text-sm py-8 text-center">
            No members found for &ldquo;{query}&rdquo;
          </p>
        )}

        {filtered.map((member) => (
          <div
            key={member.name}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex gap-4 hover:border-zinc-700 transition"
          >
            {/* Avatar */}
            <div className="flex-shrink-0 w-11 h-11 rounded-full bg-cyan-900/40 border border-cyan-800/50 flex items-center justify-center text-cyan-300 font-semibold text-sm">
              {getInitials(member.name)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-semibold text-white text-base">
                  {member.name}
                </span>
                <span className="text-zinc-400 text-sm truncate">
                  {member.bio}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-3 mt-2">
                {/* Offers */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs text-zinc-500 font-medium">
                    Offers
                  </span>
                  {member.expertise.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full border border-zinc-700 text-zinc-300 bg-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <span className="text-zinc-700 text-xs self-center">·</span>

                {/* Seeking */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs text-zinc-500 font-medium">
                    Seeking
                  </span>
                  {member.seeking.length === 0 ? (
                    <span className="text-xs px-2 py-0.5 rounded-full border border-zinc-800 text-zinc-600 italic">
                      — TBD —
                    </span>
                  ) : (
                    member.seeking.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs px-2 py-0.5 rounded-full border transition ${
                          query &&
                          tag.toLowerCase().includes(query.toLowerCase())
                            ? "border-cyan-500/60 text-cyan-300 bg-cyan-950/40"
                            : "border-zinc-700 text-zinc-300 bg-zinc-800"
                        }`}
                      >
                        {highlight(tag, query)}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto px-6 py-8 border-t border-zinc-900 mt-4">
        <p className="text-zinc-600 text-xs text-center">
          Growing Serendipity &bull; Invite only
        </p>
      </footer>
    </div>
  );
}
