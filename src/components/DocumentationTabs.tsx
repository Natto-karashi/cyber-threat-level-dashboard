/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Network, Database, Brain, Milestone, Key, ShieldCheck } from 'lucide-react';
import { Language, UI_TRANSLATIONS } from '../data/translations';

interface DocumentationTabsProps {
  lang: Language;
}

export const DocumentationTabs: React.FC<DocumentationTabsProps> = ({ lang }) => {
  const [activeDocTab, setActiveDocTab] = useState<'architecture' | 'scoring' | 'dataflow' | 'schema' | 'api' | 'roadmap' | 'expansion'>('architecture');
  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  const getLocalizedTabLabel = (id: string) => {
    switch (id) {
      case 'architecture':
        return lang === 'ja' ? '1. アーキテクチャ' : lang === 'fr' ? '1. Architecture' : lang === 'de' ? '1. Architektur' : lang === 'es' ? '1. Arquitectura' : '1. Architecture';
      case 'scoring':
        return lang === 'ja' ? '2. スコア算出エンジン' : lang === 'fr' ? '2. Moteur de Score' : lang === 'de' ? '2. Scoring-Engine' : lang === 'es' ? '2. Motor de Puntuación' : '2. Scoring Engine';
      case 'dataflow':
        return lang === 'ja' ? '3. データフロー' : lang === 'fr' ? '3. Flux de Données' : lang === 'de' ? '3. Datenfluss' : lang === 'es' ? '3. Flujo de Datos' : '3. Data Flow';
      case 'schema':
        return lang === 'ja' ? '4. DBスキーマ設計' : lang === 'fr' ? '4. Schéma de Base' : lang === 'de' ? '4. DB-Schema' : lang === 'es' ? '4. Esquema de DB' : '4. DB Schema';
      case 'api':
        return lang === 'ja' ? '5. APIインタフェース' : lang === 'fr' ? '5. Conception API' : lang === 'de' ? '5. API-Design' : lang === 'es' ? '5. Diseño de API' : '5. API Design';
      case 'roadmap':
        return lang === 'ja' ? '6. ロードマップ' : lang === 'fr' ? '6. Feuille de Route' : lang === 'de' ? '6. Roadmap' : lang === 'es' ? '6. Hoja de Ruta' : '6. Roadmap';
      default:
        return id;
    }
  };

  const menuItems = [
    { id: 'architecture', icon: Network },
    { id: 'scoring', icon: Brain },
    { id: 'dataflow', icon: ShieldCheck },
    { id: 'schema', icon: Database },
    { id: 'api', icon: Key },
    { id: 'roadmap', icon: Milestone },
  ] as const;

  return (
    <div className="rounded-xl border border-white/5 bg-[#0a0a0a] p-6 flex flex-col h-full mt-6">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/5">
        <BookOpen className="w-5 h-5 text-orange-500" />
        <div>
          <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white">
            {lang === 'ja' ? 'システム設計・アーキテクチャリファレンスポータル' : 'System Architecture & Design Reference Portal'}
          </h2>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-1">
            {lang === 'ja' ? '本プラットフォームのバックエンド設計、数理モデル、および脅威判定エンジン仕様を探索します。' :
             'Explore the elite engineering blueprints, database schemas, and mathematical calculations powering this next-generation platform.'}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation Sidebar inside tab */}
        <div className="lg:w-1/4 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible shrink-0 pb-2 lg:pb-0">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveDocTab(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded text-[10px] font-mono transition-all text-left uppercase tracking-wider whitespace-nowrap lg:whitespace-normal cursor-pointer ${
                  activeDocTab === item.id
                    ? 'bg-white/5 border border-white/10 text-white font-bold'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.02] border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4 text-orange-500" />
                {getLocalizedTabLabel(item.id)}
              </button>
            );
          })}
        </div>

        {/* Content Panel */}
        <div className="flex-1 bg-[#070707] rounded-lg border border-white/5 p-5 overflow-y-auto max-h-[500px] text-slate-300">
          {activeDocTab === 'architecture' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2 flex items-center gap-2">
                <Network className="w-4 h-4 text-orange-500" />
                1. System Architecture & Windows Kernel Agent Integration
              </h3>
              <p className="leading-relaxed text-slate-400">
                Traditional antivirus software relies heavily on signature file comparisons which can easily be bypassed by obfuscated polymorphic payloads. 
                Our next-generation cyber threat level platform is designed as a **continuous telemetry analyzer** that monitors behavior vectors at the Kernel and API level.
              </p>
              
              <div className="bg-[#050505] p-4 rounded border border-white/5 font-mono text-[11px] leading-relaxed text-slate-400">
                <span className="text-orange-400 block font-bold mb-2">┌─────────────────────────────────────────────────────────────┐</span>
                <span className="text-orange-400 block font-bold">│              PC USERSPACE AGENT & DRIVER FLOW               │</span>
                <span className="text-orange-400 block font-bold">└─────────────────────────────────────────────────────────────┘</span>
                <span> [Windows Kernel / Drivers]  ──(ETW Providers)───┐</span><br />
                <span> [Sysmon / Audit Policy]     ──(WMI Filters)────┼──► [Local Agent Daemon]</span><br />
                <span> [Network Stack / NDIS Filter] ──(Packet Cap)──────┘          │ (C++ Service)</span><br />
                <span>                                                           ▼</span><br />
                <span>                                                   [Local Analytics Engine]</span><br />
                <span>                                                     ├─ Weighted scoring</span><br />
                <span>                                                     ├─ Hazard-rate prediction</span><br />
                <span>                                                     └─ API proxy endpoint</span><br />
                <span>                                                           ▼</span><br />
                <span>                                                   [AI Threat Intelligence]</span><br />
                <span>                                                     └─ Gemini 3.5 Reasoning</span>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono font-bold text-slate-300 uppercase tracking-wide">Key Architectural Modules:</h4>
                <ul className="list-disc pl-5 space-y-2 leading-relaxed text-slate-400 font-sans">
                  <li>
                    <strong className="text-slate-200">Event Tracing for Windows (ETW):</strong> Low-overhead kernel monitoring hooks that subscribe to process starts, image loading, registry writes, and driver attachments natively.
                  </li>
                  <li>
                    <strong className="text-slate-200">NDIS Filter Driver:</strong> A lightweight network driver interface specification layer to capture connection rates, egress socket counts, and TCP flow entropy without interrupting packet delivery.
                  </li>
                  <li>
                    <strong className="text-slate-200">Sysmon & Security Audit Policy:</strong> Captures critical event IDs (e.g., Event ID 1 for process creation, Event ID 10 for process memory access/LSASS tampering).
                  </li>
                  <li>
                    <strong className="text-slate-200">Privacy-First Architecture:</strong> Telemetry is kept entirely local. Only aggregated counts, anonymized triggers, and hash parameters are submitted for threat-feed validation or LLM synthesis.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeDocTab === 'scoring' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2 flex items-center gap-2">
                <Brain className="w-4 h-4 text-orange-500" />
                2. Scientific Threat Scoring Engine Specification
              </h3>
              <p className="leading-relaxed text-slate-400">
                Our threat scoring engine replaces arbitrary "good/bad" binary states with a highly responsive, decaying mathematical formula.
                This reflects the natural security lifecycle where an event's significance decreases over time unless reinforced by subsequent indicators.
              </p>

              <div className="space-y-3 bg-[#050505] p-4 rounded border border-white/5 font-mono text-[10.5px] leading-relaxed text-orange-400">
                <span className="font-bold text-white uppercase block mb-1">Mathematical Formula Breakdown:</span>
                <p className="text-slate-400">
                  Let each active alert signal $i$ have severity $S_i(t)$, confidence $C_i$, and weight $W_i$.
                </p>
                <div className="bg-[#050505] p-2.5 rounded border border-white/5 text-orange-400 font-bold text-center">
                  Score(t) = Min ( 100, Σ [ W_i * C_i * S_i(t) ] * M_corr )
                </div>
                <div className="mt-2 text-slate-500">
                  <span className="text-slate-300 font-semibold">1. Temporal Exponential Decay:</span><br />
                  S_i(t) = S_base_i * e^(-lambda_i * delta_t) where lambda_i = ln(2) / T_half_life_i is the decay factor based on the signal's half-life.
                </div>
                <div className="mt-1 text-slate-500">
                  <span className="text-slate-300 font-semibold">2. Group Synergistic Correlation Modifier (M_corr):</span><br />
                  If related signals (e.g. process execution + registry modification in the persistence group) trigger within a delta_t window, M_corr multiplies the aggregated risk to reflect high-confidence intrusion sequences.
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-[#050505] rounded border border-white/5">
                  <span className="font-mono text-xs text-white uppercase font-bold block">Engine Weights:</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                    Weights (0.0 - 1.0) reflect the systemic confidence we have in the sensor's telemetry. For example, a TOR connection match is $0.90$, whereas a general outbound VPN change is $0.50$.
                  </p>
                </div>
                <div className="p-3 bg-[#050505] rounded border border-white/5">
                  <span className="font-mono text-xs text-white uppercase font-bold block">Sensor Confidence:</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                    Measures sensor fidelity. If Sysmon logging is disabled or anti-tamper shields detect blindspots, confidence scores drop, highlighting that a "0 Threat" level may simply represent blind sensors.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeDocTab === 'dataflow' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">
                3. End-to-End Forensic Data Flow
              </h3>
              <p className="leading-relaxed text-slate-400">
                Telemetry streams through continuous processing stages before manifesting on the dashboard, ensuring millisecond-level reaction speeds for defense modules:
              </p>

              <div className="space-y-3 font-mono text-[11px] text-slate-400">
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">STAGE 1:</span>
                  <div>
                    <strong className="text-slate-200">Sensing & Interception:</strong><br />
                    Sensors listen to Sysmon (processes, files), NDIS filters (net flows), and Windows Security logs.
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">STAGE 2:</span>
                  <div>
                    <strong className="text-slate-200">Local Queue & Correlation:</strong><br />
                    Events are ingested into a lightweight, local ring buffer. The correlator scans for group matches (e.g. PowerShell launching double extension executables).
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">STAGE 3:</span>
                  <div>
                    <strong className="text-slate-200">Scoring & Prediction:</strong><br />
                    The mathematical engine evaluates active indicators, computes the overall PC threat score (0-100), and calculates the attack probability forecast.
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">STAGE 4:</span>
                  <div>
                    <strong className="text-slate-200">AI Context & Synthesis:</strong><br />
                    Aggregated threat state is securely proxied server-side to the Gemini 3.5 model to generate direct executive summaries and prioritised actionable mitigations.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDocTab === 'schema' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2 flex items-center gap-2">
                <Database className="w-4 h-4 text-orange-500" />
                4. Database Schema & Persistence Blueprints
              </h3>
              <p className="leading-relaxed text-slate-400">
                For durable, enterprise deployment, telemetry states, rules databases, active incidents, and AI analysis blocks are persisted inside structured relational tables:
              </p>

              <div className="space-y-3 font-mono text-[10.5px] leading-relaxed text-slate-400">
                <div className="bg-[#050505] p-3 rounded border border-white/5">
                  <span className="text-orange-400 font-bold block">TABLE: tbl_signals</span>
                  <span> - id: VARCHAR(64) PRIMARY KEY</span><br />
                  <span> - category: VARCHAR(32) [Network, System, User, Intel]</span><br />
                  <span> - name: VARCHAR(128)</span><br />
                  <span> - weight: DOUBLE PRECISION</span><br />
                  <span> - base_severity: INT</span><br />
                  <span> - decay_half_life: INT</span>
                </div>

                <div className="bg-[#050505] p-3 rounded border border-white/5">
                  <span className="text-orange-400 font-bold block">TABLE: tbl_active_telemetry_logs</span>
                  <span> - id: UUID PRIMARY KEY DEFAULT gen_random_uuid()</span><br />
                  <span> - timestamp: TIMESTAMPTZ DEFAULT NOW()</span><br />
                  <span> - signal_id: VARCHAR(64) REFERENCES tbl_signals(id)</span><br />
                  <span> - process_owner: VARCHAR(256)</span><br />
                  <span> - forensic_evidence_hash: VARCHAR(64)</span><br />
                  <span> - cleared_at: TIMESTAMPTZ NULL</span>
                </div>

                <div className="bg-[#050505] p-3 rounded border border-white/5">
                  <span className="text-orange-400 font-bold block">TABLE: tbl_vulnerabilities</span>
                  <span> - cve_id: VARCHAR(32) PRIMARY KEY</span><br />
                  <span> - title: TEXT</span><br />
                  <span> - cvss_score: NUMERIC(3,1)</span><br />
                  <span> - remediation_steps: TEXT</span><br />
                  <span> - patch_status: VARCHAR(16) [Unpatched, Mitigated, Patched]</span>
                </div>
              </div>
            </div>
          )}

          {activeDocTab === 'api' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2 flex items-center gap-2">
                <Key className="w-4 h-4 text-orange-500" />
                5. REST API Design & Integration Specifications
              </h3>
              <p className="leading-relaxed text-slate-400">
                The local daemon exposes a secure REST interface on localhost, authorizing administrative dashboard calls via JWT keys:
              </p>

              <div className="space-y-4 font-mono text-[10.5px] leading-relaxed text-slate-400">
                <div className="bg-[#050505] p-3 rounded border border-white/5">
                  <span className="text-orange-400 font-bold block">POST /api/v1/telemetry/event</span>
                  <span className="text-slate-500">// Submits a newly intercepted ETW or network socket event</span><br />
                  <span className="text-orange-400 font-semibold mt-1 block">Payload Schema:</span>
                  <pre className="bg-[#020202] p-1.5 rounded text-[10px] text-slate-300 mt-1 border border-white/5">
{`{
  "signal_id": "sys_unsigned_exec",
  "evidence": {
    "process_name": "mimikatz.exe",
    "hash": "a182b83ef282c...",
    "parent_process": "cmd.exe"
  }
}`}
                  </pre>
                </div>

                <div className="bg-[#050505] p-3 rounded border border-white/5">
                  <span className="text-orange-400 font-bold block">GET /api/v1/threat-state</span>
                  <span className="text-slate-500">// Returns the computed threat score and forecasts</span><br />
                  <span className="text-orange-400 font-semibold mt-1 block">Response Schema:</span>
                  <pre className="bg-[#020202] p-1.5 rounded text-[10px] text-slate-300 mt-1 border border-white/5">
{`{
  "threat_level": 74,
  "confidence": 95,
  "state": "High",
  "predictions": { "1h": 45, "24h": 72, "7d": 91 }
}`}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeDocTab === 'roadmap' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2 flex items-center gap-2">
                <Milestone className="w-4 h-4 text-orange-500" />
                6. Production Implementation & Future Expansion Roadmap
              </h3>
              <p className="leading-relaxed text-slate-400">
                A robust, phased development schedule ensuring minimum-viable-product stabilization before adding complex kernel triggers:
              </p>

              <div className="relative border-l border-white/5 pl-4 ml-2 space-y-4 text-slate-400">
                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-orange-500 border border-[#050505]" />
                  <strong className="text-slate-200 block font-mono">PHASE 1: Core Analytical Core (Months 1-2)</strong>
                  <span className="font-sans text-[11px] text-slate-400">Establish the weighted threat engine, local sqlite database tables, and the API loop for client-side display interfaces.</span>
                </div>

                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-orange-400 border border-[#050505]" />
                  <strong className="text-slate-200 block font-mono">PHASE 2: Sysmon & NDIS Driver Hooking (Months 3-4)</strong>
                  <span className="font-sans text-[11px] text-slate-400">Build the Windows daemon, deploy the ETW consumer library, and package the NDIS filter drivers for deep-packet parsing.</span>
                </div>

                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-orange-300 border border-[#050505]" />
                  <strong className="text-slate-200 block font-mono">PHASE 3: Correlation & Threat Intel Feeds (Months 5-6)</strong>
                  <span className="font-sans text-[11px] text-slate-400">Integrate OTX AlienVault API keys, AbuseIPDB caches, and activate the real-time Poisson forecast models.</span>
                </div>

                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-orange-200 border border-[#050505]" />
                  <strong className="text-slate-200 block font-mono">PHASE 4: Autonomous Containment Integration (Months 7+)</strong>
                  <span className="font-sans text-[11px] text-slate-400">Launch proactive container containment: automatically isolating PC network routing if Threat Level crosses 85 (Critical).</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
