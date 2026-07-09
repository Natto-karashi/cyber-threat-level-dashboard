/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SecuritySignal, SystemVulnerability } from '../types';

export type Language = 'en' | 'ja' | 'fr' | 'de' | 'es';

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'EN',
  ja: '日本語',
  fr: 'FR',
  de: 'DE',
  es: 'ES'
};

export const UI_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    kernelOnline: 'Kernel: Online',
    netCapture: 'Network Capture: ETW Active',
    nodeId: 'Node ID: AEGIS-SEC-PC',
    resetBaselines: '[RESET BASELINES]',
    coreMonitor: 'AEGIS: THREAT:OS // CORE MONITOR v3.5',
    coreThreatLevel: 'Core Threat Level',
    activeSignals: 'Active Signals',
    rules: 'rules',
    sensorConfidence: 'Sensor Confidence',
    activeIndicatorsState: 'Active Indicators State',
    threatStateSecure: 'SECURE',
    threatStateLow: 'LOW RISK',
    threatStateGuarded: 'GUARDED',
    threatStateElevated: 'ELEVATED',
    threatStateHigh: 'HIGH RISK',
    threatStateCritical: 'CRITICAL',
    
    // Signals Grid
    telemetryTitle: 'Real-time Telemetry Rules & Signals',
    telemetryDesc: 'Toggle signals below to simulate active security compromises and watch the scoring engine calculate state.',
    weight: 'Weight',
    conf: 'Conf',
    sev: 'Sev',
    decay: 'Decay',
    triggered: 'TRIGGERED',
    secure: 'SECURE',
    clickTo: 'Click to',
    clear: 'Clear',
    trigger: 'Trigger',

    // Predictions
    predictiveTitle: 'Predictive Attack Vector Engine',
    predictiveDesc: 'Statistical forecasting of security breach likelihood within temporal windows.',
    vectors: 'VECTORS',
    hazardTitle: 'Hazard-Rate Prediction Mathematics',
    hazardDesc: 'Compromise probability P(T <= t) is estimated via a non-homogeneous Poisson process, integrating cumulative signal severity hazards:',
    horizon1h: '1 Hour',
    horizon24h: '24 Hours',
    horizon7d: '7 Days',

    // Timeline
    timelineTitle: 'Live Forensic Telemetry Timeline',
    timelineDesc: 'Click on any event log to inspect real-time impacts, urgency, and suggested mitigation.',
    flushLogs: '[FLUSH LOGS]',
    baselineSecured: 'Baseline Secured',
    baselineSecuredDesc: 'Toggle telemetry signals above to generate real-time Windows ETW and network packet alerts.',
    inspect: 'INSPECT',
    forensicReportDetail: 'FORENSIC REPORT // DETAIL',
    whyItMatters: 'Why It Matters',
    currentImpact: 'Current Impact',
    futureImpact: 'Future Impact',
    suggestedAction: 'Suggested Action',
    estimatedUrgency: 'Estimated Urgency',
    threatImpact: 'Threat Impact',
    dismissReport: '[DISMISS REPORT]',

    // Patch Registry
    patchTitle: 'Vulnerability Patch Registry',
    patchDesc: 'Inject/retract hotfixes to alter system telemetry exposures dynamically.',
    unpatched: 'Unpatched',
    mitigated: 'Mitigated',
    patched: 'Patched',
    ageDays: 'Age: {days}d',

    // AI Advisor
    aiTitle: 'AI Insight // What changed?',
    reevaluate: '[Re-Evaluate]',
    analyzing: 'Analyzing...',
    evaluationInProgress: '>> Evaluation in progress: running entropy scan & matching malicious signatures...',
    executiveAnalysis: '> Executive Analysis:',
    forensicAssessment: '> Forensic Assessment:',
    actionPlan: '> Action Plan:',
    unableToGenerate: 'Unable to generate insights. Click \'[Re-Evaluate]\' to trigger server-side query.',
    kernelEngine: 'Kernel Engine: Node-v4.0.1',
    analyticConfidence: 'Analytic Confidence',

    // Documentation Portal
    docPortalTitle: 'System Architecture & Design Reference Portal',
    docPortalDesc: 'Explore the elite engineering blueprints, database schemas, and mathematical calculations powering this next-generation platform.',
    tabArch: '1. Architecture',
    tabScoring: '2. Scoring Specification',
    tabDataflow: '3. Data Flow',
    tabSchema: '4. Database Schemas',
    tabApi: '5. REST API Specs',
    tabRoadmap: '6. Implementation Roadmap'
  },
  ja: {
    kernelOnline: 'カーネル: オンライン',
    netCapture: 'ネットワークキャプチャ: ETWアクティブ',
    nodeId: 'ノードID: AEGIS-SEC-PC',
    resetBaselines: '[基準値をリセット]',
    coreMonitor: 'AEGIS: THREAT:OS // コアモニター v3.5',
    coreThreatLevel: 'コア脅威レベル',
    activeSignals: 'アクティブシグナル',
    rules: 'ルール',
    sensorConfidence: 'センサー信頼度',
    activeIndicatorsState: 'アクティブインジケータの状態',
    threatStateSecure: '安全',
    threatStateLow: '低リスク',
    threatStateGuarded: '監視中',
    threatStateElevated: '注意喚起',
    threatStateHigh: '高リスク',
    threatStateCritical: '極めて危険',

    // Signals Grid
    telemetryTitle: 'リアルタイム・テレメトリ・ルール＆シグナル',
    telemetryDesc: '以下のシグナルを切り替えて、アクティブなセキュリティ侵害をシミュレートし、スコアリングエンジンが状態を計算するのを確認します。',
    weight: '重み',
    conf: '信頼度',
    sev: '深刻度',
    decay: '減衰',
    triggered: 'トリガー検知',
    secure: '安全基盤',
    clickTo: 'クリックして',
    clear: 'クリア',
    trigger: 'トリガー',

    // Predictions
    predictiveTitle: '予測攻撃ベクターエンジン',
    predictiveDesc: '時間枠内でのセキュリティ侵害の可能性の統計的予測。',
    vectors: '攻撃ベクター',
    hazardTitle: 'ハザード率予測の数学的モデル',
    hazardDesc: '侵害確率 P(T <= t) は、累積シグナル深刻度ハザードを統合する、非同次ポアソン過程によって推定されます。',
    horizon1h: '1時間以内',
    horizon24h: '24時間以内',
    horizon7d: '7日間以内',

    // Timeline
    timelineTitle: 'ライブ・フォレンジック・テレメトリ・タイムライン',
    timelineDesc: '任意のイベントログをクリックして、リアルタイムの影響、緊急度、推奨される対策を検査します。',
    flushLogs: '[ログをフラッシュ]',
    baselineSecured: 'ベースライン安全確保',
    baselineSecuredDesc: '上のテレメトリシグナルを切り替えて、リアルタイムのWindows ETWおよびネットワークパケットアラートを生成します。',
    inspect: '詳細検査',
    forensicReportDetail: 'フォレンジック・レポート // 詳細',
    whyItMatters: '重要性・検知背景',
    currentImpact: '現在発生している影響',
    futureImpact: '将来想定される被害',
    suggestedAction: '推奨される対応策',
    estimatedUrgency: '予測緊急度',
    threatImpact: '脅威度スコア影響度',
    dismissReport: '[レポートを閉じる]',

    // Patch Registry
    patchTitle: '脆弱性パッチ登録台帳',
    patchDesc: 'ホットフィックスを適用/取り消して、システムテレメトリの露出を動的に変更します。',
    unpatched: '未適用',
    mitigated: '緩和済み',
    patched: 'パッチ適用済',
    ageDays: '経過: {days}日',

    // AI Advisor
    aiTitle: 'AIインサイト // 何が変わった？',
    reevaluate: '[再評価を実行]',
    analyzing: '分析中...',
    evaluationInProgress: '>> 評価進行中：エントロピー走査と悪意のあるシグネチャのマッチングを実行中...',
    executiveAnalysis: '> エグゼクティブ分析:',
    forensicAssessment: '> フォレンジック評価:',
    actionPlan: '> アクションプラン:',
    unableToGenerate: 'インサイトを生成できません。「[再評価を実行]」をクリックして、サーバー側のクエリをトリガーしてください。',
    kernelEngine: 'カーネルエンジン: Node-v4.0.1',
    analyticConfidence: '分析の信頼性',

    // Documentation Portal
    docPortalTitle: 'システムアーキテクチャ ＆ 設計リファレンスポータル',
    docPortalDesc: 'この次世代プラットフォームを支える、高度なエンジニアリングブループリント、データベーススキーマ、および数学的計算式を確認します。',
    tabArch: '1. アーキテクチャ',
    tabScoring: '2. スコア算出仕様',
    tabDataflow: '3. データフロー',
    tabSchema: '4. DBスキーマ設計',
    tabApi: '5. REST API仕様',
    tabRoadmap: '6. 実装ロードマップ'
  },
  fr: {
    kernelOnline: 'Noyau: En ligne',
    netCapture: 'Capture Réseau: ETW Actif',
    nodeId: 'ID du Nœud: AEGIS-SEC-PC',
    resetBaselines: '[RÉINITIALISER LES BASES]',
    coreMonitor: 'AEGIS: THREAT:OS // MONITEUR CENTRAL v3.5',
    coreThreatLevel: 'Niveau de Menace Principal',
    activeSignals: 'Signaux Actifs',
    rules: 'règles',
    sensorConfidence: 'Confiance des Capteurs',
    activeIndicatorsState: 'État des Indicateurs Actifs',
    threatStateSecure: 'SÉCURISÉ',
    threatStateLow: 'RISQUE FAIBLE',
    threatStateGuarded: 'SURVEILLÉ',
    threatStateElevated: 'ÉLEVÉ',
    threatStateHigh: 'RISQUE ÉLEVÉ',
    threatStateCritical: 'CRITIQUE',

    // Signals Grid
    telemetryTitle: 'Règles & Signaux de Télémétrie en Temps Réel',
    telemetryDesc: 'Basculez les signaux ci-dessous pour simuler des compromissions de sécurité actives et voir le moteur de notation calculer l\'état.',
    weight: 'Poids',
    conf: 'Conf',
    sev: 'Sév',
    decay: 'Décrois',
    triggered: 'DÉCLENCHÉ',
    secure: 'SÉCURISÉ',
    clickTo: 'Cliquer pour',
    clear: 'Effacer',
    trigger: 'Déclencher',

    // Predictions
    predictiveTitle: 'Moteur Prédictif de Vecteurs d\'Attaque',
    predictiveDesc: 'Prévisions statistiques de la probabilité de faille de sécurité dans des fenêtres temporelles.',
    vectors: 'VECTEURS',
    hazardTitle: 'Mathématiques de Prédiction du Taux de Danger',
    hazardDesc: 'La probabilité de compromission P(T <= t) est estimée par un processus de Poisson non homogène, intégrant les dangers de gravité cumulés des signaux :',
    horizon1h: '1 Heure',
    horizon24h: '24 Heures',
    horizon7d: '7 Jours',

    // Timeline
    timelineTitle: 'Chronologie de Télémétrie Légale en Direct',
    timelineDesc: 'Cliquez sur n\'importe quel journal d\'événements pour inspecter les impacts en temps réel, l\'urgence et les mesures d\'atténuation suggérées.',
    flushLogs: '[VIDER LES JOURNAUX]',
    baselineSecured: 'Base Sécurisée',
    baselineSecuredDesc: 'Basculez les signaux de télémétrie ci-dessus pour générer des alertes de paquets réseau et d\'ETW Windows en temps réel.',
    inspect: 'INSPECTER',
    forensicReportDetail: 'RAPPORT LÉGAL // DÉTAIL',
    whyItMatters: 'Pourquoi ça compte',
    currentImpact: 'Impact Actuel',
    futureImpact: 'Impact Futur',
    suggestedAction: 'Action Suggérée',
    estimatedUrgency: 'Urgence Estimée',
    threatImpact: 'Impact de Menace',
    dismissReport: '[IGNORER LE RAPPORT]',

    // Patch Registry
    patchTitle: 'Registre des Correctifs de Vulnérabilités',
    patchDesc: 'Injectez/retirez des correctifs pour modifier dynamiquement les expositions de télémétrie du système.',
    unpatched: 'Non corrigé',
    mitigated: 'Atténué',
    patched: 'Corrigé',
    ageDays: 'Âge: {days}j',

    // AI Advisor
    aiTitle: 'Analyse IA // Qu\'est-ce qui a changé ?',
    reevaluate: '[Réévaluer]',
    analyzing: 'Analyse en cours...',
    evaluationInProgress: '>> Évaluation en cours : exécution du scan d\'entropie & correspondance des signatures...',
    executiveAnalysis: '> Analyse Exécutive :',
    forensicAssessment: '> Évaluation Légale :',
    actionPlan: '> Plan d\'Action :',
    unableToGenerate: 'Impossible de générer des analyses. Cliquez sur \'[Réévaluer]\' pour déclencher la requête.',
    kernelEngine: 'Moteur de Noyau: Node-v4.0.1',
    analyticConfidence: 'Confiance Analytique',

    // Documentation Portal
    docPortalTitle: 'Architecture Système & Portail de Référence',
    docPortalDesc: 'Explorez les plans d\'ingénierie d\'élite, les schémas de base de données et les calculs mathématiques qui alimentent cette plateforme.',
    tabArch: '1. Architecture',
    tabScoring: '2. Spécification de Notation',
    tabDataflow: '3. Flux de Données',
    tabSchema: '4. Schémas de BDD',
    tabApi: '5. Spécifications API',
    tabRoadmap: '6. Feuille de Route'
  },
  de: {
    kernelOnline: 'Kernel: Online',
    netCapture: 'Netzwerk-Erfassung: ETW Aktiv',
    nodeId: 'Knoten-ID: AEGIS-SEC-PC',
    resetBaselines: '[BASELINES ZURÜCKSETZEN]',
    coreMonitor: 'AEGIS: THREAT:OS // CORE-MONITOR v3.5',
    coreThreatLevel: 'Hauptbedrohungsstufe',
    activeSignals: 'Aktive Signale',
    rules: 'Regeln',
    sensorConfidence: 'Sensor-Vertrauen',
    activeIndicatorsState: 'Zustand aktiver Indikatoren',
    threatStateSecure: 'GESICHERT',
    threatStateLow: 'GERINGES RISIKO',
    threatStateGuarded: 'BEWACHT',
    threatStateElevated: 'ERHÖHT',
    threatStateHigh: 'HOHES RISIKO',
    threatStateCritical: 'KRITISCH',

    // Signals Grid
    telemetryTitle: 'Echtzeit-Telemetrieregeln & Signale',
    telemetryDesc: 'Schalten Sie die unten stehenden Signale um, um aktive Sicherheitsverletzungen zu simulieren und zu sehen, wie die Berechnungs-Engine den Zustand berechnet.',
    weight: 'Gewicht',
    conf: 'Vertr',
    sev: 'Schw',
    decay: 'Abfall',
    triggered: 'AUSGELÖST',
    secure: 'GESICHERT',
    clickTo: 'Klicken zum',
    clear: 'Löschen',
    trigger: 'Auslösen',

    // Predictions
    predictiveTitle: 'Prädiktive Angriffsvektor-Engine',
    predictiveDesc: 'Statistische Vorhersage der Wahrscheinlichkeit von Sicherheitsverletzungen innerhalb von Zeitfenstern.',
    vectors: 'VEKTOREN',
    hazardTitle: 'Hazard-Rate-Vorhersagemathematik',
    hazardDesc: 'Die Kompromittierungswahrscheinlichkeit P(T <= t) wird über einen nichthomogenen Poisson-Prozess geschätzt, der kumulative Gefahren der Signalintensität integriert:',
    horizon1h: '1 Stunde',
    horizon24h: '24 Stunden',
    horizon7d: '7 Tage',

    // Timeline
    timelineTitle: 'Live-Forensik-Telemetrie-Zeitachse',
    timelineDesc: 'Klicken Sie auf ein beliebiges Ereignisprotokoll, um Auswirkungen in Echtzeit, Dringlichkeit und empfohlene Abhilfemaßnahmen zu untersuchen.',
    flushLogs: '[PROTOKOLLE LEEREN]',
    baselineSecured: 'Baseline Gesichert',
    baselineSecuredDesc: 'Schalten Sie die Telemetriesignale oben um, um Echtzeit-Windows-ETW- und Netzwerkpaketalarme zu generieren.',
    inspect: 'UNTERSUCHEN',
    forensicReportDetail: 'FORENSISCHER REPORT // DETAIL',
    whyItMatters: 'Bedeutung',
    currentImpact: 'Aktuelle Auswirkung',
    futureImpact: 'Zukünftige Auswirkung',
    suggestedAction: 'Empfohlene Aktion',
    estimatedUrgency: 'Geschätzte Dringlichkeit',
    threatImpact: 'Bedrohungsauswirkung',
    dismissReport: '[BERICHT SCHLIESSEN]',

    // Patch Registry
    patchTitle: 'Schwachstellen-Patchregister',
    patchDesc: 'Hotfixes einspielen oder zurückziehen, um die Systemtelemetrie-Exposition dynamisch zu verändern.',
    unpatched: 'Ungepatcht',
    mitigated: 'Abgemildert',
    patched: 'Gepatcht',
    ageDays: 'Alter: {days} Tage',

    // AI Advisor
    aiTitle: 'KI-Einblick // Was hat sich geändert?',
    reevaluate: '[Neu bewerten]',
    analyzing: 'Analysiere...',
    evaluationInProgress: '>> Bewertung läuft: Entropie-Scan & Abgleich bösartiger Signaturen...',
    executiveAnalysis: '> Analyse für Führungskräfte:',
    forensicAssessment: '> Forensische Bewertung:',
    actionPlan: '> Aktionsplan:',
    unableToGenerate: 'Insights können nicht generiert werden. Klicken Sie auf „[Neu bewerten]“, um die Serveranfrage auszulösen.',
    kernelEngine: 'Kernel-Engine: Node-v4.0.1',
    analyticConfidence: 'Analytisches Vertrauen',

    // Documentation Portal
    docPortalTitle: 'Systemarchitektur & Design-Referenzportal',
    docPortalDesc: 'Entdecken Sie die herausragenden Konstruktionspläne, Datenbankschemata und mathematischen Berechnungen, die diese Plattform antreiben.',
    tabArch: '1. Architektur',
    tabScoring: '2. Bewertungsspezifikation',
    tabDataflow: '3. Datenfluss',
    tabSchema: '4. Datenbankschemata',
    tabApi: '5. REST-API-Spezifikationen',
    tabRoadmap: '6. Implementierungs-Roadmap'
  },
  es: {
    kernelOnline: 'Núcleo: En línea',
    netCapture: 'Captura de Red: ETW Activo',
    nodeId: 'ID del Nodo: AEGIS-SEC-PC',
    resetBaselines: '[RESTABLECER LÍNEAS BASE]',
    coreMonitor: 'AEGIS: THREAT:OS // MONITOR CENTRAL v3.5',
    coreThreatLevel: 'Nivel de Amenaza Central',
    activeSignals: 'Señales Activas',
    rules: 'reglas',
    sensorConfidence: 'Confianza del Sensor',
    activeIndicatorsState: 'Estado de Indicadores Activos',
    threatStateSecure: 'SEGURO',
    threatStateLow: 'BAJO RIESGO',
    threatStateGuarded: 'RESGUARDADO',
    threatStateElevated: 'ELEVADO',
    threatStateHigh: 'ALTO RIESGO',
    threatStateCritical: 'CRÍTICO',

    // Signals Grid
    telemetryTitle: 'Reglas y Señales de Telemetría en Tiempo Real',
    telemetryDesc: 'Active o desactive las señales a continuación para simular compromisos de seguridad activos y ver cómo el motor de puntuación calcula el estado.',
    weight: 'Peso',
    conf: 'Conf',
    sev: 'Sev',
    decay: 'Decaimiento',
    triggered: 'DISPARADO',
    secure: 'SEGURO',
    clickTo: 'Clic para',
    clear: 'Limpiar',
    trigger: 'Disparar',

    // Predictions
    predictiveTitle: 'Motor de Vectores de Ataque Predictivo',
    predictiveDesc: 'Pronóstico estadístico de la probabilidad de violación de seguridad dentro de ventanas temporales.',
    vectors: 'VECTORES',
    hazardTitle: 'Matemáticas de Predicción de Tasa de Peligro',
    hazardDesc: 'La probabilidad de compromiso P(T <= t) se estima mediante un proceso de Poisson no homogéneo, que integra los peligros de gravedad de la señal acumulada:',
    horizon1h: '1 Hora',
    horizon24h: '24 Horas',
    horizon7d: '7 Días',

    // Timeline
    timelineTitle: 'Cronología de Telemetría Forense en Vivo',
    timelineDesc: 'Haga clic en cualquier registro de eventos para inspeccionar los impactos en tiempo real, la urgencia y la mitigación sugerida.',
    flushLogs: '[BORRAR REGISTROS]',
    baselineSecured: 'Línea Base Asegurada',
    baselineSecuredDesc: 'Active o desactive las señales de telemetría anteriores para generar alertas de paquetes de red y ETW de Windows en tiempo real.',
    inspect: 'INSPECCIONAR',
    forensicReportDetail: 'REPORTE FORENSE // DETALLE',
    whyItMatters: 'Por Qué Importa',
    currentImpact: 'Impacto Actual',
    futureImpact: 'Impacto Futuro',
    suggestedAction: 'Acción Sugerida',
    estimatedUrgency: 'Urgencia Estimada',
    threatImpact: 'Impacto de Amenaza',
    dismissReport: '[DESCARTAR REPORTE]',

    // Patch Registry
    patchTitle: 'Registro de Parches de Vulnerabilidades',
    patchDesc: 'Inyecte o retracte correcciones para alterar dinámicamente las exposiciones de telemetría del sistema.',
    unpatched: 'Sin parchear',
    mitigated: 'Mitigado',
    patched: 'Parcheado',
    ageDays: 'Edad: {days}d',

    // AI Advisor
    aiTitle: 'Perspectiva de IA // ¿Qué cambió?',
    reevaluate: '[Reevaluar]',
    analyzing: 'Analizando...',
    evaluationInProgress: '>> Evaluación en curso: ejecutando escaneo de entropía y coincidiendo firmas...',
    executiveAnalysis: '> Análisis Ejecutivo:',
    forensicAssessment: '> Evaluación Forense:',
    actionPlan: '> Plan de Acción:',
    unableToGenerate: 'No se pueden generar perspectivas. Haga clic en \'[Reevaluar]\' para activar la consulta al servidor.',
    kernelEngine: 'Motor de Núcleo: Node-v4.0.1',
    analyticConfidence: 'Confianza Analítica',

    // Documentation Portal
    docPortalTitle: 'Portal de Referencia y Diseño de Arquitectura del Sistema',
    docPortalDesc: 'Explore los planos de ingeniería de élite, los esquemas de bases de datos y los cálculos matemáticos que impulsan esta plataforma.',
    tabArch: '1. Arquitectura',
    tabScoring: '2. Especificación de Puntuación',
    tabDataflow: '3. Flujo de Datos',
    tabSchema: '4. Esquemas de BD',
    tabApi: '5. Especificaciones de API',
    tabRoadmap: '6. Hoja de Ruta'
  }
};

