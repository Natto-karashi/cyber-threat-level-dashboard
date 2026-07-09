/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TelemetryEvent, ThreatSeverity } from '../types';
import { Clock, ShieldAlert, CheckCircle, ChevronRight, X } from 'lucide-react';
import { Language, UI_TRANSLATIONS } from '../data/translations';

interface TimelineSectionProps {
  events: TelemetryEvent[];
  onClearEvents: () => void;
  lang: Language;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ events, onClearEvents, lang }) => {
  const [selectedEvent, setSelectedEvent] = useState<TelemetryEvent | null>(null);
  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  const getLocalizedSeverityLabel = (sev: ThreatSeverity) => {
    switch (sev) {
      case 'Low': return lang === 'ja' ? '低' : lang === 'fr' ? 'Faible' : lang === 'de' ? 'Niedrig' : lang === 'es' ? 'Bajo' : 'LOW';
      case 'Medium': return lang === 'ja' ? '中' : lang === 'fr' ? 'Moyen' : lang === 'de' ? 'Mittel' : lang === 'es' ? 'Medio' : 'MEDIUM';
      case 'High': return lang === 'ja' ? '高' : lang === 'fr' ? 'Élevé' : lang === 'de' ? 'Hoch' : lang === 'es' ? 'Alto' : 'HIGH';
      case 'Critical': return lang === 'ja' ? '危険' : lang === 'fr' ? 'Critique' : lang === 'de' ? 'Kritisch' : lang === 'es' ? 'Crítico' : 'CRITICAL';
    }
  };

  const getSeverityBadge = (severity: ThreatSeverity) => {
    switch (severity) {
      case 'Low':
        return <span className="bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-mono px-1.5 py-0.5 rounded">{getLocalizedSeverityLabel(severity)}</span>;
      case 'Medium':
        return <span className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-[10px] font-mono px-1.5 py-0.5 rounded">{getLocalizedSeverityLabel(severity)}</span>;
      case 'High':
        return <span className="bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-mono px-1.5 py-0.5 rounded">{getLocalizedSeverityLabel(severity)}</span>;
      case 'Critical':
        return <span className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono px-1.5 py-0.5 rounded animate-pulse">{getLocalizedSeverityLabel(severity)}</span>;
    }
  };

  const formatTime = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toTimeString().split(' ')[0]; // HH:MM:SS
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'Network': return lang === 'ja' ? 'ネットワーク' : lang === 'fr' ? 'Réseau' : lang === 'de' ? 'Netzwerk' : lang === 'es' ? 'Red' : 'Network';
      case 'System': return lang === 'ja' ? 'システム' : lang === 'fr' ? 'Système' : lang === 'de' ? 'System' : lang === 'es' ? 'Sistema' : 'System';
      case 'User Activity': return lang === 'ja' ? 'ユーザー活動' : lang === 'fr' ? 'Activité' : lang === 'de' ? 'Aktivität' : lang === 'es' ? 'Actividad' : 'User Activity';
      case 'Intel': return lang === 'ja' ? '脅威インテル' : lang === 'fr' ? 'Intel' : lang === 'de' ? 'Intel' : lang === 'es' ? 'Intel' : 'Intel';
      default: return cat;
    }
  };

  const getLocalizedUrgency = (urg: string) => {
    switch (urg) {
      case 'Immediate': return lang === 'ja' ? '直ちに対処' : lang === 'fr' ? 'Immédiat' : lang === 'de' ? 'Sofort' : lang === 'es' ? 'Inmediato' : 'Immediate';
      case 'Scheduled': return lang === 'ja' ? '計画的な対処' : lang === 'fr' ? 'Planifié' : lang === 'de' ? 'Geplant' : lang === 'es' ? 'Programado' : 'Scheduled';
      case 'Low Priority': return lang === 'ja' ? '低優先度' : lang === 'fr' ? 'Priorité Basse' : lang === 'de' ? 'Niedrige Priorität' : lang === 'es' ? 'Prioridad Baja' : 'Low Priority';
      default: return urg;
    }
  };

  return (
    <div className="rounded-xl border border-white/5 bg-[#0a0a0a] p-6 flex flex-col h-full relative">
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/5">
        <div>
          <h2 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-500" />
            {t.timelineTitle}
          </h2>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-1">
            {t.timelineDesc}
          </p>
        </div>
        {events.length > 0 && (
          <button 
            onClick={onClearEvents}
            className="text-[9px] font-mono uppercase tracking-wider text-slate-400 hover:text-orange-400 transition-all cursor-pointer"
          >
            {t.flushLogs}
          </button>
        )}
      </div>

      {events.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <CheckCircle className="w-12 h-12 text-emerald-500/30 mb-3 animate-pulse" />
          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">{t.baselineSecured}</p>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider max-w-xs mt-1.5">
            {t.baselineSecuredDesc}
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[360px] pr-1">
          {events.map(event => (
            <div
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="group p-3 rounded-lg border border-white/5 bg-[#070707] hover:bg-white/[0.02] hover:border-white/10 transition-all cursor-pointer flex items-center justify-between gap-4 animate-fade-in"
            >
              <div className="flex items-center gap-3">
                <span className={`p-1.5 rounded ${
                  event.severity === 'Critical' ? 'bg-red-500/10 text-red-400' :
                  event.severity === 'High' ? 'bg-orange-500/10 text-orange-400' :
                  event.severity === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-green-500/10 text-green-400'
                }`}>
                  <ShieldAlert className="w-4 h-4" />
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] font-mono text-slate-500">
                      {formatTime(event.timestamp)}
                    </span>
                    {getSeverityBadge(event.severity)}
                    <span className="text-[8px] font-mono bg-white/[0.02] text-slate-400 px-1.5 py-0.2 rounded border border-white/5 uppercase tracking-wider">
                      {getCategoryLabel(event.category)}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-200 mt-1 font-mono group-hover:text-white uppercase tracking-wider">
                    {event.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5 truncate max-w-[280px] sm:max-w-[400px]">
                    {event.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-slate-500 group-hover:text-slate-300">
                <span className="text-[9px] font-mono uppercase tracking-wider hidden sm:inline">{t.inspect}</span>
                <ChevronRight className="w-4 h-4 text-orange-500" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Forensic Inspector Overlay */}
      {selectedEvent && (
        <div className="absolute inset-0 z-20 rounded-xl bg-[#0a0a0a]/95 border border-white/10 p-6 flex flex-col justify-between overflow-y-auto animate-fade-in">
          <div>
            <div className="flex justify-between items-start mb-4 pb-2 border-b border-white/5">
              <div>
                <span className="text-[9px] font-mono text-orange-500 block uppercase tracking-widest font-bold">{t.forensicReportDetail}</span>
                <h3 className="text-xs font-bold text-white font-mono mt-1 uppercase tracking-wider">{selectedEvent.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedEvent(null)}
                className="p-1 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">&gt;&gt; {lang === 'ja' ? 'シグナル説明' : 'SIGNAL DESCRIPTION'}</span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans mt-1">{selectedEvent.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.01] p-3 rounded border border-white/5">
                  <span className="text-[9px] font-mono text-red-400 font-semibold block uppercase tracking-widest">{t.whyItMatters}</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1 font-sans">{selectedEvent.whyItMatters}</p>
                </div>
                <div className="bg-white/[0.01] p-3 rounded border border-white/5">
                  <span className="text-[9px] font-mono text-cyan-400 font-semibold block uppercase tracking-widest">{t.currentImpact}</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1 font-sans">{selectedEvent.currentImpact}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.01] p-3 rounded border border-white/5">
                  <span className="text-[9px] font-mono text-orange-400 font-semibold block uppercase tracking-widest">{t.futureImpact}</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1 font-sans">{selectedEvent.futureImpact}</p>
                </div>
                <div className="bg-white/[0.01] p-3 rounded border border-white/5">
                  <span className="text-[9px] font-mono text-emerald-400 font-semibold block uppercase tracking-widest">{t.suggestedAction}</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1 font-sans">{selectedEvent.suggestedAction}</p>
                </div>
              </div>

              <div className="flex justify-between items-center bg-[#050505] px-4 py-2.5 rounded border border-white/5">
                <div>
                  <span className="text-[8px] font-mono text-slate-500 block uppercase tracking-wider">{t.estimatedUrgency}</span>
                  <span className={`text-[10px] font-mono font-bold tracking-wider ${
                    selectedEvent.urgency === 'Immediate' ? 'text-red-400 animate-pulse' :
                    selectedEvent.urgency === 'Scheduled' ? 'text-yellow-400' : 'text-green-400'
                  }`}>{getLocalizedUrgency(selectedEvent.urgency).toUpperCase()}</span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-slate-500 block uppercase tracking-wider">{t.threatImpact}</span>
                  <span className="text-[10px] font-mono font-bold text-red-400 tracking-wider">+{selectedEvent.scoreImpact} SCORE</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setSelectedEvent(null)}
            className="w-full mt-6 py-2 bg-white/5 hover:bg-white/10 text-slate-300 font-mono text-xs uppercase tracking-widest rounded border border-white/10 hover:border-white/20 transition-all cursor-pointer"
          >
            {t.dismissReport}
          </button>
        </div>
      )}
    </div>
  );
};
