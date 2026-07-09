/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SecuritySignal } from '../types';
import { Network, Cpu, ShieldAlert, UserCheck, HelpCircle } from 'lucide-react';
import { Language, UI_TRANSLATIONS } from '../data/translations';

interface SignalsGridProps {
  signals: SecuritySignal[];
  onToggleSignal: (signalId: string) => void;
  lang: Language;
}

export const SignalsGrid: React.FC<SignalsGridProps> = ({ signals, onToggleSignal, lang }) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Network' | 'System' | 'User Activity' | 'Intel'>('All');
  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  const categories = ['All', 'Network', 'System', 'User Activity', 'Intel'] as const;

  const filteredSignals = activeTab === 'All' 
    ? signals 
    : signals.filter(s => s.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Network': return <Network className="w-4 h-4 text-emerald-400" />;
      case 'System': return <Cpu className="w-4 h-4 text-sky-400" />;
      case 'User Activity': return <UserCheck className="w-4 h-4 text-yellow-400" />;
      case 'Intel': return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      default: return <HelpCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'All':
        return lang === 'ja' ? 'すべて' : lang === 'fr' ? 'Tous' : lang === 'de' ? 'Alle' : lang === 'es' ? 'Todos' : 'All';
      case 'Network':
        return lang === 'ja' ? 'ネットワーク' : lang === 'fr' ? 'Réseau' : lang === 'de' ? 'Netzwerk' : lang === 'es' ? 'Red' : 'Network';
      case 'System':
        return lang === 'ja' ? 'システム' : lang === 'fr' ? 'Système' : lang === 'de' ? 'System' : lang === 'es' ? 'Sistema' : 'System';
      case 'User Activity':
        return lang === 'ja' ? 'ユーザー活動' : lang === 'fr' ? 'Activité' : lang === 'de' ? 'Aktivität' : lang === 'es' ? 'Actividad' : 'User Activity';
      case 'Intel':
        return lang === 'ja' ? '脅威インテル' : lang === 'fr' ? 'Intel' : lang === 'de' ? 'Intel' : lang === 'es' ? 'Intel' : 'Intel';
      default:
        return cat;
    }
  };

  return (
    <div className="rounded-xl border border-white/5 bg-[#0a0a0a] p-6 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-white">
            {t.telemetryTitle}
          </h2>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-1">
            {t.telemetryDesc}
          </p>
        </div>

        {/* Tab filters */}
        <div className="flex flex-wrap gap-1 bg-[#050505] p-1 rounded border border-white/5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-3 py-1 rounded text-[10px] font-mono font-medium tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === cat
                  ? 'bg-white/5 text-white'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Grid displaying the signals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pr-1 max-h-[480px]">
        {filteredSignals.map(signal => (
          <div
            key={signal.id}
            onClick={() => onToggleSignal(signal.id)}
            className={`group relative overflow-hidden p-4 rounded-lg border transition-all cursor-pointer select-none flex flex-col justify-between ${
              signal.value
                ? 'bg-orange-500/[0.02] border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.05)]'
                : 'bg-[#070707] border-white/5 hover:border-white/10'
            }`}
          >
            {/* Action Indicators */}
            <div className="flex justify-between items-start gap-3 mb-2">
              <div className="flex items-center gap-2">
                <span className={`p-1.5 rounded-lg ${signal.value ? 'bg-orange-500/10' : 'bg-white/[0.02]'}`}>
                  {getCategoryIcon(signal.category)}
                </span>
                <div>
                  <h3 className={`text-xs font-bold font-mono leading-tight uppercase ${signal.value ? 'text-orange-400' : 'text-slate-300 group-hover:text-slate-200'}`}>
                    {signal.name}
                  </h3>
                  <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mt-0.5 block">
                    {getCategoryLabel(signal.category)}
                  </span>
                </div>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${signal.value ? 'bg-orange-500 shadow-[0_0_6px_rgba(249,115,22,0.6)] animate-pulse' : 'bg-slate-700'}`} />
                <span className={`text-[9px] font-mono uppercase tracking-wider ${signal.value ? 'text-orange-400 font-semibold' : 'text-slate-500'}`}>
                  {signal.value ? t.triggered : t.secure}
                </span>
              </div>
            </div>

            {/* Signal Description */}
            <p className="text-[11px] text-slate-400 leading-relaxed mb-3 font-sans">
              {signal.description}
            </p>

            {/* Scientific Scoring Properties */}
            <div className="grid grid-cols-4 gap-1 pt-2 border-t border-white/5 text-center">
              <div>
                <span className="text-[8px] font-mono text-slate-600 uppercase tracking-wider block">{t.weight}</span>
                <span className="text-xs font-mono font-medium text-slate-400">{signal.weight}</span>
              </div>
              <div>
                <span className="text-[8px] font-mono text-slate-600 uppercase tracking-wider block">{t.conf}</span>
                <span className="text-xs font-mono font-medium text-slate-400">{signal.confidence}</span>
              </div>
              <div>
                <span className="text-[8px] font-mono text-slate-600 uppercase tracking-wider block">{t.sev}</span>
                <span className={`text-xs font-mono font-medium ${signal.severity >= 70 ? 'text-orange-400' : 'text-slate-400'}`}>
                  {signal.severity}
                </span>
              </div>
              <div>
                <span className="text-[8px] font-mono text-slate-600 uppercase tracking-wider block">{t.decay}</span>
                <span className="text-xs font-mono font-medium text-slate-400">{signal.decayRate}s</span>
              </div>
            </div>

            {/* Quick action helper overlay */}
            <div className="absolute right-2.5 bottom-2 text-[8px] font-mono uppercase tracking-wider text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity animate-fade-in">
              [{signal.value ? t.clear : t.trigger}]
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
