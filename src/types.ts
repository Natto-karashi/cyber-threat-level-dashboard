/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ThreatSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface SecuritySignal {
  id: string;
  category: 'Network' | 'System' | 'Vulnerability' | 'User Activity' | 'Intel';
  name: string;
  description: string;
  weight: number;      // Multiplier (0.0 to 1.0)
  confidence: number;  // Initial sensor accuracy (0.0 to 1.0)
  severity: number;    // Base severity penalty (0 to 100)
  decayRate: number;   // Linear or exponential half-life in seconds
  value: boolean;      // True if active/triggered
  triggeredAt?: number;// Timestamp when triggered
  correlationGroup?: string; // Group ID to detect co-occurring attacks
}

export interface TelemetryEvent {
  id: string;
  timestamp: number;
  category: 'Network' | 'System' | 'Vulnerability' | 'User Activity' | 'Intel';
  title: string;
  description: string;
  severity: ThreatSeverity;
  scoreImpact: number;
  whyItMatters: string;
  currentImpact: string;
  futureImpact: string;
  suggestedAction: string;
  urgency: 'Immediate' | 'Scheduled' | 'Low Priority';
}

export interface RiskPrediction {
  horizon: '1 Hour' | '24 Hours' | '7 Days';
  probability: number; // Percent 0-100
  dominantVectors: string[];
  mathematicalExplanation: string;
}

export interface SystemVulnerability {
  id: string;
  cve: string;
  title: string;
  affectedComponent: string;
  cvss: number;
  remediation: string;
  status: 'Unpatched' | 'Mitigated' | 'Patched';
  patchAgeDays: number;
}

export interface SecurityStatus {
  threatLevel: number; // 0-100
  confidenceScore: number; // 0-100 percentage
  overallState: 'Safe' | 'Guarded' | 'Elevated' | 'High' | 'Critical';
}
