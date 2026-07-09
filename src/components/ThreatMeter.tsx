/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SecurityStatus } from '../types';
import { Shield, ShieldAlert, AlertTriangle, Flame, ShieldAlert as GuardedIcon } from 'lucide-react';
import { Language, UI_TRANSLATIONS } from '../data/translations';

interface ThreatMeterProps {
  status: SecurityStatus;
  activeSignalsCount: number;
  lang: Language;
}

export const ThreatMeter: React.FC<ThreatMeterProps> = ({ status, activeSignalsCount, lang }) => {
  const { threatLevel, confidenceScore, overallState } = status;
  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  // Compute gauge configuration based on state
  const getThemeColor = (level: number) => {
    if (level <= 19) return { stroke: '#22c55e', text: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' };
    if (level <= 39) return { stroke: '#06b6d4', text: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' };
    if (level <= 69) return { stroke: '#eab308', text: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' };
    if (level <= 89) return { stroke: '#f97316', text: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' };
    return { stroke: '#ef4444', text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' };
  };

  const currentTheme = getThemeColor(threatLevel);

  // SVG Gauge calculations
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  // Arc is a semi-circle or slightly more (e.g. 240 degrees). Let's do 240 degrees.
  const angleRange = 240;
  const strokeDashoffset = circumference - (threatLevel / 100) * (circumference * (angleRange / 360));

  const getStatusIcon = () => {
    switch (overallState) {
      case 'Safe':
        return <Shield className="w-10 h-10 text-green-400 animate-pulse" />;
      case 'Guarded':
        return <GuardedIcon className="w-10 h-10 text-cyan-400" />;
      case 'Elevated':
        return <AlertTriangle className="w-10 h-10 text-yellow-400" />;
      case 'High':
        return <ShieldAlert className="w-10 h-10 text-orange-400" />;
      case 'Critical':
        return <Flame className="w-10 h-10 text-red-500 animate-bounce" />;
    }
  };

  const getLocalizedStateLabel = () => {
    switch (overallState) {
      case 'Safe':
        return t.threatStateSecure;
      case 'Guarded':
        return t.threatStateGuarded;
      case 'Elevated':
        return t.threatStateElevated;
      case 'High':
        return t.threatStateHigh;
      case 'Critical':
        return t.threatStateCritical;
      default:
        return overallState;
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/5 bg-[#0a0a0a] p-6 flex flex-col items-center">
      {/* Absolute Glow Background */}
      <div className={`absolute -top-12 -left-12 w-36 h-36 rounded-full blur-3xl opacity-10 transition-colors duration-500 ${currentTheme.bg}`} />
      
      <div className="w-full flex justify-between items-center mb-4">
        <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-400">
          {t.coreThreatLevel}
        </h2>
        <span className={`px-2.5 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider border ${currentTheme.bg} ${currentTheme.border} ${currentTheme.text}`}>
          SYS_MONITOR_ACTIVE
        </span>
      </div>

      {/* Main Dynamic Circular Gauge */}
      <div className="relative w-52 h-52 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-210 animate-fade-in" viewBox="0 0 200 200">
          {/* Track Arc */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.03)"
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (120 / 360)}
            strokeLinecap="round"
          />
          {/* Level Arc */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="transparent"
            stroke={currentTheme.stroke}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Dynamic Absolute Contents inside the gauge */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center mt-3">
          {getStatusIcon()}
          <div className="mt-2 flex items-baseline justify-center">
            <span className="text-5xl font-light font-sans text-white tracking-tighter">
              {threatLevel}
            </span>
            <span className="text-[10px] font-mono text-slate-600 ml-1">/100</span>
          </div>
          <p className={`text-[11px] font-bold tracking-[0.15em] uppercase mt-1 ${currentTheme.text}`}>
            {getLocalizedStateLabel()}
          </p>
        </div>
      </div>

      {/* Auxiliary Stats Row */}
      <div className="w-full grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
        <div className="text-center border-r border-white/5">
          <p className="text-[9px] font-mono uppercase text-slate-500 tracking-wider">
            {t.sensorConfidence}
          </p>
          <p className="text-lg font-mono font-light text-slate-200 mt-0.5">
            {confidenceScore}%
          </p>
          <div className="w-16 h-1 bg-white/5 rounded-full mx-auto mt-1.5 overflow-hidden">
            <div 
              className="h-full bg-orange-500 transition-all duration-500" 
              style={{ width: `${confidenceScore}%` }}
            />
          </div>
        </div>

        <div className="text-center">
          <p className="text-[9px] font-mono uppercase text-slate-500 tracking-wider">
            {t.activeSignals}
          </p>
          <p className={`text-lg font-mono font-light mt-0.5 ${activeSignalsCount > 0 ? 'text-orange-400' : 'text-emerald-400'}`}>
            {activeSignalsCount} {lang === 'ja' ? '件稼働中' : lang === 'de' ? 'aktiv' : lang === 'fr' ? 'actifs' : lang === 'es' ? 'activas' : 'active'}
          </p>
          <p className="text-[9px] text-slate-600 font-mono uppercase mt-0.5">
            {lang === 'ja' ? `全 ${DEFAULT_SIGNALS.length} 監視項目` : `out of ${DEFAULT_SIGNALS.length} ${t.rules}`}
          </p>
        </div>
      </div>
    </div>
  );
};

import { DEFAULT_SIGNALS } from '../data/signals';
