'use client';

import { useState, useRef, useCallback } from 'react';
import { techItems, categories, TechItem } from '@/data/tech-stack';
import { themes, Theme } from '@/data/themes';
import { TechIcon } from '@/components/TechIcon';

export default function Home() {
  const [handle, setHandle] = useState('');
  const [title, setTitle] = useState('Full Stack Developer');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [activeTheme, setActiveTheme] = useState<Theme>(themes[0]);
  const [activeCategory, setActiveCategory] = useState('languages');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const filteredItems = searchQuery
    ? techItems.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : techItems.filter(t => t.category === activeCategory);

  const selectedItems = techItems.filter(t => selected.has(t.id));

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const copyLink = useCallback(() => {
    const params = new URLSearchParams({
      h: handle,
      t: title,
      stack: Array.from(selected).join(','),
      theme: activeTheme.id,
    });
    const url = `${window.location.origin}?${params}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [handle, title, selected, activeTheme]);

  const groupedSelected: Record<string, TechItem[]> = {};
  selectedItems.forEach(item => {
    if (!groupedSelected[item.category]) groupedSelected[item.category] = [];
    groupedSelected[item.category].push(item);
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            StackCard
          </span>
          <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-full">beta</span>
        </div>
        <p className="text-zinc-500 text-sm hidden sm:block">
          Shareable tech stack cards for developers
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Builder */}
        <div className="space-y-6">
          {/* Identity */}
          <section className="bg-zinc-900 rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Your Identity</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-zinc-500 mb-1 block">Handle / Name</label>
                <input
                  type="text"
                  value={handle}
                  onChange={e => setHandle(e.target.value)}
                  placeholder="@yourhandle"
                  className="w-full bg-zinc-800 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-500 mb-1 block">Title / Role</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Full Stack Developer"
                  className="w-full bg-zinc-800 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                />
              </div>
            </div>
          </section>

          {/* Tech Picker */}
          <section className="bg-zinc-900 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Tech Stack</h2>
              {selected.size > 0 && (
                <button
                  onClick={() => setSelected(new Set())}
                  className="text-xs text-zinc-500 hover:text-red-400 transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Search */}
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full bg-zinc-800 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-sm"
            />

            {/* Category Tabs */}
            {!searchQuery && (
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                      activeCategory === cat.id
                        ? 'bg-violet-600 text-white'
                        : 'bg-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Tech Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-56 overflow-y-auto pr-1">
              {filteredItems.map(tech => (
                <button
                  key={tech.id}
                  onClick={() => toggle(tech.id)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                    selected.has(tech.id)
                      ? 'bg-violet-600/20 ring-2 ring-violet-500'
                      : 'bg-zinc-800 hover:bg-zinc-700'
                  }`}
                >
                  <TechIcon tech={tech} size="sm" />
                  <span className="text-[10px] text-zinc-400 truncate w-full text-center">{tech.name}</span>
                </button>
              ))}
            </div>

            {selected.size > 0 && (
              <p className="text-xs text-zinc-500 text-right">{selected.size} selected</p>
            )}
          </section>

          {/* Theme Picker */}
          <section className="bg-zinc-900 rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Theme</h2>
            <div className="grid grid-cols-5 gap-2">
              {themes.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => setActiveTheme(theme)}
                  className={`relative h-10 rounded-xl transition-all overflow-hidden ${
                    activeTheme.id === theme.id ? 'ring-2 ring-violet-500 scale-105' : 'hover:scale-102'
                  }`}
                  style={{ background: theme.gradient || '#000' }}
                  title={theme.name}
                >
                  {activeTheme.id === theme.id && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
            <p className="text-xs text-zinc-500 text-center">Theme: <span className="text-zinc-300">{activeTheme.name}</span></p>
          </section>
        </div>

        {/* Right: Preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Preview</h2>
            <button
              onClick={copyLink}
              className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
            >
              {copied ? '✓ Copied!' : '🔗 Share Link'}
            </button>
          </div>

          {/* Card */}
          <div
            ref={cardRef}
            className="rounded-2xl overflow-hidden aspect-[4/3] relative"
            style={{ background: activeTheme.gradient || '#000' }}
          >
            {/* Noise texture overlay */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`
            }} />

            <div className="relative h-full p-8 flex flex-col justify-between">
              {/* Top: Identity */}
              <div>
                <p className={`text-4xl font-bold ${activeTheme.textPrimary} mb-1`}>
                  {handle || '@yourhandle'}
                </p>
                <p className={`text-lg ${activeTheme.textSecondary}`}>
                  {title || 'Full Stack Developer'}
                </p>
              </div>

              {/* Middle: Tech stack grouped by category */}
              <div className="flex-1 flex flex-col justify-center gap-4 py-4">
                {selectedItems.length === 0 ? (
                  <div className={`text-center ${activeTheme.textSecondary} opacity-50`}>
                    <p className="text-3xl mb-2">🛠️</p>
                    <p className="text-sm">Select your tech stack →</p>
                  </div>
                ) : (
                  Object.entries(groupedSelected).map(([cat, items]) => {
                    const catMeta = categories.find(c => c.id === cat);
                    return (
                      <div key={cat}>
                        <p className={`text-xs uppercase tracking-widest ${activeTheme.textSecondary} mb-2 opacity-70`}>
                          {catMeta?.emoji} {catMeta?.name}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {items.map(tech => (
                            <span
                              key={tech.id}
                              className={`px-3 py-1 rounded-full text-sm font-medium border ${activeTheme.border}`}
                              style={{
                                backgroundColor: `${tech.color}22`,
                                color: tech.color,
                                borderColor: `${tech.color}44`,
                              }}
                            >
                              {tech.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Bottom: Watermark */}
              <div className="flex items-center justify-between">
                <span className={`text-xs ${activeTheme.textSecondary} opacity-40`}>
                  stackcard.dev
                </span>
                <span className={`text-xs font-medium ${activeTheme.accent}`}>
                  {selectedItems.length > 0 ? `${selectedItems.length} technologies` : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-zinc-900/50 rounded-xl p-4">
            <p className="text-xs text-zinc-500">
              💡 <span className="text-zinc-400">Tip:</span> Use the Share Link button to get a URL with your stack pre-loaded. Screenshot the card to share on Twitter, LinkedIn, or your GitHub README.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
