export interface Theme {
  id: string;
  name: string;
  background: string;
  cardBackground: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  border: string;
  gradient?: string;
  pattern?: string;
}

export const themes: Theme[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    background: 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900',
    cardBackground: 'bg-slate-900/80',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-400',
    accent: 'text-purple-400',
    border: 'border-purple-500/30',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
  },
  {
    id: 'aurora',
    name: 'Aurora',
    background: 'bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900',
    cardBackground: 'bg-emerald-950/80',
    textPrimary: 'text-white',
    textSecondary: 'text-emerald-300',
    accent: 'text-cyan-400',
    border: 'border-emerald-500/30',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #115e59 50%, #164e63 100%)',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    background: 'bg-gradient-to-br from-orange-600 via-rose-600 to-purple-700',
    cardBackground: 'bg-black/40',
    textPrimary: 'text-white',
    textSecondary: 'text-orange-200',
    accent: 'text-yellow-300',
    border: 'border-orange-400/30',
    gradient: 'linear-gradient(135deg, #ea580c 0%, #e11d48 50%, #7c3aed 100%)',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    background: 'bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900',
    cardBackground: 'bg-blue-950/80',
    textPrimary: 'text-white',
    textSecondary: 'text-blue-300',
    accent: 'text-cyan-400',
    border: 'border-blue-500/30',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #312e81 100%)',
  },
  {
    id: 'forest',
    name: 'Forest',
    background: 'bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900',
    cardBackground: 'bg-green-950/80',
    textPrimary: 'text-white',
    textSecondary: 'text-green-300',
    accent: 'text-lime-400',
    border: 'border-green-500/30',
    gradient: 'linear-gradient(135deg, #14532d 0%, #064e3b 50%, #134e4a 100%)',
  },
  {
    id: 'neon',
    name: 'Neon',
    background: 'bg-black',
    cardBackground: 'bg-black',
    textPrimary: 'text-white',
    textSecondary: 'text-pink-400',
    accent: 'text-cyan-400',
    border: 'border-pink-500',
    gradient: 'linear-gradient(135deg, #000000 0%, #0f0f0f 100%)',
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    background: 'bg-gradient-to-br from-zinc-900 to-zinc-800',
    cardBackground: 'bg-zinc-900/90',
    textPrimary: 'text-white',
    textSecondary: 'text-zinc-400',
    accent: 'text-zinc-200',
    border: 'border-zinc-600',
    gradient: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',
  },
  {
    id: 'candy',
    name: 'Candy',
    background: 'bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500',
    cardBackground: 'bg-white/20',
    textPrimary: 'text-white',
    textSecondary: 'text-pink-100',
    accent: 'text-yellow-300',
    border: 'border-white/30',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #a855f7 50%, #6366f1 100%)',
  },
  {
    id: 'matrix',
    name: 'Matrix',
    background: 'bg-black',
    cardBackground: 'bg-black/90',
    textPrimary: 'text-green-400',
    textSecondary: 'text-green-600',
    accent: 'text-green-300',
    border: 'border-green-500/50',
    gradient: 'linear-gradient(135deg, #000000 0%, #052e16 50%, #000000 100%)',
  },
  {
    id: 'light',
    name: 'Light',
    background: 'bg-gradient-to-br from-slate-100 to-slate-200',
    cardBackground: 'bg-white/90',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    accent: 'text-blue-600',
    border: 'border-slate-300',
    gradient: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
  },
];

export function getThemeById(id: string): Theme {
  return themes.find(t => t.id === id) || themes[0];
}