export function getLocalizedSignals(lang: Language): SecuritySignal[] {
  const baseSignals = [
    {
      id: 'net_tor',
      category: 'Network',
      weight: 0.9,
      confidence: 0.95,
      severity: 85,
      decayRate: 1800,
      value: false,
      correlationGroup: 'exfiltration',
      names: {
        en: 'TOR Relay / Exit Node Connection',
        ja: 'TORリレー / 出口ノード接続',
        fr: 'Connexion au Nœud de Sortie / Relais TOR',
        de: 'TOR-Relay- / Exit-Node-Verbindung',
        es: 'Conexión de Nodo de Salida / Relevo TOR'
      },
      descriptions: {
        en: 'Outbound TCP connection to known TOR network relay or exit router.',
        ja: '既知のTORネットワークリレーまたは出口ルーターへのアウトバウンドTCP接続。',
        fr: 'Connexion TCP sortante vers un relais ou routeur de sortie TOR connu.',
        de: 'Ausgehende TCP-Verbindung zu einem bekannten TOR-Netzwerk-Relay oder Exit-Router.',
        es: 'Conexión TCP saliente a un relevo o enrutador de salida de red TOR conocido.'
      }
    },
    {
      id: 'net_port_scan',
      category: 'Network',
      weight: 0.6,
      confidence: 0.85,
      severity: 45,
      decayRate: 600,
      value: false,
      correlationGroup: 'recon',
      names: {
        en: 'Inbound Port Scanning',
        ja: 'インバウンド・ポートスキャン',
        fr: 'Balayage de Ports Entrants',
        de: 'Eingehender Port-Scan',
        es: 'Escaneo de Puertos Entrantes'
      },
      descriptions: {
        en: 'High rate of SYN attempts over multiple sequential ports from a single source IP.',
        ja: '単一の送信元IPから複数の連続するポートに対する高レートのSYNパケット送信。',
        fr: 'Taux élevé de tentatives SYN sur plusieurs ports séquentiels depuis une seule IP source.',
        de: 'Hohe Rate an SYN-Versuchen über mehrere aufeinanderfolgende Ports von einer einzigen Quell-IP.',
        es: 'Alta tasa de intentos SYN en múltiples puertos secuenciales desde una única IP de origen.'
      }
    },
    {
      id: 'net_dns_tunnel',
      category: 'Network',
      weight: 0.85,
      confidence: 0.9,
      severity: 80,
      decayRate: 3600,
      value: false,
      correlationGroup: 'c2',
      names: {
        en: 'DNS Tunneling Detection',
        ja: 'DNSトンネリング検出',
        fr: 'Détection de Tunneling DNS',
        de: 'DNS-Tunneling-Erkennung',
        es: 'Detección de Túnel DNS'
      },
      descriptions: {
        en: 'Abnormal TXT record query volume with high-entropy subdomains, indicating C2 tunneling.',
        ja: '高エントロピーのサブドメインを持つ異常なTXTレコードクエリの量、C2トンネリングを示唆。',
        fr: 'Volume anormal de requêtes de type TXT avec des sous-domaines à forte entropie, indiquant un tunneling C2.',
        de: 'Abnormales TXT-Eintragsabfragevolumen mit Subdomains mit hoher Entropie, was auf C2-Tunneling hinweist.',
        es: 'Volumen anormal de consultas de registros TXT con subdominios de alta entropía, lo que indica un túnel C2.'
      }
    },
    {
      id: 'net_unrecognized_vpn',
      category: 'Network',
      weight: 0.5,
      confidence: 0.8,
      severity: 40,
      decayRate: 1200,
      value: false,
      correlationGroup: 'exfiltration',
      names: {
        en: 'Unrecognized WireGuard/VPN Tunnel',
        ja: '未確認のWireGuard/VPNトンネル',
        fr: 'Tunnel WireGuard/VPN Non Reconnu',
        de: 'Unerkannter WireGuard/VPN-Tunnel',
        es: 'Túnel WireGuard/VPN No Reconocido'
      },
      descriptions: {
        en: 'Active encrypted tunnel session created to an unclassified public destination.',
        ja: '分類されていないパブリック宛先に作成された、アクティブな暗号化トンネルセッション。',
        fr: 'Session de tunnel chiffré active créée vers une destination publique non classifiée.',
        de: 'Aktive verschlüsselte Tunnelsitzung zu einem nicht klassifizierten öffentlichen Ziel.',
        es: 'Sesión de túnel cifrado activa creada hacia un destino público no clasificado.'
      }
    },
    {
      id: 'sys_unsigned_exec',
      category: 'System',
      weight: 0.8,
      confidence: 0.9,
      severity: 70,
      decayRate: 3600,
      value: false,
      correlationGroup: 'execution',
      names: {
        en: 'Unsigned Executable from Temp Directory',
        ja: 'Tempディレクトリからの未署名ファイル実行',
        fr: 'Exécutable Non Signé depuis le Répertoire Temp',
        de: 'Unsignierte ausführbare Datei aus dem Temp-Verzeichnis',
        es: 'Ejecutable No Firmado desde el Directorio Temp'
      },
      descriptions: {
        en: 'Process executing from AppData\\Local\\Temp with no valid Microsoft or third-party digital signature.',
        ja: '有効なMicrosoftまたはサードパーティのデジタル署名がない、AppData\\Local\\Tempからのプロセス実行。',
        fr: 'Processus en cours d\'exécution depuis AppData\\Local\\Temp sans signature numérique Microsoft ou tierce valide.',
        de: 'Ausführung eines Prozesses aus AppData\\Local\\Temp ohne gültige digitale Microsoft- oder Drittanbietersignatur.',
        es: 'Proceso ejecutándose desde AppData\\Local\\Temp sin firma digital válida de Microsoft o de terceros.'
      }
    },
    {
      id: 'sys_priv_escalation',
      category: 'System',
      weight: 0.95,
      confidence: 0.98,
      severity: 95,
      decayRate: 7200,
      value: false,
      correlationGroup: 'credential_theft',
      names: {
        en: 'LSA Credential Guard Bypass / LSASS Access',
        ja: 'LSA Credential Guardバイパス / LSASSアクセス',
        fr: 'Contournement de LSA Credential Guard / Accès LSASS',
        de: 'LSA Credential Guard Bypass / LSASS-Zugriff',
        es: 'Bypass de LSA Credential Guard / Acceso LSASS'
      },
      descriptions: {
        en: 'Unauthorized handle request to Local Security Authority Subsystem Service (LSASS) with query rights.',
        ja: 'クエリ権限を持つローカルセキュリティ機関サブシステムサービス（LSASS）への不正なハンドル要求。',
        fr: 'Demande de descripteur non autorisée vers LSASS (Local Security Authority Subsystem Service) avec droits de requête.',
        de: 'Unbefugte Handle-Anforderung an den Local Security Authority Subsystem Service (LSASS) mit Abfragerechten.',
        es: 'Solicitud de identificador no autorizada al Local Security Authority Subsystem Service (LSASS) con derechos de consulta.'
      }
    },
    {
      id: 'sys_startup_hijack',
      category: 'System',
      weight: 0.7,
      confidence: 0.95,
      severity: 60,
      decayRate: 7200,
      value: false,
      correlationGroup: 'persistence',
      names: {
        en: 'System Startup Registry Modification',
        ja: 'システムスタートアップ・レジストリ変更',
        fr: 'Modification du Registre de Démarrage Système',
        de: 'Systemstart-Registrierungsänderung',
        es: 'Modificación del Registro de Inicio del Sistema'
      },
      descriptions: {
        en: 'New value written to Registry Key HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run pointing to local binary.',
        ja: 'ローカルバイナリを指すレジストリキー HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run への新しい値の書き込み。',
        fr: 'Nouvelle valeur écrite dans la clé de registre HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run pointant vers un binaire local.',
        de: 'Neuer Wert in den Registrierungsschlüssel HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run geschrieben, der auf eine lokale Binärdatei verweist.',
        es: 'Nuevo valor escrito en la clave de registro HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run que apunta a un binario local.'
      }
    },
    {
      id: 'sys_powershell_encoded',
      category: 'System',
      weight: 0.85,
      confidence: 0.9,
      severity: 75,
      decayRate: 1800,
      value: false,
      correlationGroup: 'execution',
      names: {
        en: 'Obfuscated PowerShell Execution',
        ja: '難読化されたPowerShellの実行',
        fr: 'Exécution PowerShell Obfusquée',
        de: 'Verschleierte PowerShell-Ausführung',
        es: 'Ejecución Obscurecida de PowerShell'
      },
      descriptions: {
        en: 'PowerShell.exe spawned with -EncodedCommand or highly obfuscated pipeline operators.',
        ja: '-EncodedCommand オプションまたは高度に難読化されたパイプライン演算子を伴う PowerShell.exe の起動。',
        fr: 'PowerShell.exe lancé avec -EncodedCommand ou des opérateurs de pipeline hautement obfusqués.',
        de: 'PowerShell.exe mit -EncodedCommand oder stark verschleierten Pipeline-Operatoren gestartet.',
        es: 'PowerShell.exe generado con -EncodedCommand o con operadores de tubería altamente obscurecidos.'
      }
    },
    {
      id: 'user_suspicious_download',
      category: 'User Activity',
      weight: 0.9,
      confidence: 0.95,
      severity: 80,
      decayRate: 1800,
      value: false,
      correlationGroup: 'execution',
      names: {
        en: 'Double Extension Execution',
        ja: '二重拡張子ファイルの実行',
        fr: 'Exécution de Double Extension',
        de: 'Ausführung mit doppelter Dateiendung',
        es: 'Ejecución de Doble Extensión'
      },
      descriptions: {
        en: 'User initiated run for a file with double extension patterns such as Invoice.pdf.exe.',
        ja: 'Invoice.pdf.exe などの二重拡張子パターンを持つファイルを実行。',
        fr: 'L\'utilisateur a lancé un fichier avec des motifs de double extension comme Invoice.pdf.exe.',
        de: 'Der Benutzer hat die Ausführung einer Datei mit doppelten Dateiendungen wie Invoice.pdf.exe gestartet.',
        es: 'El usuario inició la ejecución de un archivo con patrones de doble extensión como Invoice.pdf.exe.'
      }
    },
    {
      id: 'user_usb_autorun',
      category: 'User Activity',
      weight: 0.65,
      confidence: 0.88,
      severity: 55,
      decayRate: 3600,
      value: false,
      correlationGroup: 'execution',
      names: {
        en: 'USB Removable Drive Binary Launch',
        ja: 'USBドライブからのバイナリ起動',
        fr: 'Lancement du Binaire depuis la Clé USB',
        de: 'Binärstart von einem USB-Laufwerk',
        es: 'Lanzamiento de Binario desde Unidad USB'
      },
      descriptions: {
        en: 'Executable launched immediately following driver attachment of external USB volume.',
        ja: '外部USBボリュームのドライバーが接続された直後に起動された実行可能ファイル。',
        fr: 'Exécutable lancé immédiatement après la connexion du pilote du volume USB externe.',
        de: 'Ausführbare Datei, die sofort nach dem Mounten eines externen USB-Laufwerks gestartet wurde.',
        es: 'Ejecutable lanzado inmediatamente después de la conexión de la unidad del volumen USB externo.'
      }
    },
    {
      id: 'intel_c2_feed',
      category: 'Intel',
      weight: 0.95,
      confidence: 0.99,
      severity: 98,
      decayRate: 3600,
      value: false,
      correlationGroup: 'c2',
      names: {
        en: 'Threat Intelligence Match: Known C2 IP',
        ja: '脅威インテル一致: 既知のC2 IP宛通信',
        fr: 'Correspondance Threat Intel : IP C2 Connue',
        de: 'Threat-Intel-Treffer: Bekannte C2-IP',
        es: 'Coincidencia de Threat Intel: IP de C2 Conocida'
      },
      descriptions: {
        en: 'Active outbound packet destined to an IP designated as active Command & Control in AlienVault OTX/Feodo Tracker.',
        ja: 'AlienVault OTXまたはFeodo TrackerでアクティブなC2サーバーとして指定されているIP宛のアクティブなアウトバウンドパケット。',
        fr: 'Paquet sortant actif destiné à une IP désignée comme Command & Control actif dans AlienVault OTX/Feodo Tracker.',
        de: 'Aktives ausgehendes Paket an eine IP-Adresse, die in AlienVault OTX/Feodo Tracker als aktives Command & Control eingestuft ist.',
        es: 'Paquete saliente activo destinado a una IP designada como Comando y Control activo en AlienVault OTX/Feodo Tracker.'
      }
    },
    {
      id: 'intel_malicious_domain',
      category: 'Intel',
      weight: 0.8,
      confidence: 0.95,
      severity: 70,
      decayRate: 1800,
      value: false,
      correlationGroup: 'recon',
      names: {
        en: 'Spamhaus/OpenPhish Domain Request',
        ja: 'ブラックリストドメイン宛DNSリクエスト',
        fr: 'Requête de Domaine Spamhaus/OpenPhish',
        de: 'Spamhaus/OpenPhish-Domainabfrage',
        es: 'Solicitud de Dominio Spamhaus/OpenPhish'
      },
      descriptions: {
        en: 'DNS lookup query resolved against a domain blacklisted on OpenPhish active feeds.',
        ja: 'OpenPhishのアクティブフィードでブラックリストに登録されているドメインに対するDNSルックアップクエリの解決。',
        fr: 'Requête de résolution DNS résolue contre un domaine sur liste noire dans les flux actifs d\'OpenPhish.',
        de: 'DNS-Abfrage für eine Domain, die auf den aktiven Feeds von OpenPhish auf der Blacklist steht.',
        es: 'Consulta de búsqueda DNS resuelta contra un dominio en la lista negra de OpenPhish.'
      }
    }
  ];

  return baseSignals.map(s => ({
    ...s,
    name: s.names[lang] || s.names.en,
    description: s.descriptions[lang] || s.descriptions.en
  })) as SecuritySignal[];
}

