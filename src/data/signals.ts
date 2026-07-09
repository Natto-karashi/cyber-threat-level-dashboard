/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SecuritySignal, SystemVulnerability } from '../types';

export const DEFAULT_SIGNALS: SecuritySignal[] = [
  // NETWORK SIGNALS
  {
    id: 'net_tor',
    category: 'Network',
    name: 'TOR Relay / Exit Node Connection',
    description: 'Outbound TCP connection to known TOR network relay or exit router.',
    weight: 0.9,
    confidence: 0.95,
    severity: 85,
    decayRate: 1800, // half life 30 mins
    value: false,
    correlationGroup: 'exfiltration'
  },
  {
    id: 'net_port_scan',
    category: 'Network',
    name: 'Inbound Port Scanning',
    description: 'High rate of SYN attempts over multiple sequential ports from a single source IP.',
    weight: 0.6,
    confidence: 0.85,
    severity: 45,
    decayRate: 600, // half life 10 mins
    value: false,
    correlationGroup: 'recon'
  },
  {
    id: 'net_dns_tunnel',
    category: 'Network',
    name: 'DNS Tunneling Detection',
    description: 'Abnormal TXT record query volume with high-entropy subdomains, indicating C2 tunneling.',
    weight: 0.85,
    confidence: 0.9,
    severity: 80,
    decayRate: 3600,
    value: false,
    correlationGroup: 'c2'
  },
  {
    id: 'net_unrecognized_vpn',
    category: 'Network',
    name: 'Unrecognized WireGuard/VPN Tunnel',
    description: 'Active encrypted tunnel session created to an unclassified public destination.',
    weight: 0.5,
    confidence: 0.8,
    severity: 40,
    decayRate: 1200,
    value: false,
    correlationGroup: 'exfiltration'
  },

  // SYSTEM SIGNALS
  {
    id: 'sys_unsigned_exec',
    category: 'System',
    name: 'Unsigned Executable from Temp Directory',
    description: 'Process executing from AppData\\Local\\Temp with no valid Microsoft or third-party digital signature.',
    weight: 0.8,
    confidence: 0.9,
    severity: 70,
    decayRate: 3600,
    value: false,
    correlationGroup: 'execution'
  },
  {
    id: 'sys_priv_escalation',
    category: 'System',
    name: 'LSA Credential Guard Bypass / LSASS Access',
    description: 'Unauthorized handle request to Local Security Authority Subsystem Service (LSASS) with query rights.',
    weight: 0.95,
    confidence: 0.98,
    severity: 95,
    decayRate: 7200,
    value: false,
    correlationGroup: 'credential_theft'
  },
  {
    id: 'sys_startup_hijack',
    category: 'System',
    name: 'System Startup Registry Modification',
    description: 'New value written to Registry Key HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run pointing to local binary.',
    weight: 0.7,
    confidence: 0.95,
    severity: 60,
    decayRate: 7200,
    value: false,
    correlationGroup: 'persistence'
  },
  {
    id: 'sys_powershell_encoded',
    category: 'System',
    name: 'Obfuscated PowerShell Execution',
    description: 'PowerShell.exe spawned with -EncodedCommand or highly obfuscated pipeline operators.',
    weight: 0.85,
    confidence: 0.9,
    severity: 75,
    decayRate: 1800,
    value: false,
    correlationGroup: 'execution'
  },

  // USER ACTIVITY SIGNALS
  {
    id: 'user_suspicious_download',
    category: 'User Activity',
    name: 'Double Extension Execution',
    description: 'User initiated run for a file with double extension patterns such as Invoice.pdf.exe.',
    weight: 0.9,
    confidence: 0.95,
    severity: 80,
    decayRate: 1800,
    value: false,
    correlationGroup: 'execution'
  },
  {
    id: 'user_usb_autorun',
    category: 'User Activity',
    name: 'USB Removable Drive Binary Launch',
    description: 'Executable launched immediately following driver attachment of external USB volume.',
    weight: 0.65,
    confidence: 0.88,
    severity: 55,
    decayRate: 3600,
    value: false,
    correlationGroup: 'execution'
  },

  // INTEL SIGNALS
  {
    id: 'intel_c2_feed',
    category: 'Intel',
    name: 'Threat Intelligence Match: Known C2 IP',
    description: 'Active outbound packet destined to an IP designated as active Command & Control in AlienVault OTX/Feodo Tracker.',
    weight: 0.95,
    confidence: 0.99,
    severity: 98,
    decayRate: 3600,
    value: false,
    correlationGroup: 'c2'
  },
  {
    id: 'intel_malicious_domain',
    category: 'Intel',
    name: 'Spamhaus/OpenPhish Domain Request',
    description: 'DNS lookup query resolved against a domain blacklisted on OpenPhish active feeds.',
    weight: 0.8,
    confidence: 0.95,
    severity: 70,
    decayRate: 1800,
    value: false,
    correlationGroup: 'recon'
  }
];

export const DEFAULT_VULNERABILITIES: SystemVulnerability[] = [
  {
    id: 'vuln_1',
    cve: 'CVE-2024-30078',
    title: 'Windows Wi-Fi Remote Code Execution Vulnerability',
    affectedComponent: 'Windows Network Stack (nwifi.sys)',
    cvss: 9.8,
    remediation: 'Apply Windows Cumulative Security Patch KB5039211 or later.',
    status: 'Unpatched',
    patchAgeDays: 45
  },
  {
    id: 'vuln_2',
    cve: 'CVE-2024-38063',
    title: 'Windows TCP/IP Remote Code Execution Vulnerability',
    affectedComponent: 'tcpip.sys (IPv6 Packet Processing)',
    cvss: 9.8,
    remediation: 'Disable IPv6 if not required, or apply August Cumulative Update.',
    status: 'Unpatched',
    patchAgeDays: 14
  },
  {
    id: 'vuln_3',
    cve: 'CVE-2024-21412',
    title: 'Windows SmartScreen Security Feature Bypass Vulnerability',
    affectedComponent: 'SmartScreen Filter Module',
    cvss: 8.1,
    remediation: 'Update Windows Defender definitions and apply OS security release.',
    status: 'Mitigated',
    patchAgeDays: 120
  },
  {
    id: 'vuln_4',
    cve: 'CVE-2024-38106',
    title: 'Windows Kernel Elevation of Privilege Vulnerability',
    affectedComponent: 'Windows Kernel (ntoskrnl.exe)',
    cvss: 7.8,
    remediation: 'Apply latest Windows Kernel updates.',
    status: 'Patched',
    patchAgeDays: 3
  }
];
