/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RiskPrediction } from '../types';
import { BrainCircuit, Info } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Language, UI_TRANSLATIONS } from '../data/translations';

interface PredictiveThreatCardProps {
  predictions: RiskPrediction[];
  lang: Language;
}

export const PredictiveThreatCard: React.FC<PredictiveThreatCardProps> = ({ predictions, lang }) => {
  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  const getLocalizedHorizon = (h: string) => {
    switch (h) {
      case '1 Hour': return t.horizon1h;
      case '24 Hours': return t.horizon24h;
      case '7 Days': return t.horizon7d;
      default: return h;
    }
  };

  const getLocalizedVector = (v: string) => {
    switch (v) {
      case 'Exfiltration':
        return lang === 'ja' ? 'データ流出' : lang === 'fr' ? 'Exfiltration' : lang === 'de' ? 'Exfiltration' : lang === 'es' ? 'Exfiltración' : 'Exfiltration';
      case 'Privilege Escalation':
        return lang === 'ja' ? '特権昇格' : lang === 'fr' ? 'Élévation de Privilèges' : lang === 'de' ? 'Rechteausweitung' : lang === 'es' ? 'Elevación de Privilegios' : 'Privilege Escalation';
      case 'Local Exploitation':
        return lang === 'ja' ? 'ローカル攻撃' : lang === 'fr' ? 'Exploitation Locale' : lang === 'de' ? 'Lokale Ausnutzung' : lang === 'es' ? 'Explotación Local' : 'Local Exploitation';
      case 'C2 Handshake':
        return lang === 'ja' ? 'C2通信' : lang === 'fr' ? 'Négociation C2' : lang === 'de' ? 'C2-Handshake' : lang === 'es' ? 'Conexión C2' : 'C2 Handshake';
      case 'Baseline Surface':
        return lang === 'ja' ? '基盤露出面' : lang === 'fr' ? 'Surface de Base' : lang === 'de' ? 'Baseline-Oberfläche' : lang === 'es' ? 'Superficie de Base' : 'Baseline Surface';
      default:
        return v;
    }
  };

  // Convert predictions to recharts data format
  const chartData = predictions.map(p => ({
    name: getLocalizedHorizon(p.horizon),
    Probability: p.probability,
  }));

  return (
    <div className="rounded-xl border border-white/5 bg-[#0a0a0a] p-6 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-white flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-orange-500" />
            {t.predictiveTitle}
          </h2>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-1">
            {t.predictiveDesc}
          </p>
        </div>
        <span className="text-[9px] font-mono text-orange-400 uppercase tracking-widest font-bold">
          [λ-ENGINE V2]
        </span>
      </div>

      {/* Grid of Predictions */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {predictions.map(pred => {
          const getProbColor = (p: number) => {
            if (p <= 20) return 'text-emerald-400';
            if (p <= 50) return 'text-yellow-400';
            if (p <= 80) return 'text-orange-400';
            return 'text-red-500';
          };

          return (
            <div key={pred.horizon} className="bg-[#070707] border border-white/5 p-3 rounded-lg flex flex-col justify-between">
              <div>
                <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wider block">{getLocalizedHorizon(pred.horizon)}</span>
                <span className={`text-xl font-mono font-light block mt-1 ${getProbColor(pred.probability)}`}>
                  {pred.probability}%
                </span>
              </div>
              <div className="mt-2 pt-1.5 border-t border-white/5">
                <span className="text-[8px] font-mono text-slate-600 block uppercase tracking-wider">{t.vectors}</span>
                <p className="text-[9px] text-slate-400 font-mono uppercase truncate mt-0.5">
                  {pred.dominantVectors.map(getLocalizedVector).join(', ')}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Probability Chart */}
      <div className="flex-1 min-h-[140px] mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorProb" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#475569" fontSize={9} fontFamily="monospace" />
            <YAxis stroke="#475569" fontSize={9} fontFamily="monospace" domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: '#0a0a0a', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '6px' }}
              labelStyle={{ color: '#94a3b8', fontFamily: 'monospace', fontSize: '10px' }}
              itemStyle={{ color: '#f97316', fontFamily: 'monospace', fontSize: '10px' }}
            />
            <Area type="monotone" dataKey="Probability" stroke="#f97316" strokeWidth={1.5} fillOpacity={1} fill="url(#colorProb)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Model explanation panel */}
      <div className="bg-white/[0.02] border border-white/5 rounded p-3.5 flex items-start gap-3">
        <Info className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-[9px] font-mono font-bold tracking-widest uppercase text-orange-400">{t.hazardTitle}</h4>
          <p className="text-[10px] text-slate-400 leading-relaxed mt-1 font-sans">
            {t.hazardDesc}
            <code className="block mt-1.5 bg-[#050505] p-1.5 rounded text-[8px] text-orange-300 overflow-x-auto border border-white/5 font-mono">
              {"P(T <= t) = 1 - exp( - integral(0 to t) lambda(tau) d_tau ) * product(over g) mu_g"}
            </code>
            {lang === 'ja' ? 'ここで lambda(tau) はアクティブで減衰補正されたシグナルの合計であり、mu_g はグループ化されたアラートの相乗的な相関修飾子です。' :
             lang === 'fr' ? 'Où lambda(tau) est la somme des signaux actifs ajustés en fonction de la décroissance, et mu_g est le modificateur de corrélation synergique pour les alertes groupées.' :
             lang === 'de' ? 'Dabei ist lambda(tau) die Summe der aktiven, abklingbereinigten Signale, und mu_g ist der synergetische Korrelationsmodifikator für gruppierte Alarme.' :
             lang === 'es' ? 'Donde lambda(tau) es la suma de las señales activas ajustadas por decaimiento, y mu_g es el modificador de correlación sinérgica para alertas agrupadas.' :
             'Where lambda(tau) is the summation of active decay-adjusted signals, and mu_g is the synergetic correlation modifier for grouped alerts.'}
          </p>
        </div>
      </div>
    </div>
  );
};