export function getLocalizedVulnerabilities(lang: Language): SystemVulnerability[] {
  const baseVulns = [
    {
      id: 'vuln_1',
      cve: 'CVE-2024-30078',
      cvss: 9.8,
      status: 'Unpatched',
      patchAgeDays: 45,
      titles: {
        en: 'Windows Wi-Fi Remote Code Execution Vulnerability',
        ja: 'Windows Wi-Fi リモートコード実行の脆弱性',
        fr: 'Vulnérabilité d\'Exécution de Code à Distance Wi-Fi Windows',
        de: 'Sicherheitslücke bei der Remotecodeausführung über Windows-WLAN',
        es: 'Vulnerabilidad de Ejecución de Código Remoto Wi-Fi de Windows'
      },
      affectedComponents: {
        en: 'Windows Network Stack (nwifi.sys)',
        ja: 'Windowsネットワークスタック (nwifi.sys)',
        fr: 'Pile réseau Windows (nwifi.sys)',
        de: 'Windows-Netzwerkstapel (nwifi.sys)',
        es: 'Pila de red de Windows (nwifi.sys)'
      },
      remediations: {
        en: 'Apply Windows Cumulative Security Patch KB5039211 or later.',
        ja: '累積セキュリティパッチ KB5039211 以降を適用してください。',
        fr: 'Appliquer le correctif de sécurité cumulatif Windows KB5039211 ou ultérieur.',
        de: 'Installieren Sie das kumulative Sicherheitsupdate KB5039211 oder höher.',
        es: 'Aplique el parche de seguridad acumulativo de Windows KB5039211 o posterior.'
      }
    },
    {
      id: 'vuln_2',
      cve: 'CVE-2024-38063',
      cvss: 9.8,
      status: 'Unpatched',
      patchAgeDays: 14,
      titles: {
        en: 'Windows TCP/IP Remote Code Execution Vulnerability',
        ja: 'Windows TCP/IP リモートコード実行の脆弱性',
        fr: 'Vulnérabilité d\'Exécution de Code à Distance Windows TCP/IP',
        de: 'Sicherheitslücke bei der Remotecodeausführung über Windows TCP/IP',
        es: 'Vulnerabilidad de Ejecución de Código Remoto TCP/IP de Windows'
      },
      affectedComponents: {
        en: 'tcpip.sys (IPv6 Packet Processing)',
        ja: 'tcpip.sys (IPv6パケット処理)',
        fr: 'tcpip.sys (Traitement des paquets IPv6)',
        de: 'tcpip.sys (IPv6-Paketverarbeitung)',
        es: 'tcpip.sys (procesamiento de paquetes IPv6)'
      },
      remediations: {
        en: 'Disable IPv6 if not required, or apply August Cumulative Update.',
        ja: 'IPv6が不要な場合は無効にするか、8月の累積アップデートを適用してください。',
        fr: 'Désactiver IPv6 si non requis, ou appliquer la mise à jour cumulative d\'août.',
        de: 'Deaktivieren Sie IPv6, falls nicht benötigt, oder installieren Sie das kumulative August-Update.',
        es: 'Desactive IPv6 si no es necesario, o aplique la actualización acumulativa de agosto.'
      }
    },
    {
      id: 'vuln_3',
      cve: 'CVE-2024-21412',
      cvss: 8.1,
      status: 'Mitigated',
      patchAgeDays: 120,
      titles: {
        en: 'Windows SmartScreen Security Feature Bypass Vulnerability',
        ja: 'Windows SmartScreen セキュリティ機能バイパスの脆弱性',
        fr: 'Vulnérabilité de Contournement de la Sécurité Windows SmartScreen',
        de: 'Sicherheitslücke bei der Umgehung der Windows SmartScreen-Sicherheit',
        es: 'Vulnerabilidad de Bypass de la Función de Seguridad de Windows SmartScreen'
      },
      affectedComponents: {
        en: 'SmartScreen Filter Module',
        ja: 'SmartScreen フィルターモジュール',
        fr: 'Module de filtrage SmartScreen',
        de: 'SmartScreen-Filtermodul',
        es: 'Módulo de filtro SmartScreen'
      },
      remediations: {
        en: 'Update Windows Defender definitions and apply OS security release.',
        ja: 'Windows Defender定義を更新し、OSセキュリティリリースを適用してください。',
        fr: 'Mettre à jour les définitions Windows Defender et appliquer la version de sécurité.',
        de: 'Aktualisieren Sie die Windows Defender-Definitionen und installieren Sie das Sicherheitsupdate.',
        es: 'Actualice las definiciones de Windows Defender y aplique el parche de seguridad.'
      }
    },
    {
      id: 'vuln_4',
      cve: 'CVE-2024-38106',
      cvss: 7.8,
      status: 'Patched',
      patchAgeDays: 3,
      titles: {
        en: 'Windows Kernel Elevation of Privilege Vulnerability',
        ja: 'Windows カーネルの特権昇格の脆弱性',
        fr: 'Vulnérabilité d\'Élévation de Privilèges du Noyau Windows',
        de: 'Sicherheitslücke bei der Rechteausweitung im Windows-Kernel',
        es: 'Vulnerabilidad de Elevación de Privilegios del Núcleo de Windows'
      },
      affectedComponents: {
        en: 'Windows Kernel (ntoskrnl.exe)',
        ja: 'Windows カーネル (ntoskrnl.exe)',
        fr: 'Noyau Windows (ntoskrnl.exe)',
        de: 'Windows-Kernel (ntoskrnl.exe)',
        es: 'Núcleo de Windows (ntoskrnl.exe)'
      },
      remediations: {
        en: 'Apply latest Windows Kernel updates.',
        ja: '最新のWindowsカーネルアップデートを適用してください。',
        fr: 'Appliquer les dernières mises à jour du Noyau Windows.',
        de: 'Installieren Sie die neuesten Windows-Kernel-Updates.',
        es: 'Aplique las últimas actualizaciones del Núcleo de Windows.'
      }
    }
  ];

  return baseVulns.map(v => ({
    ...v,
    title: v.titles[lang] || v.titles.en,
    affectedComponent: v.affectedComponents[lang] || v.affectedComponents.en,
    remediation: v.remediations[lang] || v.remediations.en
  })) as SystemVulnerability[];
}

