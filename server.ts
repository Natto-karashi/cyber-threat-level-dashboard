/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client securely on the server
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("Warning: GEMINI_API_KEY is missing from environment. AI analysis will run in simulation mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API endpoint for AI Advisor analysis
app.post('/api/ai-analysis', async (req, res) => {
  try {
    const { threatLevel, state, activeSignals, recentEvents, vulnerabilities, predictions, lang = 'ja' } = req.body;

    const langNames: Record<string, string> = {
      en: 'English',
      ja: 'Japanese (日本語)',
      fr: 'French (Français)',
      de: 'German (Deutsch)',
      es: 'Spanish (Español)'
    };
    const targetLangName = langNames[lang] || 'Japanese (日本語)';

    const systemPrompt = `You are an elite, senior cybersecurity architect, malware analyst, and Windows internals expert.
Your role is to analyze the active PC telemetry, risk state, and vulnerability profile, and deliver actionable threat intelligence reports.

Provide answers to these five core questions in a clean, highly structured JSON format:
1. What is happening? (An overview of active threat groups and suspicious patterns)
2. What changed? (Recent events and potential progression of an attack)
3. What should the user do next? (Clear, prioritized remediation actions)
4. What is the probability of compromise? (Estimated probability percentage, 0-100, and justification)
5. What is the confidence score? (Fidelity of the active sensors, 0-100, and justification)

Keep descriptions succinct, professional, and free of sales pitch. Avoid references to generic antivirus solutions. Focus on internals (processes, memory, network routing, registry, LSA, CVEs).

CRITICAL REQUIREMENT: You MUST write all narrative, summary, rationale, action items, and text values of the JSON response in the requested language: ${targetLangName}. Keep the JSON keys exactly as requested in English.`;

    const userQuery = `Current Risk State:
- Threat Level: ${threatLevel}/100 (${state})
- Active Signals: ${JSON.stringify(activeSignals)}
- Recent Telemetry Alerts: ${JSON.stringify(recentEvents)}
- Vulnerability Backlog: ${JSON.stringify(vulnerabilities)}
- Predictive Threat Forecast: ${JSON.stringify(predictions)}

Analyze this data and return your structured response in JSON format. Always match this JSON schema precisely:
{
  "summary": "High-level architectural assessment in ${targetLangName}",
  "whatIsHappening": "Technical explanation of active threats in ${targetLangName}",
  "whatChanged": "Delta assessment of active events in ${targetLangName}",
  "recommendedActions": ["Action 1 in ${targetLangName}", "Action 2 in ${targetLangName}", "Action 3 in ${targetLangName}"],
  "probabilityOfCompromise": {
    "percentage": 85,
    "rationale": "Justification in ${targetLangName}"
  },
  "sensorConfidence": {
    "percentage": 90,
    "rationale": "Justification in ${targetLangName}"
  }
}`;

    const client = getGeminiClient();
    
    if (!client) {
      // Fallback simulation when API key is not yet set up
      // Provide clean localized simulation responses for all 5 requested languages
      const simulatedData: Record<string, any> = {
        en: {
          summary: `[SIMULATION MODE] Detected a ${state} risk state with Threat Level ${threatLevel}/100.`,
          whatIsHappening: activeSignals.length > 0 
            ? `Active indicators point to potential ${activeSignals.map((s: any) => s.name).join(', ')}. These represent active intrusion attempts.`
            : 'No malicious indicators are active, but the underlying system profile exhibits standard attack surfaces.',
          whatChanged: recentEvents.length > 0
            ? `The alert history grew with ${recentEvents.length} new telemetry logs, showing progressive lateral or execution behaviors.`
            : 'Telemetry baseline remains steady; no new indicators have spiked in this window.',
          recommendedActions: [
            'Immediate: Isolate suspicious endpoints and terminate unsigned temp binaries.',
            'Medium: Apply relevant patches for CVE backlog (Wi-Fi/TCPIP).',
            'Low: Enforce Windows Defender Credential Guard via Registry.'
          ],
          probabilityOfCompromise: {
            percentage: Math.min(99, Math.max(5, Math.round(threatLevel * 0.95))),
            rationale: `Simulated based on weighted signal load: ${activeSignals.length} active triggers.`
          },
          sensorConfidence: {
            percentage: 85,
            rationale: 'Fidelity based on full-stack Sysmon and network packet parsing modules active.'
          }
        },
        ja: {
          summary: `【シミュレーション】現在の脅威度は ${threatLevel}/100（${state}状態）です。`,
          whatIsHappening: activeSignals.length > 0 
            ? `アクティブなインジケータは ${activeSignals.map((s: any) => s.name).join(', ')} の脅威を示唆しています。これらはアクティブな侵入試行を表します。`
            : '悪意のあるシグナルはアクティブではありませんが、潜在的なシステム露出面が存在します。',
          whatChanged: recentEvents.length > 0
            ? `アラート履歴に ${recentEvents.length} 件の新しいテレメトリログが追加され、段階的な横展開や実行動作が発生した可能性があります。`
            : 'テレメトリベースラインは安定しています。このウィンドウ内での新規トリガーは検知されていません。',
          recommendedActions: [
            '最優先：疑わしいエンドポイントの隔離、および署名なし一時実行ファイルの強制終了。',
            '高優先：Wi-FiまたはTCP/IPスタックの未解決CVEに対するパッチの適用。',
            '中優先：レジストリ経由でWindows Defender Credential Guardを適用。'
          ],
          probabilityOfCompromise: {
            percentage: Math.min(99, Math.max(5, Math.round(threatLevel * 0.95))),
            rationale: `アクティブな検知インジケータ数（${activeSignals.length}件）に基づく統計的シミュレーション値。`
          },
          sensorConfidence: {
            percentage: 85,
            rationale: 'Sysmonおよびネットワークパケット解析モジュールの稼働状態に基づく信頼性評価。'
          }
        },
        fr: {
          summary: `[MODE SIMULATION] État de risque ${state} détecté avec un niveau de menace de ${threatLevel}/100.`,
          whatIsHappening: activeSignals.length > 0 
            ? `Les indicateurs actifs pointent vers des risques potentiels de ${activeSignals.map((s: any) => s.name).join(', ')}. Cela représente des tentatives d'intrusion actives.`
            : 'Aucun indicateur malveillant n\'est actif, mais le profil du système présente des surfaces d\'attaque standard.',
          whatChanged: recentEvents.length > 0
            ? `L'historique des alertes s'est enrichi de ${recentEvents.length} nouveaux journaux de télémétrie, montrant des comportements d'exécution ou latéraux progressifs.`
            : 'La base de télémétrie reste stable ; aucun nouvel indicateur n\'a augmenté dans cette fenêtre.',
          recommendedActions: [
            'Immédiat : Isoler les terminaux suspects et arrêter les fichiers binaires temporaires non signés.',
            'Moyen : Appliquer les correctifs pour les CVE en attente (Wi-Fi/TCPIP).',
            'Faible : Forcer Windows Defender Credential Guard via le Registre.'
          ],
          probabilityOfCompromise: {
            percentage: Math.min(99, Math.max(5, Math.round(threatLevel * 0.95))),
            rationale: `Simulé sur la base de la charge de signaux pondérés : ${activeSignals.length} déclenchements actifs.`
          },
          sensorConfidence: {
            percentage: 85,
            rationale: 'Fidélité basée sur les modules d\'analyse de paquets réseau et de Sysmon actifs.'
          }
        },
        de: {
          summary: `[SIMULATIONS-MODUS] Risiko-Zustand "${state}" mit Bedrohungsstufe ${threatLevel}/100 erkannt.`,
          whatIsHappening: activeSignals.length > 0 
            ? `Aktive Indikatoren deuten auf potenzielle Bedrohungen durch ${activeSignals.map((s: any) => s.name).join(', ')} hin. Diese stellen aktive Einbruchsversuche dar.`
            : 'Keine bösartigen Indikatoren sind aktiv, aber das zugrunde liegende Systemprofil weist Standardangriffsflächen auf.',
          whatChanged: recentEvents.length > 0
            ? `Die Alarmhistorie wuchs um ${recentEvents.length} neue Telemetrieprotokolle, was auf fortschreitende laterale oder ausführungsbezogene Verhaltensweisen hindeutet.`
            : 'Die Telemetrie-Baseline bleibt stabil; in diesem Zeitfenster sind keine neuen Indikatoren aufgetreten.',
          recommendedActions: [
            'Sofort: Verdächtige Endpunkte isolieren und unsignierte temporäre Binärdateien beenden.',
            'Mittel: Relevante Patches für den CVE-Rückstand einspielen (WLAN/TCPIP).',
            'Niedrig: Windows Defender Credential Guard über die Registrierung erzwingen.'
          ],
          probabilityOfCompromise: {
            percentage: Math.min(99, Math.max(5, Math.round(threatLevel * 0.95))),
            rationale: `Simuliert basierend auf der gewichteten Signallast: ${activeSignals.length} aktive Auslöser.`
          },
          sensorConfidence: {
            percentage: 85,
            rationale: 'Fidelity basierend auf aktiven Sysmon- und Netzwerkpaket-Parsing-Modulen.'
          }
        },
        es: {
          summary: `[MODO SIMULACIÓN] Se detectó un estado de riesgo ${state} con nivel de amenaza ${threatLevel}/100.`,
          whatIsHappening: activeSignals.length > 0 
            ? `Los indicadores activos apuntan a un compromiso potencial por ${activeSignals.map((s: any) => s.name).join(', ')}. Esto representa intentos de intrusión activos.`
            : 'No hay indicadores maliciosos activos, pero el perfil subyacente del sistema exhibe superficies de ataque estándar.',
          whatChanged: recentEvents.length > 0
            ? `El historial de alertas creció con ${recentEvents.length} nuevos registros de telemetría, mostrando comportamientos de ejecución o laterales progresivos.`
            : 'La línea base de telemetría permanece estable; no han surgido nuevos indicadores en esta ventana.',
          recommendedActions: [
            'Inmediato: Aísle los terminales sospechosos y termine los binarios temporales no firmados.',
            'Medio: Aplique parches relevantes para el backlog de CVE (Wi-Fi/TCPIP).',
            'Bajo: Aplique Windows Defender Credential Guard a través del Registro.'
          ],
          probabilityOfCompromise: {
            percentage: Math.min(99, Math.max(5, Math.round(threatLevel * 0.95))),
            rationale: `Simulado basado en la carga de señales ponderadas: ${activeSignals.length} activaciones activas.`
          },
          sensorConfidence: {
            percentage: 85,
            rationale: 'Fidelidad basada en módulos activos de Sysmon y análisis de paquetes de red.'
          }
        }
      };

      const selectedSimulation = simulatedData[lang] || simulatedData.ja;
      return res.json(selectedSimulation);
    }

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      }
    });

    if (response.text) {
      const parsedData = JSON.parse(response.text.trim());
      res.json(parsedData);
    } else {
      throw new Error("Empty response from Gemini");
    }

  } catch (error: any) {
    console.error("Gemini AI Analysis Error:", error);
    res.status(500).json({
      error: "Failed to generate AI analysis",
      details: error.message
    });
  }
});

// Vite server integrations
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

start();
