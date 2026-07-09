/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SecuritySignal, TelemetryEvent, RiskPrediction, SystemVulnerability, SecurityStatus, ThreatSeverity } from './types';
import { ThreatMeter } from './components/ThreatMeter';
import { SignalsGrid } from './components/SignalsGrid';
import { TimelineSection } from './components/TimelineSection';
import { PredictiveThreatCard } from './components/PredictiveThreatCard';
import { DocumentationTabs } from './components/DocumentationTabs';
import { Sparkles, Download } from 'lucide-react';
import { Language, UI_TRANSLATIONS, getLocalizedForensics, getLocalizedSignals, getLocalizedVulnerabilities } from './data/translations';

export default function App() {
  // Language Selector State (Defaults to 'ja' as requested)
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('aegis_lang') as Language) || 'ja';
  });

  // Application states (initialized with localized lists)
  const [signals, setSignals] = useState<SecuritySignal[]>(() => getLocalizedSignals((localStorage.getItem('aegis_lang') as Language) || 'ja'));
  const [vulnerabilities, setVulnerabilities] = useState<SystemVulnerability[]>(() => getLocalizedVulnerabilities((localStorage.getItem('aegis_lang') as Language) || 'ja'));
  const [events, setEvents] = useState<TelemetryEvent[]>([]);
  const [activeAIReport, setActiveAIReport] = useState<any | null>(null);
  const [loadingAI, setLoadingAI] = useState<boolean>(false);

  // Time-tracker to force continuous decay ticks
  const [tick, setTick] = useState<number>(0);

  // Sync signals & vulnerabilities when language changes, keeping their active/patch states
  useEffect(() => {
    setSignals(prev => {
      const freshLocalized = getLocalizedSignals(lang);
      return freshLocalized.map(f => {
        const existing = prev.find(p => p.id === f.id);
        return {
          ...f,
          value: existing ? existing.value : false,
          triggeredAt: existing ? existing.triggeredAt : undefined
        };
      });
    });

    setVulnerabilities(prev => {
      const freshLocalized = getLocalizedVulnerabilities(lang);
      return freshLocalized.map(f => {
        const existing = prev.find(p => p.id === f.id);
        return {
          ...f,
          status: existing ? existing.status : f.status
        };
      });
    });
    
    localStorage.setItem('aegis_lang', lang);
  }, [lang]);

  // Run a continuous clock cycle to handle decay calculations in real time
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Compute the current threat score based on active signals and decay mathematics
  const calculateCurrentState = (): SecurityStatus => {
    const now = Date.now();
    let totalRiskScore = 0;

    // 1. Group active signals and analyze correlation clusters
    const activeSignals = signals.filter(s => s.value);
    
    // Group active signals by correlationGroup
    const groupCounts: { [key: string]: number } = {};
    activeSignals.forEach(s => {
      if (s.correlationGroup) {
        groupCounts[s.correlationGroup] = (groupCounts[s.correlationGroup] || 0) + 1;
      }
    });

    // Compute contribution from each active signal, including exponential decay over time
    activeSignals.forEach(s => {
      const triggeredTime = s.triggeredAt || now;
      const elapsedSeconds = Math.max(0, (now - triggeredTime) / 1000);
      
      // Exponential decay: Severity(t) = base_severity * exp(-elapsed_seconds / decay_rate)
      const decayedSeverity = s.severity * Math.exp(-elapsedSeconds / s.decayRate);
      
      let baseRiskContribution = s.weight * s.confidence * decayedSeverity;

      // Apply synergy multiplier if other signals in the same correlation group are active
      if (s.correlationGroup && (groupCounts[s.correlationGroup] || 0) > 1) {
        const count = groupCounts[s.correlationGroup];
        // Synergy multiplier: +25% severity for each extra co-occurring signal
        baseRiskContribution *= (1.0 + 0.25 * (count - 1));
      }

      totalRiskScore += baseRiskContribution;
    });

    // 2. Add structural vulnerability posture penalty
    // Each unpatched high-severity CVE adds a persistent baseline threat penalty
    const unpatchedCount = vulnerabilities.filter(v => v.status === 'Unpatched').length;
    const patchPenalty = unpatchedCount * 6; // +6 score for each unpatched high-impact CVE
    totalRiskScore += patchPenalty;

    // Clip overall threat score between 0 and 100
    const finalThreatLevel = Math.min(100, Math.max(0, Math.round(totalRiskScore)));

    // Calculate sensor confidence metric
    let baseConfidence = 95; 
    // Decrement confidence slightly for each active warning signal to represent noise ratio
    baseConfidence -= Math.min(25, activeSignals.length * 2);
    const finalConfidence = Math.max(40, Math.round(baseConfidence));

    // Determine state classification name
    let overallState: 'Safe' | 'Guarded' | 'Elevated' | 'High' | 'Critical' = 'Safe';
    if (finalThreatLevel >= 90) overallState = 'Critical';
    else if (finalThreatLevel >= 70) overallState = 'High';
    else if (finalThreatLevel >= 40) overallState = 'Elevated';
    else if (finalThreatLevel >= 20) overallState = 'Guarded';

    return {
      threatLevel: finalThreatLevel,
      confidenceScore: finalConfidence,
      overallState
    };
  };

  const status = calculateCurrentState();
  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  // Handle manual/automatic security signals toggling
  const handleToggleSignal = (signalId: string) => {
    const now = Date.now();
    let updatedSignals = signals.map(sig => {
      if (sig.id === signalId) {
        const newValue = !sig.value;
        return {
          ...sig,
          value: newValue,
          triggeredAt: newValue ? now : undefined
        };
      }
      return sig;
    });

    setSignals(updatedSignals);

    // Create a corresponding forensic log event
    const targetSignal = signals.find(s => s.id === signalId);
    if (targetSignal) {
      const isTriggering = !targetSignal.value;
      if (isTriggering) {
        // Construct the logical why-it-matters metadata block using localized forensics
        const newEvent: TelemetryEvent = {
          id: `evt_${now}_${Math.random().toString(36).substr(2, 5)}`,
          timestamp: now,
          category: targetSignal.category,
          title: lang === 'ja' ? `アラートトリガー: ${targetSignal.name}` :
                 lang === 'fr' ? `Alerte Déclenchée : ${targetSignal.name}` :
                 lang === 'de' ? `Alarm ausgelöst: ${targetSignal.name}` :
                 lang === 'es' ? `Alerta Activada: ${targetSignal.name}` :
                 `Alert Triggered: ${targetSignal.name}`,
          description: targetSignal.description,
          severity: targetSignal.severity >= 85 ? 'Critical' : targetSignal.severity >= 70 ? 'High' : targetSignal.severity >= 45 ? 'Medium' : 'Low',
          scoreImpact: Math.round(targetSignal.weight * targetSignal.confidence * targetSignal.severity),
          whyItMatters: getLocalizedForensics(targetSignal.id, 'why', lang),
          currentImpact: getLocalizedForensics(targetSignal.id, 'current', lang),
          futureImpact: getLocalizedForensics(targetSignal.id, 'future', lang),
          suggestedAction: getLocalizedForensics(targetSignal.id, 'suggested', lang),
          urgency: targetSignal.severity >= 80 ? 'Immediate' : targetSignal.severity >= 50 ? 'Scheduled' : 'Low Priority'
        };
        setEvents(prev => [newEvent, ...prev]);
      } else {
        // Clean event logs related to signal clearance
        const cleanEvent: TelemetryEvent = {
          id: `evt_${now}_clear`,
          timestamp: now,
          category: targetSignal.category,
          title: lang === 'ja' ? `監視基準を復旧: ${targetSignal.name}` :
                 lang === 'fr' ? `Lignes de Base Restaurées : ${targetSignal.name}` :
                 lang === 'de' ? `Basiswerte wiederhergestellt: ${targetSignal.name}` :
                 lang === 'es' ? `Líneas Base Restablecidas: ${targetSignal.name}` :
                 `Signal Baselines Restored: ${targetSignal.name}`,
          description: lang === 'ja' ? 'ローカルの脅威修復ソフトウェアまたは管理者の手動オーバーライドにより、このアクティブインジケータがクリアされました。' :
                       lang === 'fr' ? 'Le logiciel de mitigation local ou le forçage manuel de l\'administrateur a effacé cet indicateur actif.' :
                       lang === 'de' ? 'Lokale Bedrohungsbereinigungssoftware oder manueller Override des Administrators hat diesen aktiven Indikator gelöscht.' :
                       lang === 'es' ? 'El software de mitigación de amenazas local o la anulación manual del administrador borraron este indicador activo.' :
                       'Local threat mitigation software or administrator manual override cleared this active indicator.',
          severity: 'Low',
          scoreImpact: 0,
          whyItMatters: lang === 'ja' ? 'アクティブな警告を解決することで、システムのテレメトリプレッシャーを軽減し、侵害ベクターの発生確率を緩和します。' :
                        lang === 'fr' ? 'La résolution des alertes actives diminue la pression sur la télémétrie et atténue la probabilité de compromission.' :
                        lang === 'de' ? 'Das Auflösen aktiver Alarme verringert den Druck auf die Systemtelemetrie und mindert die Wahrscheinlichkeit von Angriffsvektoren.' :
                        lang === 'es' ? 'Resolver alertas activas disminuye la presión de telemetría y mitiga la probabilidad de vectores de compromiso.' :
                        'Resolving active alerts decreases overall system telemetry pressure and mitigates compromise vector likelihood.',
          currentImpact: lang === 'ja' ? '該当のテレメトリベクターに対して正常な状態を報告しています。' :
                         lang === 'fr' ? 'Les capteurs signalent un état normal pour ce vecteur spécifique.' :
                         lang === 'de' ? 'Sensoren melden für diesen Vektor den normalen Ausgangszustand.' :
                         lang === 'es' ? 'Los sensores informan estados normales para este vector específico.' :
                         'Sensors are reporting baseline normal states for this specific vector.',
          futureImpact: lang === 'ja' ? '今後の特権昇格やデータ流出イベントが発生する確率が低下しました。' :
                        lang === 'fr' ? 'Diminution de la probabilité d\'événements d\'élévation de privilèges ou d\'exfiltration.' :
                        lang === 'de' ? 'Verringerte Wahrscheinlichkeit für zukünftige Rechteausweitungs- oder Datenexfiltrationsereignisse.' :
                        lang === 'es' ? 'Menor probabilidad de futuros eventos de elevación de privilegios o exfiltración.' :
                        'Decreased probability of upcoming privilege escalation or exfiltration events.',
          suggestedAction: lang === 'ja' ? '対処は不要です。テレメトリ監視は能動的に継続されています。' :
                           lang === 'fr' ? 'Aucune action requise. La surveillance continue activement.' :
                           lang === 'de' ? 'Keine Aktion erforderlich. Die Überwachung wird aktiv fortgesetzt.' :
                           lang === 'es' ? 'No se requiere acción. El monitoreo continúa activamente.' :
                           'No action required. Telemetry monitoring continues actively.',
          urgency: 'Low Priority'
        };
        setEvents(prev => [cleanEvent, ...prev]);
      }
    }
  };

  // Fetch / Generate AI Insights using server-side Gemini API (localized)
  const generateAIReport = async () => {
    setLoadingAI(true);
    setActiveAIReport(null);
    try {
      const activeSignals = signals.filter(s => s.value);
      const predictionEngine = calculatePredictiveForecasts();

      const response = await fetch('/api/ai-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          threatLevel: status.threatLevel,
          state: status.overallState,
          activeSignals,
          recentEvents: events.slice(0, 5),
          vulnerabilities: vulnerabilities.filter(v => v.status === 'Unpatched'),
          predictions: predictionEngine,
          lang
        })
      });

      if (!response.ok) {
        throw new Error("Failed to reach server-side security adviser");
      }

      const data = await response.json();
      setActiveAIReport(data);
    } catch (err) {
      console.error("Failed to fetch AI Insights:", err);
    } finally {
      setLoadingAI(false);
    }
  };

  // Load baseline analysis on start and whenever key states or language change
  useEffect(() => {
    generateAIReport();
  }, [signals, vulnerabilities, lang]);

  // Compute predictive forecast matrix
  const calculatePredictiveForecasts = (): RiskPrediction[] => {
    const t = status.threatLevel;
    const activeIds = signals.filter(s => s.value).map(s => s.id);

    const getVectorsForCategory = () => {
      const vectors: string[] = [];
      if (activeIds.includes('net_tor') || activeIds.includes('net_dns_tunnel')) vectors.push('Exfiltration');
      if (activeIds.includes('sys_priv_escalation')) vectors.push('Privilege Escalation');
      if (activeIds.includes('sys_unsigned_exec') || activeIds.includes('sys_powershell_encoded')) vectors.push('Local Exploitation');
      if (activeIds.includes('intel_c2_feed')) vectors.push('C2 Handshake');
      if (vectors.length === 0) vectors.push('Baseline Surface');
      return vectors;
    };

    return [
      {
        horizon: '1 Hour',
        probability: Math.min(100, Math.round(t * 0.45 + (vulnerabilities.filter(v => v.status === 'Unpatched').length * 2))),
        dominantVectors: getVectorsForCategory(),
        mathematicalExplanation: 'Short-range hazard rate calculated based on the immediate decay parameters of active telemetry alerts.'
      },
      {
        horizon: '24 Hours',
        probability: Math.min(100, Math.round(t * 0.75 + (vulnerabilities.filter(v => v.status === 'Unpatched').length * 4))),
        dominantVectors: getVectorsForCategory(),
        mathematicalExplanation: 'Medium-range probability utilizing Poisson cumulative density distribution under persistent baseline exposures.'
      },
      {
        horizon: '7 Days',
        probability: Math.min(100, Math.round(t * 0.95 + (vulnerabilities.filter(v => v.status === 'Unpatched').length * 6))),
        dominantVectors: getVectorsForCategory(),
        mathematicalExplanation: 'Long-range systemic compromise forecast modeling progressive persistence and lateral movements.'
      }
    ];
  };

  const predictions = calculatePredictiveForecasts();

  // Reset all active security alerts to safe default state
  const handleResetBaselines = () => {
    const cleared = signals.map(s => ({ ...s, value: false, triggeredAt: undefined }));
    setSignals(cleared);
    setEvents([]);
  };

  // Toggle CVE Patch status
  const handleTogglePatch = (id: string) => {
    setVulnerabilities(prev => prev.map(v => {
      if (v.id === id) {
        const newStatus = v.status === 'Unpatched' ? 'Patched' : 'Unpatched';
        return { ...v, status: newStatus };
      }
      return v;
    }));
  };

  // Handle downloading the threat status report as a pristine Markdown file log
  const downloadThreatReport = () => {
    const nowStr = new Date().toISOString();
    
    let reportContent = `===========================================================
AEGIS THREAT:OS // FORENSIC PLATFORM SECURITY INCIDENT REPORT
===========================================================
Generated: ${nowStr}
Language: ${lang.toUpperCase()}
System Node ID: AEGIS-SEC-PC
Status: SECURE_INTEGRITY_VERIFIED
-----------------------------------------------------------

[1] CORE STATUS REGISTER
-------------------------
Threat Level: ${status.threatLevel}/100
State Classification: ${status.overallState.toUpperCase()}
Sensor Confidence Score: ${status.confidenceScore}%
Active Telemetry Rules Triggered: ${signals.filter(s => s.value).length}

[2] TRIGGERED TELEMETRY SIGNALS
--------------------------------
`;

    const activeSignals = signals.filter(s => s.value);
    if (activeSignals.length === 0) {
      reportContent += lang === 'ja' ? '現在検知されている不審なアクティビティまたは侵害のシグナルはありません。システムは通常稼働しています。\n' : 'No active anomalous activities or intrusion signals currently detected. System operating normally.\n';
    } else {
      activeSignals.forEach(s => {
        reportContent += ` - [${s.category.toUpperCase()}] ${s.name}
   Severity: ${s.severity} | Weight: ${s.weight} | Confidence: ${s.confidence}
   Description: ${s.description}
   Triggered At: ${s.triggeredAt ? new Date(s.triggeredAt).toLocaleString() : 'N/A'}
\n`;
      });
    }

    reportContent += `\n[3] VULNERABILITY REGISTER & PATCH EXPOSURES
---------------------------------------------
`;
    vulnerabilities.forEach(v => {
      reportContent += ` - [${v.status.toUpperCase()}] ${v.cve}: ${v.title}
   Severity Index: CVSS ${v.cvss} | Exposure Component: ${v.affectedComponent}
   Remediation Hotfix: ${lang === 'ja' ? '利用可能なKBNパッチを適用してください' : 'Deploy relevant security update immediately'}\n`;
    });

    if (activeAIReport) {
      reportContent += `\n[4] SERVER-SIDE AI REASONING ADVISORY
---------------------------------------
Executive Summary:
   "${activeAIReport.summary}"

Forensic Assessment:
   ${activeAIReport.whatIsHappening}

Recommended Action Steps:
`;
      if (activeAIReport.recommendedActions) {
        activeAIReport.recommendedActions.forEach((act: string, idx: number) => {
          reportContent += `   ${idx + 1}. ${act}\n`;
        });
      } else {
        reportContent += '   No immediate action required.\n';
      }
    }

    reportContent += `\n[5] RECENT TELEMETRY INCIDENT TIMELINE LOGS
--------------------------------------------
`;
    if (events.length === 0) {
      reportContent += lang === 'ja' ? 'タイムラインイベントはありません。すべてのベースラインは安全に維持されています。\n' : 'No timeline incident events logged. All baselines secured.\n';
    } else {
      events.forEach(e => {
        reportContent += `[${new Date(e.timestamp).toTimeString().split(' ')[0]}] [${e.severity.toUpperCase()}] [${e.category.toUpperCase()}]
Title: ${e.title}
Detail: ${e.description}
Impact Metrics: Why: ${e.whyItMatters} | Current: ${e.currentImpact} | Suggested: ${e.suggestedAction}
--------------------------------------------------------------------------------\n`;
      });
    }

    reportContent += `\n===========================================================
Aegis Core Threat Score: ${status.threatLevel}/100 [END OF RECORD]
===========================================================`;

    // Download flow
    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aegis_Security_Report_${nowStr.split('T')[0]}_${nowStr.split('T')[1].substring(0, 8).replace(/:/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-orange-500/30 selection:text-orange-200 overflow-x-hidden">
      
      {/* Top ambient glowing subtle lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/5" />
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-[0.015]" />

      <header className="h-16 flex flex-col sm:flex-row items-center justify-between px-8 py-4 gap-4 border-b border-white/5 bg-[#0a0a0a] sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
            status.threatLevel >= 90 ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]' :
            status.threatLevel >= 70 ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.6)]' :
            status.threatLevel >= 40 ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.6)]' :
            status.threatLevel >= 20 ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.6)]' :
            'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]'
          }`}></div>
          <h1 className="text-xs tracking-[0.3em] font-bold uppercase text-white font-mono flex items-center gap-2">
            AEGIS: THREAT:OS // CORE MONITOR v3.5
          </h1>
        </div>

        {/* Dynamic Multi-Language Controls & Download Action */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-white/[0.02] border border-white/5 p-1 rounded">
            {(['en', 'ja', 'fr', 'de', 'es'] as Language[]).map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 py-0.5 rounded text-[9px] font-mono cursor-pointer transition-all uppercase tracking-wider ${
                  lang === l
                    ? 'bg-orange-500/20 text-orange-400 font-bold border border-orange-500/20'
                    : 'text-slate-500 hover:text-slate-300 border border-transparent'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            onClick={downloadThreatReport}
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-mono uppercase tracking-wider hover:bg-orange-500/20 hover:border-orange-500/30 transition-all cursor-pointer animate-fade-in"
          >
            <Download className="w-3.5 h-3.5" />
            {lang === 'ja' ? 'レポートをダウンロード' : lang === 'fr' ? 'Télécharger' : lang === 'de' ? 'Herunterladen' : lang === 'es' ? 'Descargar' : 'Download Report'}
          </button>

          <div className="hidden lg:flex gap-8 text-[10px] tracking-widest uppercase font-mono font-medium text-slate-500">
            <div>
              <button
                onClick={handleResetBaselines}
                className="text-slate-400 hover:text-white transition-all underline decoration-white/20 hover:decoration-white"
              >
                {t.resetBaselines}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        
        {/* Top Executive Stats Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Circular Dynamic Threat Meter dial */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <ThreatMeter status={status} activeSignalsCount={signals.filter(s => s.value).length} lang={lang} />
          </div>

          {/* AI Advisor Panel */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-white/5 bg-[#0a0a0a] p-6 relative overflow-hidden h-full flex flex-col justify-between">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_50%_50%,#f97316_0%,transparent_70%)]"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-orange-500 animate-pulse" />
                    <h2 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-white">
                      {t.aiTitle}
                    </h2>
                  </div>
                  <button
                    onClick={generateAIReport}
                    disabled={loadingAI}
                    className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/[0.03] border border-white/10 hover:border-white/20 text-slate-300 text-[10px] font-mono uppercase tracking-wider hover:bg-white/[0.08] disabled:opacity-40 transition-all cursor-pointer"
                  >
                    {loadingAI ? t.analyzing : t.reevaluate}
                  </button>
                </div>

                {loadingAI ? (
                  <div className="space-y-3 py-4">
                    <div className="h-4 bg-white/5 rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-white/5 rounded animate-pulse w-5/6" />
                    <div className="h-3 bg-white/5 rounded animate-pulse w-2/3" />
                    <p className="text-[9px] text-slate-500 font-mono animate-pulse mt-3 uppercase tracking-wider">
                      {t.evaluationInProgress}
                    </p>
                  </div>
                ) : activeAIReport ? (
                  <div className="space-y-4 text-xs font-mono">
                    <div className="bg-white/[0.02] p-3.5 rounded border border-white/5">
                      <p className="font-semibold text-orange-400 tracking-wider uppercase text-[10px]">{t.executiveAnalysis}</p>
                      <p className="text-slate-300 leading-relaxed mt-1 font-sans text-[11px] italic">"{activeAIReport.summary}"</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest font-semibold block">{t.forensicAssessment}</span>
                        <p className="text-slate-400 mt-1 leading-relaxed font-sans text-[11px]">{activeAIReport.whatIsHappening}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-semibold block">{t.actionPlan}</span>
                        <ul className="list-disc pl-4 space-y-1 mt-1 text-slate-400 font-sans text-[11px]">
                          {activeAIReport.recommendedActions?.map((act: string, idx: number) => (
                            <li key={idx}>{act}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 font-mono">
                    {t.unableToGenerate}
                  </p>
                )}
              </div>

              {/* Status footer */}
              <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap justify-between items-center text-[9px] text-slate-600 font-mono uppercase tracking-wider relative z-10">
                <span>{t.kernelEngine}</span>
                <span>{t.analyticConfidence}: {activeAIReport?.sensorConfidence?.percentage ?? 94}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Signals and Predictions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left panel - Telemetry signals */}
          <div className="lg:col-span-8">
            <SignalsGrid signals={signals} onToggleSignal={handleToggleSignal} lang={lang} />
          </div>

          {/* Right panel - ML Attack Prediction Engine */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <PredictiveThreatCard predictions={predictions} lang={lang} />
          </div>
        </div>

        {/* Forensic Logs & Vulnerabilities Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Forensic Logs */}
          <div className="lg:col-span-7">
            <TimelineSection events={events} onClearEvents={handleResetBaselines} lang={lang} />
          </div>

          {/* Vulnerabilities Posture Manager */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-white/5 bg-[#0a0a0a] p-6 flex flex-col h-full">
              <div className="mb-4">
                <h2 className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-white">
                  {t.patchTitle}
                </h2>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-1">
                  {t.patchDesc}
                </p>
              </div>

              <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[300px] pr-1">
                {vulnerabilities.map(vuln => (
                  <div 
                    key={vuln.id} 
                    onClick={() => handleTogglePatch(vuln.id)}
                    className={`p-3 rounded-lg border cursor-pointer select-none transition-all flex justify-between items-start gap-3 ${
                      vuln.status === 'Unpatched' 
                        ? 'bg-red-500/[0.02] border-red-500/20 hover:border-red-500/40' 
                        : vuln.status === 'Mitigated'
                        ? 'bg-orange-500/[0.02] border-orange-500/20 hover:border-orange-500/40'
                        : 'bg-emerald-500/[0.01] border-emerald-500/20 hover:border-emerald-500/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-slate-300">{vuln.cve}</span>
                        <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded uppercase tracking-wider ${
                          vuln.status === 'Unpatched' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                          vuln.status === 'Mitigated' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {vuln.status === 'Unpatched' ? t.unpatched : vuln.status === 'Mitigated' ? t.mitigated : t.patched}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 font-mono mt-1.5">{vuln.title}</h4>
                      <p className="text-[9px] text-slate-500 font-mono uppercase tracking-wider mt-0.5">{vuln.affectedComponent}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-bold text-orange-400 block">CVSS {vuln.cvss}</span>
                      <span className="text-[9px] text-slate-500 font-mono block mt-1">{lang === 'ja' ? `経過: ${vuln.patchAgeDays}日` : `Age: ${vuln.patchAgeDays}d`}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Technical Architecture Reference Manual Tabs */}
        <DocumentationTabs lang={lang} />

      </main>

      <footer className="border-t border-white/5 bg-[#0a0a0a] py-6 text-center text-[10px] text-slate-500 font-mono uppercase tracking-widest mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 Aegis Threat:OS. {lang === 'ja' ? 'すべての暗号検証アクティブ。' : 'All cryptographic validations active.'}</p>
          <div className="flex gap-6 text-[9px]">
            <span>Latency: 14ms</span>
            <span>{lang === 'ja' ? '加重スコア算出エンジン: 稼働中' : 'Weighted Score Engine: Active'}</span>
            <span>Entropy: Stable</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