export function getLocalizedForensics(signalId: string, type: 'why' | 'current' | 'future' | 'suggested', lang: Language): string {
  const dictionary: Record<string, Record<'why' | 'current' | 'future' | 'suggested', Record<Language, string>>> = {
    net_tor: {
      why: {
        en: 'TOR routing is highly indicative of active data exfiltration or anonymous remote Command & Control handshakes bypassing proxy filters.',
        ja: 'TORルーティングは、アクティブなデータ流出や、プロキシフィルタをバイパスする匿名の遠隔C2ハンドシェイクを強く示唆しています。',
        fr: 'Le routage TOR est hautement indicatif d\'une exfiltration de données active ou d\'une négociation C2 anonyme contournant les filtres.',
        de: 'TOR-Routing ist ein starkes Indiz für aktive Datenexfiltration oder anonyme C2-Verbindungen, die Proxy-Filter umgehen.',
        es: 'El enrutamiento TOR es un fuerte indicativo de exfiltración de datos activa o conexiones de C2 anónimas que evitan filtros.'
      },
      current: {
        en: 'An anonymous socket tunnel is established. Active connection counts: 1.',
        ja: '匿名のソケットトンネルが確立されています。アクティブな接続数: 1',
        fr: 'Un tunnel de socket anonyme est établi. Nombre de connexions actives : 1.',
        de: 'Ein anisotroper Socket-Tunnel wurde aufgebaut. Aktive Verbindungen: 1.',
        es: 'Un túnel de socket anónimo está establecido. Recuento de conexiones activas: 1.'
      },
      future: {
        en: 'Permanent data theft, command loop control, or host encryption events.',
        ja: '恒久的なデータ窃盗、コマンドループ制御、またはホスト暗号化イベント（ランサムウェア）。',
        fr: 'Vol permanent de données, contrôle de la boucle de commande ou chiffrement de l\'hôte.',
        de: 'Dauerhafter Datendiebstahl, Steuerungsschleife oder Host-Verschlüsselung (Ransomware).',
        es: 'Robo permanente de datos, control de bucle de comandos o cifrado del host.'
      },
      suggested: {
        en: 'Immediately block target IP on local firewall and kill parent socket processes.',
        ja: 'ローカルファイアウォールでターゲットIPを直ちにブロックし、親ソケットプロセスを強制終了します。',
        fr: 'Bloquer immédiatement l\'IP cible sur le pare-feu local et tuer les processus sockets parents.',
        de: 'Blockieren Sie sofort die Ziel-IP in der lokalen Firewall und beenden Sie die übergeordneten Prozesse.',
        es: 'Bloquee inmediatamente la IP de destino en el firewall local y finalice los procesos primarios.'
      }
    },
    net_port_scan: {
      why: {
        en: 'Port scanning is a pre-attack reconnaissance sequence trying to locate unmitigated host services or administrative entry routes.',
        ja: 'ポートスキャンは、対策不十分なホストサービスや管理用侵入ルートを特定しようとする攻撃前段階の偵察シーケンスです。',
        fr: 'Le scan de ports est une séquence de reconnaissance de pré-attaque tentant de localiser des services non sécurisés.',
        de: 'Port-Scanning ist ein Vorbereitungsschritt, um ungeschützte Dienste oder Admin-Zugänge zu finden.',
        es: 'El escaneo de puertos es una secuencia de reconocimiento previa al ataque para localizar servicios vulnerables.'
      },
      current: {
        en: 'Incoming port-knocking attempts detected from remote source.',
        ja: 'リモート送信元からのポートノッキングの試みが検出されました。',
        fr: 'Tentatives de port-knocking entrantes détectées depuis une source distante.',
        de: 'Eingehende Port-Knocking-Versuche von einer Remote-Quelle erkannt.',
        es: 'Intentos de port-knocking entrantes detectados desde una fuente remota.'
      },
      future: {
        en: 'Targeted exploitation of newly discovered open network listeners.',
        ja: '新たに発見されたオープンネットワークリスナーを対象とした標的型エクスプロイトの実行。',
        fr: 'Exploitation ciblée de nouveaux ports d\'écoute réseau découverts.',
        de: 'Gezielte Ausnutzung neu entdeckter offener Netzwerkports.',
        es: 'Explotación dirigida de nuevos puertos de escucha de red descubiertos.'
      },
      suggested: {
        en: 'Review incoming logs, enforce local firewall dropping rules, and audit open host ports.',
        ja: 'インバウンドログを確認し、ローカルファイアウォールでドロップルールを適用し、オープンなホストポートを監査します。',
        fr: 'Vérifier les journaux, appliquer des règles de rejet de pare-feu et auditer les ports ouverts.',
        de: 'Protokolle prüfen, Firewall-Regeln aktivieren und offene Host-Ports auditieren.',
        es: 'Revise los registros, aplique reglas de firewall y audite los puertos abiertos.'
      }
    },
    net_dns_tunnel: {
      why: {
        en: 'DNS tunneling encodes payload chunks inside host domain resolution records, successfully bypassing standard firewall protocol checks.',
        ja: 'DNSトンネリングは、標準的なファイアウォールのプロトコルチェックを回避しながら、ドメイン解決レコードの中にペイロードの塊をエンコードします。',
        fr: 'Le tunneling DNS encode des fragments de charge utile dans les requêtes de domaine pour contourner les pare-feu.',
        de: 'DNS-Tunneling kodiert Payload-Teile in Domain-Auflösungseinträgen, um Firewall-Prüfungen zu umgehen.',
        es: 'El túnel DNS codifica fragmentos de carga útil en registros de dominio para evadir filtros de firewall.'
      },
      current: {
        en: 'Abnormal DNS TXT record querying volume detected targeting external hosts.',
        ja: '外部ホストをターゲットにした異常なDNS TXTレコードの問い合わせ量が検出されました。',
        fr: 'Volume anormal de requêtes DNS TXT détecté vers des hôtes externes.',
        de: 'Abnormales Volumen an DNS-TXT-Abfragen an externe Hosts erkannt.',
        es: 'Volumen anormal de consultas DNS TXT detectado hacia hosts externos.'
      },
      future: {
        en: 'Slow-rate high-evasion data exfiltration or periodic remote control command heartbeats.',
        ja: '隠蔽性の高い低速データ流出、または定期的なリモートコントロールのコマンドハートビート。',
        fr: 'Exfiltration de données lente et furtive ou signaux d\'activité de contrôle à distance.',
        de: 'Langsame, hochgradig getarnte Datenexfiltration oder periodische C2-Steuerungssignale.',
        es: 'Exfiltración de datos lenta o señales de actividad periódicas de control remoto.'
      },
      suggested: {
        en: 'Limit local DNS resolution to trusted internal active directories and check parent process execution trees.',
        ja: 'ローカルのDNS解決を信頼できる内部アクティブディレクトリに制限し、親プロセスの実行ツリーを検証します。',
        fr: 'Limiter la résolution DNS locale aux serveurs de confiance et vérifier l\'arbre des processus parents.',
        de: 'Lokale DNS-Auflösung auf vertrauenswürdige interne DCs beschränken und Prozessbäume prüfen.',
        es: 'Limite la resolución DNS a servidores de confianza y revise el árbol de procesos padre.'
      }
    },
    sys_unsigned_exec: {
      why: {
        en: 'Malicious binaries commonly download files and execute directly from AppData Temp paths without validating developer digital signatures.',
        ja: '悪意のあるバイナリは通常、開発者のデジタル署名を検証することなく、AppDataの一時パスにファイルをダウンロードして直接実行します。',
        fr: 'Les binaires malveillants se déploient souvent dans les dossiers Temp sans signature numérique valide.',
        de: 'Schadprogramme laden häufig Dateien in Temp-Pfade herunter und führen sie ohne digitale Signatur aus.',
        es: 'Los binarios maliciosos a menudo se descargan en rutas Temp y se ejecutan directamente sin firma digital.'
      },
      current: {
        en: 'Active execution of non-signed executables detected from local user Temp storage.',
        ja: 'ローカルユーザーの一時ストレージ（Temp）から、デジタル署名のないプログラムのアクティブな実行を検出。',
        fr: 'Exécution active de binaires non signés détectée dans le stockage utilisateur Temp.',
        de: 'Aktive Ausführung unsignierter Dateien im lokalen Temp-Verzeichnis erkannt.',
        es: 'Ejecución activa de archivos no firmados detectada en el almacenamiento Temp de usuario.'
      },
      future: {
        en: 'Host backdoor planting, local file modification, or payload execution acceleration.',
        ja: 'ホストへのバックドアの設置、ローカルファイルの改ざん、またはペイロード実行の加速。',
        fr: 'Installation de porte dérobée, altération de fichiers ou accélération d\'exécution.',
        de: 'Installation von Backdoors, Änderung lokaler Dateien oder Beschleunigung von Payload-Aktivitäten.',
        es: 'Instalación de puertas traseras, modificación de archivos o ejecución de payloads.'
      },
      suggested: {
        en: 'Terminate the suspect process immediately, locate and quarantine the file, and inspect parent executing context.',
        ja: '直ちに疑わしいプロセスを終了し、該当ファイルを隔離して、親の実行コンテキストを調査します。',
        fr: 'Terminer le processus suspect immédiatement, isoler le binaire et inspecter le processus parent.',
        de: 'Verdächtigen Prozess sofort beenden, Datei isolieren und übergeordneten Kontext prüfen.',
        es: 'Termine el proceso sospechoso de inmediato, aísle el archivo e investigue el contexto padre.'
      }
    },
    sys_priv_escalation: {
      why: {
        en: 'LSASS memory extraction allows unauthorized malicious actors to steal cleartext user credentials, paving the way for network-wide lateral movement.',
        ja: 'LSASSメモリ抽出により、攻撃者はプレーンテキストの資格情報を盗み出し、ネットワーク全体への横方向の展開（ラテラルムーブメント）への足がかりを得ます。',
        fr: 'L\'extraction mémoire LSASS permet de voler des identifiants utilisateur en clair, facilitant le mouvement latéral.',
        de: 'LSASS-Speicherextraktion ermöglicht den Diebstahl von Passwörtern im Klartext und ebnet den Weg für laterale Bewegungen.',
        es: 'La extracción de memoria LSASS permite robar credenciales de usuario en texto claro, facilitando el movimiento lateral.'
      },
      current: {
        en: 'Memory handles on LSA Credential Guard processes have been compromised.',
        ja: 'LSA Credential Guardプロセスのメモリハンドルが不正に侵害されました。',
        fr: 'Les descripteurs de mémoire sur les processus LSA Credential Guard ont été compromis.',
        de: 'Speicher-Handles auf LSA-Credential-Guard-Prozesse wurden kompromittiert.',
        es: 'Los identificadores de memoria de los procesos LSA Credential Guard se han visto comprometidos.'
      },
      future: {
        en: 'Total Administrative compromise of the local network domain controller.',
        ja: 'ローカルネットワークドメインコントローラーの完全な管理者権限の喪失。',
        fr: 'Compromission administrative totale du contrôleur de domaine réseau local.',
        de: 'Vollständige administrative Kompromittierung des lokalen Domain-Controllers.',
        es: 'Compromiso administrativo total del controlador de dominio de la red local.'
      },
      suggested: {
        en: 'Isolate PC, enforce administrative passwords change, and check for LSASS dump files.',
        ja: 'PCをネットワークから隔離し、管理者パスワードの変更を強制し、LSASSのダンプファイルの有無を確認します。',
        fr: 'Isoler le PC, forcer le changement des mots de passe admin et chercher des fichiers de vidage LSASS.',
        de: 'PC isolieren, Änderung von Admin-Passwörtern erzwingen und nach LSASS-Dump-Dateien suchen.',
        es: 'Aísle la PC, fuerce el cambio de contraseñas de administrador y busque archivos de volcado de LSASS.'
      }
    },
    sys_startup_hijack: {
      why: {
        en: 'Adding startup paths creates durable persistence mechanisms, guaranteeing payload execution across system restarts.',
        ja: 'スタートアップパスを追加すると、システム再起動をまたいでペイロードの実行が保証され、恒久的な永続化メカニズムが形成されます。',
        fr: 'L\'ajout de chemins de démarrage crée des mécanismes de persistance, garantissant l\'exécution après redémarrage.',
        de: 'Das Hinzufügen von Autostart-Pfaden schafft Persistenz und sichert die Ausführung nach Systemstarts.',
        es: 'La adición de rutas de inicio crea mecanismos de persistencia, garantizando la ejecución tras reiniciar.'
      },
      current: {
        en: 'New persistence value pointing to unrecognized executable written into administrative Run registry registry keys.',
        ja: '管理用Runレジストリキーに、未確認の実行可能ファイルを指す新しい永続化の値が書き込まれました。',
        fr: 'Nouvelle valeur de persistance pointant vers un exécutable inconnu écrite dans la clé Run.',
        de: 'Neuer Autostart-Eintrag für eine unbekannte ausführbare Datei in den Run-Schlüsseln registriert.',
        es: 'Nuevo valor de persistencia escrito en la clave de registro Run apuntando a un ejecutable no reconocido.'
      },
      future: {
        en: 'Uncontrolled software deployment, recurring backdoor execution, or covert lateral tool staging.',
        ja: '制御不能なソフトウェアの展開、再発するバックドア実行、または隠密な横展開ツールのステージング。',
        fr: 'Déploiement logiciel non contrôlé, exécution de portes dérobées récurrentes ou installation d\'outils.',
        de: 'Unkontrolliertes Ausführen von Software, wiederholte Backdoor-Starts oder Bereitstellung von Hacking-Tools.',
        es: 'Despliegue de software no controlado, ejecuciones recurrentes de puertas traseras o preparación de herramientas.'
      },
      suggested: {
        en: 'Delete the unauthorized registry value, find and quarantine the target file, and verify local startup policies.',
        ja: '不正なレジストリ値を削除し、ターゲットファイルを探して隔離し、ローカルのスタートアップポリシーを検証します。',
        fr: 'Supprimer la valeur de registre non autorisée, isoler le fichier cible et vérifier les stratégies de démarrage.',
        de: 'Unautorisierten Registrierungswert löschen, Zieldatei isolieren und Autostart-Richtlinien prüfen.',
        es: 'Elimine el valor del registro, localice y aísle el archivo de destino y verifique las políticas de inicio.'
      }
    },
    sys_powershell_encoded: {
      why: {
        en: 'Attackers use obfuscated PowerShell triggers to bypass endpoint detection filters while maintaining full remote command capabilities.',
        ja: '攻撃者はエンドポイント検知フィルター（EDR）を回避しつつ、フルリモートコマンド機能の維持を目的に、難読化されたPowerShellを駆使します。',
        fr: 'Les attaquants utilisent des commandes PowerShell obfusquées pour contourner les antivirus tout en gardant le contrôle.',
        de: 'Angreifer nutzen verschleierte PowerShell-Befehle, um Antiviren-Filter zu umgehen und volle Fernsteuerung zu behalten.',
        es: 'Los atacantes utilizan comandos de PowerShell obscurecidos para evadir filtros de EDR y mantener control remoto.'
      },
      current: {
        en: 'PowerShell was spawned with highly entropy base64 encoded strings or nested pipeline scripts.',
        ja: '高エントロピーなbase64エンコード文字列、または入れ子構造のパイプラインスクリプトを伴うPowerShellが起動されました。',
        fr: 'PowerShell a été lancé avec des chaînes base64 de forte entropie ou des scripts imbriqués.',
        de: 'PowerShell wurde mit stark unstrukturierten Base64-Zeichenfolgen oder verschachtelten Pipeline-Skripten gestartet.',
        es: 'PowerShell se generó con cadenas base64 de alta entropía o scripts de tubería anidados.'
      },
      future: {
        en: 'In-memory execution of payloads, stealth administrative activities, or immediate credential dumping.',
        ja: 'メモリ内でのペイロード実行、ステルスな管理者活動、または即時の資格情報収集。',
        fr: 'Exécution de charges utiles en mémoire, activités d\'administration furtives ou vol d\'identifiants.',
        de: 'Ausführung im Arbeitsspeicher, getarnte administrative Aktivitäten oder direkter Credential-Diebstahl.',
        es: 'Ejecución de payloads en memoria, actividades administrativas sigilosas o robo inmediato de credenciales.'
      },
      suggested: {
        en: 'Analyze the PowerShell script using offline base64 decoding utilities and investigate parent process details.',
        ja: 'オフラインのbase64デコードユーティリティを使用してPowerShellスクリプトを分析し、親プロセスの詳細を調査します。',
        fr: 'Analyser le script PowerShell via décodage base64 hors ligne et inspecter le processus parent.',
        de: 'Analysieren Sie das PowerShell-Skript offline (z. B. Base64-Dekodierung) und prüfen Sie den Elternprozess.',
        es: 'Analice el script usando herramientas de decodificación base64 e investigue el proceso padre.'
      }
    },
    user_suspicious_download: {
      why: {
        en: 'Double extension names (e.g., pdf.exe) manipulate UI rendering options to deceive analysts into running dangerous files.',
        ja: '二重拡張子（例：pdf.exe）は、オペレーティングシステムのUI表示オプションを悪用し、安全なドキュメントと錯覚させて危険なファイルを実行させます。',
        fr: 'Les doubles extensions (ex: pdf.exe) trompent l\'utilisateur pour lui faire exécuter un fichier dangereux.',
        de: 'Doppelte Endungen (z. B. pdf.exe) täuschen den Benutzer, damit dieser gefährliche Programme startet.',
        es: 'Las extensiones dobles (ej: pdf.exe) engañan al usuario para que ejecute archivos peligrosos.'
      },
      current: {
        en: 'Double extension execution triggered. Temporary process instance created.',
        ja: '二重拡張子ファイルが実行されました。一時的なプロセスインスタンスが立ち上がっています。',
        fr: 'Exécution de double extension déclenchée. Processus temporaire lancé.',
        de: 'Ausführung einer doppelten Dateiendung ausgelöst. Temporäre Prozessinstanz gestartet.',
        es: 'Ejecución de doble extensión activada. Proceso temporal iniciado.'
      },
      future: {
        en: 'Direct trojan deployment, systemic keylogging, or full administrative bypass.',
        ja: '直接的なトロイの木馬の配置、システム全体のキーロガー活動、または完全な管理者バイパス。',
        fr: 'Déploiement direct de chevaux de Troie, keylogging systémique ou contournement de sécurité.',
        de: 'Direkte Installation von Trojanern, Tastaturüberwachung (Keylogger) oder Admin-Bypass.',
        es: 'Despliegue de troyanos, registro de teclas a nivel sistema o bypass de seguridad.'
      },
      suggested: {
        en: 'Immediately terminate process, check file hashes with VirusTotal APIs, and run local security scans.',
        ja: '直ちにプロセスを終了し、VirusTotal API等でファイルハッシュを確認の上、ローカルセキュリティスキャンを実行します。',
        fr: 'Arrêter le processus, vérifier le hash sur VirusTotal et lancer une analyse locale.',
        de: 'Prozess stoppen, Datei-Hash bei VirusTotal prüfen und lokalen Sicherheits-Scan starten.',
        es: 'Finalice el proceso, verifique el hash del archivo en VirusTotal y realice un escaneo local.'
      }
    },
    user_usb_autorun: {
      why: {
        en: 'USB insertion launches are high-risk physical vectors commonly executing pre-compiled payload exploits directly.',
        ja: 'USB挿入に伴う起動は、事前コンパイルされたペイロードエクスプロイトを物理的に直接実行する高リスクな攻撃ベクターです。',
        fr: 'Les lancements automatiques USB sont des vecteurs physiques à haut risque qui exécutent des exploits.',
        de: 'Autostarts von USB-Geräten sind physische Bedrohungen, die häufig Exploits direkt ausführen.',
        es: 'Los inicios automáticos de USB son vectores físicos de alto riesgo que ejecutan exploits directamente.'
      },
      current: {
        en: 'External storage driver attached and corresponding binary executed immediately.',
        ja: '外部ストレージドライバーがマウントされ、対応するバイナリファイルが直ちに実行されました。',
        fr: 'Périphérique USB externe branché et binaire exécuté immédiatement dans la foulée.',
        de: 'Externes USB-Laufwerk angeschlossen und zugehörige ausführbare Datei sofort gestartet.',
        es: 'Dispositivo USB conectado y ejecutable correspondiente lanzado inmediatamente.'
      },
      future: {
        en: 'Host firmware infection, offline credential dumping, or secure sandbox bypass.',
        ja: 'ホストファームウェアの感染、オフラインの資格情報抽出、またはセキュアサンドボックスの回避。',
        fr: 'Infection de micrologiciel, vidage de mots de passe hors ligne ou contournement du bac à sable.',
        de: 'Infizierung von Firmware, Offline-Diebstahl von Zugangsdaten oder Umgehung der Sandbox.',
        es: 'Infección de firmware, volcado de credenciales offline o bypass de sandbox seguro.'
      },
      suggested: {
        en: 'Eject the USB device, quarantine all newly added files, and execute active memory diagnostics.',
        ja: 'USBデバイスを取り外し、新しく追加されたすべてのファイルを隔離し、アクティブメモリの診断を実行します。',
        fr: 'Éjecter la clé USB, isoler les fichiers récents et lancer un diagnostic de mémoire.',
        de: 'USB-Gerät auswerfen, neu hinzugefügte Dateien isolieren und Speichereigenschaften diagnostizieren.',
        es: 'Expulse el dispositivo USB, aísle los archivos recientes y ejecute diagnósticos de memoria.'
      }
    },
    intel_c2_feed: {
      why: {
        en: 'Direct connection attempts to known C2 IP addresses represent highly confident active compromises or trojan communications.',
        ja: '既知のC2（指令サーバー）IPアドレスへの直接的な通信試行は、高確率でアクティブなシステム侵害またはトロイの木馬の活動を裏付けています。',
        fr: 'Les tentatives de connexion directe vers des IP C2 indiquent une compromission avérée ou un cheval de Troie actif.',
        de: 'Direkte Verbindungsversuche zu bekannten C2-IPs zeugen von einer fast sicheren Kompromittierung.',
        es: 'Intentos de conexión directa a IPs de C2 conocidas representan un compromiso activo o troyano.'
      },
      current: {
        en: 'Active tcp egress handshake reported by NDIS driver filters.',
        ja: 'NDISドライバフィルタによって報告されたアクティブなTCP送信ハンドシェイク。',
        fr: 'Négociation de connexion TCP sortante active signalée par le pilote de filtrage NDIS.',
        de: 'Aktiver ausgehender TCP-Handshake vom NDIS-Filtertreiber gemeldet.',
        es: 'Apretón de manos TCP saliente activo informado por el controlador NDIS.'
      },
      future: {
        en: 'Remote deployment of ransomware or modular keylogger drivers.',
        ja: 'ランサムウェアやモジュール式キーロガー等の追加有害コンポーネントのリモート配布と実行。',
        fr: 'Déploiement à distance de rançongiciels ou de pilotes d\'enregistrement de frappe modulaires.',
        de: 'Installation von Ransomware oder modularen Keyloggern aus der Ferne.',
        es: 'Despliegue remoto de ransomware o controladores registradores de teclas.'
      },
      suggested: {
        en: 'Isolate system from local network; perform memory dump of the parent PID.',
        ja: 'システムをローカルネットワークから直ちに切断・隔離し、該当する親プロセスのメモリダンプを作成します。',
        fr: 'Isoler le système du réseau local ; effectuer un vidage mémoire du PID parent.',
        de: 'System vom lokalen Netzwerk trennen; Speicherauszug des Elternprozesses (PID) erstellen.',
        es: 'Aísle el sistema de la red local; realice un volcado de memoria del PID padre.'
      }
    },
    intel_malicious_domain: {
      why: {
        en: 'Requests to open blacklisted domain targets typically indicate active phishing callbacks or remote Trojan activity.',
        ja: 'ブラックリストに登録されたドメインへのアクセス要求は、多くの場合アクティブなフィッシングのコールバックや遠隔操作ウイルスの通信を意味します。',
        fr: 'Les requêtes vers des domaines sur liste noire indiquent des retours de phishing ou des activités de chevaux de Troie.',
        de: 'Anfragen an Blacklist-Domains deuten meist auf Phishing-Rückmeldungen oder Trojaner-Aktivitäten hin.',
        es: 'Las solicitudes a dominios de lista negra suelen indicar retours de phishing o troyanos.'
      },
      current: {
        en: 'Host DNS resolver requested address resolution for active blacklisted threat target.',
        ja: 'ホストのDNSリゾルバーが、アクティブなブラックリスト脅威ドメインのアドレス解決を要求しました。',
        fr: 'Le résolveur DNS de l\'hôte a demandé la résolution pour une cible malveillante sur liste noire.',
        de: 'Der Host-DNS-Resolver hat die Auflösung einer blockierten Phishing-Domain angefordert.',
        es: 'El solucionador DNS del host solicitó la resolución para un objetivo malicioso en lista negra.'
      },
      future: {
        en: 'Staging of secondary exploits, theft of browser storage tokens, or further malicious callbacks.',
        ja: '二次的なエクスプロイトのステージング、ブラウザストレージトークンの窃盗、または追加の有害コールバック。',
        fr: 'Préparation d\'exploits secondaires, vol de jetons de navigateur ou appels malveillants récurrents.',
        de: 'Einschleusen weiterer Schadsoftware, Diebstahl von Browser-Sitzungstoken oder weitere C2-Meldungen.',
        es: 'Preparación de exploits secundarios, robo de tokens de sesión o llamadas maliciosas adicionales.'
      },
      suggested: {
        en: 'Verify DNS queries records, update hosts routing table, and check local web cache telemetry.',
        ja: 'DNS問い合わせ履歴を確認し、hostsルーティングテーブルを検証、ローカルのウェブキャッシュログを精査します。',
        fr: 'Vérifier les requêtes DNS, mettre à jour la table des hôtes et inspecter le cache Web local.',
        de: 'DNS-Abfragen prüfen, Hosts-Datei aktualisieren und lokalen Web-Cache auditieren.',
        es: 'Verifique las consultas DNS, actualice la tabla de hosts y revise la caché web local.'
      }
    }
  };

  const entry = dictionary[signalId];
  if (!entry) {
    return 'This security signal identifies an anomalous deviation from standard Windows and network baselines.';
  }
  return entry[type][lang] || entry[type].en;
}
