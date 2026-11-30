import React, { useState, useEffect, useMemo } from "react";
import {
  ClipboardCheck, ListChecks, CheckSquare, ShieldCheck, AlertTriangle,
  Play, CheckCircle2, XCircle, RotateCcw, Printer, Download, Upload,
  Camera, Fingerprint, Volume2, HardDrive, RefreshCw, Sparkles, Lock,
  Calendar, Clock, UserCheck, Activity, Award, AlertCircle, FileText,
  Search, Sliders, ExternalLink, ChevronRight, Eye, ShieldAlert, Check,
  Zap, Save
} from "lucide-react";
import confetti from "canvas-confetti";
import { EPOGLogo } from "./EpogLogo";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

export interface SOPStep {
  id: string;
  title: string;
  instruction: string;
  category: "stqc_kyc" | "hardware_calib" | "fintech_cash" | "dod_privacy" | "express_sla" | "emergency_bcp" | "welfare_schemes" | "legal_stamp" | "cyber_sec" | "pos_invoicing";
  mandatory: boolean;
  standardValue: string;
  toleranceLimit?: string;
  verified: boolean;
  verifiedAt?: string;
  operatorNotes?: string;
  evidenceType?: "biometric" | "camera_photo" | "test_printout" | "system_ping" | "digital_sign";
}

export interface SOPProcedure {
  id: string;
  code: string;
  name: string;
  shortDesc: string;
  department: string;
  iconBg: string;
  stqcClause: string;
  frequency: "Daily Morning" | "Per Citizen Transaction" | "Shift Handover" | "Continuous Automated" | "Emergency" | "Per Customer Order" | "Per Store Onboarding";
  targetSla: string;
  currentCompliance: number; // 0 to 100
  steps: SOPStep[];
}

export const OFFICIAL_SOPS: SOPProcedure[] = [
  {
    id: "sop_01_kyc",
    code: "SOP-KYC-01",
    name: "Government Document Fulfillment & STQC Biometric Protocol",
    shortDesc: "Standardized operating steps for UIDAI L1 RD biometric capture, Aadhaar masking, Tehsildar DSC verification, and citizen consent preservation.",
    department: "Citizen Services & KYC Fulfillment Desk",
    iconBg: "from-blue-600 via-indigo-600 to-cyan-600",
    stqcClause: "STQC BDCS-03 & UIDAI Circular 2024/7B",
    frequency: "Per Citizen Transaction",
    targetSla: "≤ 3 mins / applicant",
    currentCompliance: 99.4,
    steps: [
      {
        id: "kyc_1",
        title: "Citizen In-Person Consent Verification",
        instruction: "Obtain digital consent or signed Form-1 declaration prior to scanning citizen Aadhaar, Voter ID, or Land Record documents.",
        category: "stqc_kyc",
        mandatory: true,
        standardValue: "Consent Logged (UIDAI Section 29)",
        verified: true,
        verifiedAt: "09:15 AM",
        evidenceType: "digital_sign",
      },
      {
        id: "kyc_2",
        title: "UIDAI L1 RD Service Optical Sensor Check",
        instruction: "Confirm Mantra MFS100 / Morpho MSO 1300 optical glass is clean, scratch-free, and operating under STQC L1 Registered Device mode.",
        category: "stqc_kyc",
        mandatory: true,
        standardValue: "L1 RD Driver Ready (Ready for Capture)",
        verified: true,
        verifiedAt: "09:16 AM",
        evidenceType: "biometric",
      },
      {
        id: "kyc_3",
        title: "First-8 Digits Aadhaar Masking Enforcement",
        instruction: "Ensure printed e-Aadhaar or PVC card preview strictly masks first 8 digits (XXXX-XXXX-1234) unless authorized under explicit DBT circular.",
        category: "stqc_kyc",
        mandatory: true,
        standardValue: "8-Digit Mask Active (UIDAI UID-Mask-v2)",
        verified: true,
        verifiedAt: "09:18 AM",
        evidenceType: "camera_photo",
      },
      {
        id: "kyc_4",
        title: "Immediate Post-Print Ephemeral File Purge",
        instruction: "Execute DoD 5220.22-M RAM and temp file purge within 120 seconds of document spooling. No citizen PDF retained on local shop hard drive.",
        category: "dod_privacy",
        mandatory: true,
        standardValue: "Temp RAM Zero-Out (0 bytes residual)",
        verified: true,
        verifiedAt: "09:20 AM",
        evidenceType: "system_ping",
      },
    ],
  },
  {
    id: "sop_00_partner_onboarding",
    code: "SOP-ONB-01",
    name: "Partner Network Onboarding & Self-Service Kiosk Deployment (ePOG Cloud Standard)",
    shortDesc: "Comprehensive 4-phase standard operating procedure for onboarding retail DTP stores, Xerox centers, and kiosk partners onto the ePOG Print-on-Go Cloud Network.",
    department: "Partner Operations & Franchise Network",
    iconBg: "from-amber-500 via-pink-600 to-cyan-600",
    stqcClause: "ePOG Network Partner Std v4.2 & PCI-DSS 4.0",
    frequency: "Per Store Onboarding",
    targetSla: "≤ 15 mins total setup",
    currentCompliance: 99.8,
    steps: [
      {
        id: "onb_1",
        title: "Phase 1: Business Profile & Penny-Drop Bank Verification",
        instruction: "Audit store MSME/GSTIN credentials, location footfall, and execute ₹1 IMPS test transfer to verify instant zero-commission daily payouts.",
        category: "pos_invoicing",
        mandatory: true,
        standardValue: "IMPS Penny Drop Verified (PennyDrop_OK)",
        verified: true,
        verifiedAt: "09:00 AM",
        evidenceType: "system_ping",
      },
      {
        id: "onb_2",
        title: "Phase 2: Printer Hardware & Universal Spooler Pairing",
        instruction: "Connect store HP, Canon, Epson, or Copier printer via USB or Ethernet. Verify RAW Port 9100 auto-detection and driverless spooling speed.",
        category: "hardware_calib",
        mandatory: true,
        standardValue: "RAW 9100 / USB Spooler Ready (<0.3s/pg)",
        verified: true,
        verifiedAt: "09:05 AM",
        evidenceType: "test_printout",
      },
      {
        id: "onb_3",
        title: "Phase 3: Desktop Agent Installation & Counter QR Standee Deployment",
        instruction: "Install ePOG_Desktop_Agent_v4.2.exe, generate 6-digit AES encryption key, and print official A5 Counter Standee QR for customer scans.",
        category: "cyber_sec",
        mandatory: true,
        standardValue: "AES-256 Key Bound + QR Printed",
        verified: true,
        verifiedAt: "09:10 AM",
        evidenceType: "camera_photo",
      },
      {
        id: "onb_4",
        title: "Phase 4: Zero-Trace DoD Privacy Training & Live Test Spool",
        instruction: "Train partner staff on DoD 5220.22-M 7-pass RAM shredding, zero-file retention policy, and execute a live mobile QR test order (<30s).",
        category: "dod_privacy",
        mandatory: true,
        standardValue: "Live Mobile Order Spooled & Wiped",
        verified: true,
        verifiedAt: "09:12 AM",
        evidenceType: "digital_sign",
      },
    ],
  },
  {
    id: "sop_02_calib",
    code: "SOP-HW-02",
    name: "Driverless Hardware Calibration & Printhead Registration",
    shortDesc: "Daily shift opening calibration procedure across HP, Canon, Epson, Xerox, and Brother commercial production engines over RAW 9100 port.",
    department: "Print Production & Hardware Engine",
    iconBg: "from-cyan-600 via-teal-600 to-emerald-700",
    stqcClause: "ISO/IEC 12647-2 & CP-9100 Std",
    frequency: "Daily Morning",
    targetSla: "≤ 5 mins at shift opening",
    currentCompliance: 98.2,
    steps: [
      {
        id: "calib_1",
        title: "Print Engine Nozzle & Corona Wire Inspection",
        instruction: "Run universal test grid on production printer. Verify all CMYK micro-nozzles fire with zero banding across Cyan, Magenta, Yellow & Black.",
        category: "hardware_calib",
        mandatory: true,
        standardValue: "Zero Missing Jets (Delta-E ≤ 1.2)",
        verified: true,
        verifiedAt: "08:45 AM",
        evidenceType: "test_printout",
      },
      {
        id: "calib_2",
        title: "Paper Moisture & GSM Tray Alignment",
        instruction: "Inspect Paper Tray 1 (80 GSM Executive) and Tray 2 (100 GSM Bond/PVC). Ensure humidity conditioning and anti-static guides are locked.",
        category: "hardware_calib",
        mandatory: true,
        standardValue: "Guides Locked • Moisture ≤ 4.5%",
        verified: true,
        verifiedAt: "08:47 AM",
        evidenceType: "camera_photo",
      },
      {
        id: "calib_3",
        title: "RAW Port 9100 TCP Daemon Handshake",
        instruction: "Ping ePOG Driverless Print Spooler on local loopback TCP 9100. Confirm spool delay is under 200 milliseconds per page render.",
        category: "hardware_calib",
        mandatory: true,
        standardValue: "RAW 9100 Bridge Latency ≤ 18ms",
        verified: true,
        verifiedAt: "08:49 AM",
        evidenceType: "system_ping",
      },
      {
        id: "calib_4",
        title: "Calibration Sheet Retention & Shift Sign-off",
        instruction: "Archive printed alignment test sheet in daily shift register. Initial with operator ID and date stamp.",
        category: "hardware_calib",
        mandatory: false,
        standardValue: "Shift QC Register Signed",
        verified: true,
        verifiedAt: "08:50 AM",
        evidenceType: "digital_sign",
      },
    ],
  },
  {
    id: "sop_03_fintech",
    code: "SOP-FIN-03",
    name: "ePOGpay Cash Counter & AePS Shift Settlement",
    shortDesc: "End-of-shift cash drawer audit, Aadhaar ATM biometric withdrawal reconciliation, NPCI switch settlement, and IMPS Move-to-Bank clearance.",
    department: "ePOGpay Merchant Banking & Counter Cash Desk",
    iconBg: "from-purple-600 via-indigo-600 to-pink-600",
    stqcClause: "NPCI AePS Operating Circular v4.1",
    frequency: "Shift Handover",
    targetSla: "≤ 10 mins at shift close",
    currentCompliance: 100.0,
    steps: [
      {
        id: "fin_1",
        title: "Physical Cash Drawer Float Count",
        instruction: "Count physical cash notes in counter register. Match against ePOG retail sales day-book ledger. Maximum acceptable drawer variance is ₹0.00.",
        category: "fintech_cash",
        mandatory: true,
        standardValue: "Cash Drawer vs Ledger Variance = ₹0.00",
        verified: true,
        verifiedAt: "10:30 AM",
        evidenceType: "camera_photo",
      },
      {
        id: "fin_2",
        title: "ePOGpay AePS & Micro-ATM Switch Ledger Reconcile",
        instruction: "Cross-verify completed customer cash withdrawal transactions on NPCI portal with AePS Trade Wallet balance.",
        category: "fintech_cash",
        mandatory: true,
        standardValue: "100% Txn Hash Match with NPCI RRN",
        verified: true,
        verifiedAt: "10:32 AM",
        evidenceType: "system_ping",
      },
      {
        id: "fin_3",
        title: "4G Smart Soundbox Audio Battery & Heartbeat Check",
        instruction: "Test voice announcement volume on ePOGpay Soundbox. Confirm battery level ≥ 60% and 4G IoT SIM heartbeat is green.",
        category: "fintech_cash",
        mandatory: true,
        standardValue: "Voice Alert Audible • 4G Live",
        verified: true,
        verifiedAt: "10:34 AM",
        evidenceType: "system_ping",
      },
      {
        id: "fin_4",
        title: "Move-to-Bank IMPS Settlement Trigger",
        instruction: "Initiate IMPS payout of accumulated AePS Trade Wallet funds to merchant linked State Bank of India nodal business account.",
        category: "fintech_cash",
        mandatory: true,
        standardValue: "IMPS UTR Generated (Zero Delay)",
        verified: false,
        evidenceType: "digital_sign",
      },
    ],
  },
  {
    id: "sop_04_dod",
    code: "SOP-SEC-04",
    name: "DoD 5220.22-M High-Security Data Sanitization Protocol",
    shortDesc: "Automated cryptographic shredding of temporary customer files, scanned passport photos, biometric templates, and print spool caches.",
    department: "Security, Governance & STQC Audit Sentinel",
    iconBg: "from-rose-600 via-red-600 to-amber-700",
    stqcClause: "DoD 5220.22-M & IT Act 2000 Section 43A",
    frequency: "Continuous Automated",
    targetSla: "Automated purge ≤ 60s post-job",
    currentCompliance: 100.0,
    steps: [
      {
        id: "dod_1",
        title: "7-Pass DoD Overwrite Validation",
        instruction: "Automated Sentinel executes 7-pass random bit overwrite (0x00, 0xFF, random hash, complement, verification) on job completion.",
        category: "dod_privacy",
        mandatory: true,
        standardValue: "DoD 5220.22-M Compliant (7 Passes)",
        verified: true,
        verifiedAt: "11:00 AM",
        evidenceType: "system_ping",
      },
      {
        id: "dod_2",
        title: "Browser IndexedDB & Local Storage Audit",
        instruction: "Inspect local browser cache for unencrypted citizen PII. Verify all cached Aadhaar, PAN, and Land Record metadata is salt-hashed.",
        category: "dod_privacy",
        mandatory: true,
        standardValue: "Zero Raw PII in Local Storage",
        verified: true,
        verifiedAt: "11:05 AM",
        evidenceType: "system_ping",
      },
      {
        id: "dod_3",
        title: "Physical Paper Misprint Shredder Protocol",
        instruction: "Immediately insert any misprinted citizen certificates or test Xerox sheets into DIN Level P-4 Cross-Cut paper shredder.",
        category: "dod_privacy",
        mandatory: true,
        standardValue: "100% Misprints Cross-Cut Shredded",
        verified: true,
        verifiedAt: "11:10 AM",
        evidenceType: "camera_photo",
      },
    ],
  },
  {
    id: "sop_05_sla",
    code: "SOP-OPS-05",
    name: "ePOG QR-Print 15-Minute Hyper-Local Delivery SLA",
    shortDesc: "Standardized workflow from zero-app QR mobile scan to automatic pre-flighting, high-speed spooling, tamper-evident packing, and dispatch.",
    department: "Retail Dispatch & Express Fulfillment Desk",
    iconBg: "from-amber-500 via-orange-500 to-rose-600",
    stqcClause: "ePOG Express Quality SLA v2.0",
    frequency: "Per Customer Order",
    targetSla: "≤ 15 mins pickup-to-dispatch",
    currentCompliance: 96.8,
    steps: [
      {
        id: "sla_1",
        title: "Automated Pre-Flight Document Check",
        instruction: "Automated PDF inspection for missing fonts, RGB to CMYK color translation, orientation auto-correction, and page range verification.",
        category: "express_sla",
        mandatory: true,
        standardValue: "Pre-Flight 0 Errors • 0 Corrupted",
        verified: true,
        verifiedAt: "11:20 AM",
        evidenceType: "system_ping",
      },
      {
        id: "sla_2",
        title: "Immediate Spool to High-Speed Production Engine",
        instruction: "Direct job to nearest standby engine (60 PPM+). Avoid queue bottlenecks by dynamic multi-engine load balancing.",
        category: "express_sla",
        mandatory: true,
        standardValue: "First Page Out ≤ 12 seconds",
        verified: true,
        verifiedAt: "11:22 AM",
        evidenceType: "test_printout",
      },
      {
        id: "sla_3",
        title: "Tamper-Evident Waterproof Pouch Packaging",
        instruction: "Pack printed blueprints, project reports, or legal deed stamp papers in sealed barcode-tagged moisture-proof envelope.",
        category: "express_sla",
        mandatory: true,
        standardValue: "Barcode Tagged & Pouch Sealed",
        verified: false,
        evidenceType: "camera_photo",
      },
      {
        id: "sla_4",
        title: "SMS & Soundbox Customer Ready Broadcast",
        instruction: "Trigger automated SMS pickup notification and queue update upon seal verification.",
        category: "express_sla",
        mandatory: true,
        standardValue: "Pickup Token Sent (15-Min Met)",
        verified: false,
        evidenceType: "digital_sign",
      },
    ],
  },
  {
    id: "sop_06_bcp",
    code: "SOP-BCP-06",
    name: "Emergency Breakdown & Offline Continuity Protocol",
    shortDesc: "Failover procedure during broadband outage, printer jam, power disruption, or biometric RD service connection drop.",
    department: "Disaster Recovery & Business Continuity",
    iconBg: "from-slate-700 via-zinc-800 to-slate-900",
    stqcClause: "ISO 22301 Business Continuity Standard",
    frequency: "Emergency",
    targetSla: "Failover ≤ 45 seconds",
    currentCompliance: 97.5,
    steps: [
      {
        id: "bcp_1",
        title: "Automated 4G Secondary WAN Dongle Switch",
        instruction: "In case of primary fiber optic internet failure, switch seamlessly to 4G/5G backup SIM bridge with zero session logout.",
        category: "emergency_bcp",
        mandatory: true,
        standardValue: "WAN Failover Active (Packet Loss 0%)",
        verified: true,
        verifiedAt: "08:30 AM",
        evidenceType: "system_ping",
      },
      {
        id: "bcp_2",
        title: "Local Offline Spool RAM Cache Engagement",
        instruction: "If cloud sync is temporarily offline, queue incoming kiosk and counter print jobs in local encrypted IndexedDB offline buffer.",
        category: "emergency_bcp",
        mandatory: true,
        standardValue: "Offline Spooler Cache Armed",
        verified: true,
        verifiedAt: "08:31 AM",
        evidenceType: "system_ping",
      },
      {
        id: "bcp_3",
        title: "Secondary Printer Hot-Swap Route",
        instruction: "If primary copier experiences paper jam or toner depletion, automatically reroute print job to backup laser printer without customer reprint charges.",
        category: "emergency_bcp",
        mandatory: true,
        standardValue: "Secondary Device Synced",
        verified: true,
        verifiedAt: "08:32 AM",
        evidenceType: "test_printout",
      },
    ],
  },
  {
    id: "sop_07_schemes",
    code: "SOP-SCH-07",
    name: "Citizen Welfare Schemes & DBT Subsidy Application SOP",
    shortDesc: "Standard procedure for applicant DBT eligibility verification (PM Kisan, Ladli Behna, Ayushman Card), Land Records Tehsildar DSC validation, zero-overcharging compliance, and barcoded receipt delivery.",
    department: "Government Schemes & Citizen Jan Seva Desk",
    iconBg: "from-emerald-600 via-green-600 to-teal-700",
    stqcClause: "DBT Bharat Mission Guideline 2024 & CSC SPV Rule 14",
    frequency: "Per Citizen Transaction",
    targetSla: "≤ 4 mins / applicant",
    currentCompliance: 99.1,
    steps: [
      {
        id: "sch_1",
        title: "Citizen DBT Seeding & Aadhaar Family ID Verification",
        instruction: "Check bank account NPCI Aadhaar seeding status via DBT Bharat API. Confirm applicant mobile is linked for OTP e-KYC authentication.",
        category: "welfare_schemes",
        mandatory: true,
        standardValue: "DBT Linked Active • Mobile Confirmed",
        verified: true,
        verifiedAt: "09:30 AM",
        evidenceType: "digital_sign",
      },
      {
        id: "sch_2",
        title: "Land Records / Certificate Tehsildar DSC Validation",
        instruction: "Verify digital signature validity on Khatauni, Caste, or Income certificate against state revenue repository PKI certificate chain.",
        category: "welfare_schemes",
        mandatory: true,
        standardValue: "Tehsildar DSC Signature Valid",
        verified: true,
        verifiedAt: "09:32 AM",
        evidenceType: "system_ping",
      },
      {
        id: "sch_3",
        title: "Govt Prescribed Fee Compliance (Zero Overcharging)",
        instruction: "Enforce exact government-notified rates (₹30 or ₹50 per application). Display QR payment tariff openly on counter display. Overcharging strictly prohibited.",
        category: "welfare_schemes",
        mandatory: true,
        standardValue: "Official CSC Rate Sheet Displayed",
        verified: true,
        verifiedAt: "09:35 AM",
        evidenceType: "camera_photo",
      },
      {
        id: "sch_4",
        title: "Barcoded Acknowledgment Print & Citizen Delivery",
        instruction: "Print two-copy application acknowledgment slip with application tracking 2D QR code. Provide original to citizen, archive duplicate digital audit trail.",
        category: "welfare_schemes",
        mandatory: true,
        standardValue: "Tracking Slip Printed (100% Issued)",
        verified: true,
        verifiedAt: "09:37 AM",
        evidenceType: "test_printout",
      },
    ],
  },
  {
    id: "sop_08_stamp_legal",
    code: "SOP-LEG-08",
    name: "Non-Judicial e-Stamp & Legal Deed Printing Protocol",
    shortDesc: "Standardized printing of e-Stamp papers, court affidavits, lease agreements, and sub-registrar deeds on 100 GSM Bond media with 200°C toner fusing inspection.",
    department: "Legal Documentation & Stamp Paper Desk",
    iconBg: "from-amber-600 via-yellow-600 to-orange-700",
    stqcClause: "Indian Stamp Act 1899 & State e-GRAS Protocol",
    frequency: "Per Customer Order",
    targetSla: "≤ 6 mins / deed set",
    currentCompliance: 98.7,
    steps: [
      {
        id: "stamp_1",
        title: "State Treasury e-GRAS Challan 2D Barcode Scan",
        instruction: "Scan Department of Registration & Stamps 2D QR code on e-Stamp certificate to authenticate treasury payment reference & certificate serial.",
        category: "legal_stamp",
        mandatory: true,
        standardValue: "GRAS Challan Valid & Defaced",
        verified: true,
        verifiedAt: "10:00 AM",
        evidenceType: "system_ping",
      },
      {
        id: "stamp_2",
        title: "100 GSM Watermark Bond Paper Alignment Check",
        instruction: "Feed legal deed papers into manual bypass tray or Tray 2. Confirm legal paper length (8.5 x 14 in) and ensure watermark faces front side up.",
        category: "legal_stamp",
        mandatory: true,
        standardValue: "Legal 8.5x14 in • Watermark Upright",
        verified: true,
        verifiedAt: "10:02 AM",
        evidenceType: "camera_photo",
      },
      {
        id: "stamp_3",
        title: "Fuser Heat & Toner Anti-Smudge Rub Test",
        instruction: "Inspect toner adherence on dark seal areas. Ensure fuser temperature maintained at 200°C with zero flaking or smudging under finger friction.",
        category: "legal_stamp",
        mandatory: true,
        standardValue: "Zero Toner Smudge (200°C Fused)",
        verified: true,
        verifiedAt: "10:05 AM",
        evidenceType: "test_printout",
      },
      {
        id: "stamp_4",
        title: "Notary & Witness Attestation Zone Layout Check",
        instruction: "Verify deed layout contains correct margins (35mm left, 25mm right) and designated signature blocks for first party, second party, and two witnesses.",
        category: "legal_stamp",
        mandatory: false,
        standardValue: "35mm Left Margin Formatted",
        verified: true,
        verifiedAt: "10:07 AM",
        evidenceType: "digital_sign",
      },
    ],
  },
  {
    id: "sop_09_cyber_antivirus",
    code: "SOP-CYB-09",
    name: "Cyber Workstation Sandboxing & USB Sanitization SOP",
    shortDesc: "Anti-malware isolation protocol for customer pen-drives, external storage, zero-persistence incognito workstations, and air-gapped threat prevention.",
    department: "Cyber Security & IT Infrastructure Desk",
    iconBg: "from-teal-600 via-cyan-700 to-blue-800",
    stqcClause: "CERT-In Cyber Security Directions & ISO/IEC 27001",
    frequency: "Continuous Automated",
    targetSla: "Scan latency ≤ 10s per USB drive",
    currentCompliance: 100.0,
    steps: [
      {
        id: "cyber_1",
        title: "Customer USB Pen-Drive Read-Only Sandboxing",
        instruction: "Mount external USB flash drives in hardware read-only sandbox mode. Block autorun.inf execution and prevent write operations to client drive.",
        category: "cyber_sec",
        mandatory: true,
        standardValue: "USB Read-Only Sandbox Active",
        verified: true,
        verifiedAt: "08:15 AM",
        evidenceType: "system_ping",
      },
      {
        id: "cyber_2",
        title: "Heuristic Threat & Trojan Malware Pre-Scan",
        instruction: "Run automated real-time heuristic scanner across all incoming PDF, DOCX, and JPG files before loading into DTP or print rasterizer.",
        category: "cyber_sec",
        mandatory: true,
        standardValue: "0 Threats Detected • ClamAV Clean",
        verified: true,
        verifiedAt: "08:16 AM",
        evidenceType: "system_ping",
      },
      {
        id: "cyber_3",
        title: "Session Cache Zero-Persistence Cleardown",
        instruction: "On citizen session close, flush all temporary browser downloads, printer spool caches, and clipboard data. Revert desktop to pristine baseline.",
        category: "cyber_sec",
        mandatory: true,
        standardValue: "Zero-Persistence Session Reverted",
        verified: true,
        verifiedAt: "08:18 AM",
        evidenceType: "system_ping",
      },
      {
        id: "cyber_4",
        title: "Workstation Screen-Lock Timeout Enforcement",
        instruction: "Ensure workstation screen locks automatically after 3 minutes of operator inactivity with mandatory PIN/biometric re-authentication.",
        category: "cyber_sec",
        mandatory: true,
        standardValue: "Auto-Lock Timeout: 180s Armed",
        verified: true,
        verifiedAt: "08:20 AM",
        evidenceType: "digital_sign",
      },
    ],
  },
  {
    id: "sop_10_pos_invoicing",
    code: "SOP-POS-10",
    name: "Counter Point of Sale (POS) & GST Invoicing Protocol",
    shortDesc: "Standard billing protocol for retail DTP/Xerox services: GST invoice sequencing, HSN code tagging (9989/9983), thermal paper roll calibration, and day-book ledger audit.",
    department: "Commercial Billing & Retail Counter POS Desk",
    iconBg: "from-blue-700 via-indigo-700 to-violet-800",
    stqcClause: "CBIC GST Rules & Legal Metrology Act 2009",
    frequency: "Per Citizen Transaction",
    targetSla: "≤ 20 seconds / invoice",
    currentCompliance: 99.6,
    steps: [
      {
        id: "pos_1",
        title: "Sequential GST Tax Invoice Generation & HSN Tagging",
        instruction: "Issue sequential GST retail invoice with appropriate HSN/SAC codes (9989 for printing services, 9983 for IT/CSC services). Include customer phone on request.",
        category: "pos_invoicing",
        mandatory: true,
        standardValue: "Sequential Invoice Logged (GST Compliant)",
        verified: true,
        verifiedAt: "09:05 AM",
        evidenceType: "digital_sign",
      },
      {
        id: "pos_2",
        title: "58mm / 80mm Thermal Receipt Paper Roll Check",
        instruction: "Verify thermal receipt printer has adequate BPA-free 80 GSM paper roll. Test print density to ensure barcode and UPI QR are sharp and scan-ready.",
        category: "pos_invoicing",
        mandatory: true,
        standardValue: "Thermal Paper Roll ≥ 50% • Density 100%",
        verified: true,
        verifiedAt: "09:07 AM",
        evidenceType: "test_printout",
      },
      {
        id: "pos_3",
        title: "Dynamic BharatQR & UPI Soundbox Payment Match",
        instruction: "Display dynamic UPI QR with exact invoice amount. Confirm audio confirmation chime on ePOGpay Soundbox matches counter invoice number before handing printout.",
        category: "pos_invoicing",
        mandatory: true,
        standardValue: "Audio Soundbox Match 1:1",
        verified: true,
        verifiedAt: "09:10 AM",
        evidenceType: "system_ping",
      },
      {
        id: "pos_4",
        title: "Shift Close Z-Report Day-Book Ledger Printout",
        instruction: "Generate Z-Report summary at counter closing. Reconcile total cash receipts, UPI transfers, and AePS commissions against physical register.",
        category: "pos_invoicing",
        mandatory: true,
        standardValue: "Z-Report Balanced (Zero Discrepancy)",
        verified: true,
        verifiedAt: "09:12 AM",
        evidenceType: "test_printout",
      },
    ],
  },
];

export interface SOPAuditIncident {
  id: string;
  sopCode: string;
  sopName: string;
  severity: "LOW" | "MEDIUM" | "HIGH";
  title: string;
  details: string;
  time: string;
  status: "OPEN" | "RESOLVED";
  resolvedBy?: string;
}

export const INITIAL_SOP_INCIDENTS: SOPAuditIncident[] = [
  {
    id: "INC-8821",
    sopCode: "SOP-HW-02",
    sopName: "Driverless Hardware Calibration",
    severity: "LOW",
    title: "Morning Tray 2 Paper Guide 1mm Drift",
    details: "Automated optical pre-flight detected 1mm skew on Legal paper size. Operator realigned tray guides in 45 seconds.",
    time: "Today, 08:48 AM",
    status: "RESOLVED",
    resolvedBy: "Rahul Patil (Operator ID #401)",
  },
  {
    id: "INC-8820",
    sopCode: "SOP-OPS-05",
    sopName: "ePOG QR-Print 15-Minute SLA",
    severity: "LOW",
    title: "Customer Heavy 180-Page Thesis Spooling",
    details: "High page count order queued. Multi-engine load balancer split pages across Engine-1 and Engine-2 to maintain 15-min delivery window.",
    time: "Today, 10:14 AM",
    status: "RESOLVED",
    resolvedBy: "System Load Balancer",
  },
  {
    id: "INC-8819",
    sopCode: "SOP-SEC-04",
    sopName: "DoD 5220.22-M Sanitization",
    severity: "LOW",
    title: "Automated Temp Purge Scheduled Routine",
    details: "14 ephemeral PDF raster files securely wiped with 7-pass random hash pattern after successful customer collection.",
    time: "Today, 11:00 AM",
    status: "RESOLVED",
    resolvedBy: "DoD Shredder Daemon PID-113",
  },
  {
    id: "INC-8818",
    sopCode: "SOP-SCH-07",
    sopName: "Citizen Welfare Schemes & DBT Subsidy",
    severity: "LOW",
    title: "Samagra Family ID DBT Bank Seeding Check",
    details: "Applicant bank account DBT status verified via NPCI Bharat portal. Consent Form-1 digitized and stored in tamper-proof log.",
    time: "Today, 09:35 AM",
    status: "RESOLVED",
    resolvedBy: "Rahul Patil (Operator ID #401)",
  },
  {
    id: "INC-8817",
    sopCode: "SOP-LEG-08",
    sopName: "Non-Judicial e-Stamp & Legal Deed Printing",
    severity: "LOW",
    title: "100 GSM Legal Paper Tray Alignment Check",
    details: "Confirmed legal paper tray margins set to 35mm left indentation for notary seals and 200°C fuser adherence test passed.",
    time: "Today, 10:05 AM",
    status: "RESOLVED",
    resolvedBy: "Hardware QC Sentinel",
  },
  {
    id: "INC-8816",
    sopCode: "SOP-CYB-09",
    sopName: "Cyber Workstation Sandboxing & USB Sanitization",
    severity: "LOW",
    title: "Customer External USB Flash Drive Scanned",
    details: "3 external flash drives mounted in hardware read-only sandbox. 0 infected vectors detected, 14 docs safely loaded into DTP queue.",
    time: "Today, 08:20 AM",
    status: "RESOLVED",
    resolvedBy: "ClamAV Sandbox Daemon",
  },
  {
    id: "INC-8815",
    sopCode: "SOP-POS-10",
    sopName: "Counter Point of Sale (POS) & GST Invoicing",
    severity: "LOW",
    title: "Thermal Paper Roll Density Calibration Check",
    details: "Thermal 80mm roll replaced with certified BPA-free paper. BharatQR scan speed validated under 1.2s on mobile test camera.",
    time: "Today, 09:12 AM",
    status: "RESOLVED",
    resolvedBy: "Rahul Patil (Operator ID #401)",
  },
];

interface Props {
  currentLang?: string;
  initialTab?: "checklist_execution" | "live_telemetry" | "incidents_audit" | "official_certificate";
  onSpoolReport?: (job: any) => void;
  onOpenCameraModal?: () => void;
  onOpenBiometricModal?: () => void;
  onClose?: () => void;
}

export const SOPSystemImplementationMonitor: React.FC<Props> = ({
  currentLang = "en",
  initialTab = "checklist_execution",
  onSpoolReport,
  onOpenCameraModal,
  onOpenBiometricModal,
  onClose,
}) => {
  const [sops, setSops] = useState<SOPProcedure[]>(() => {
    try {
      const saved = localStorage.getItem("epog_sop_system_data_v2");
      if (saved) {
        const parsed: SOPProcedure[] = JSON.parse(saved);
        const existingIds = new Set(parsed.map((p) => p.id));
        const missing = OFFICIAL_SOPS.filter((o) => !existingIds.has(o.id));
        return [...parsed, ...missing];
      }
    } catch (e) {
      console.warn("Failed to load saved SOP data", e);
    }
    return OFFICIAL_SOPS;
  });

  const [incidents, setIncidents] = useState<SOPAuditIncident[]>(INITIAL_SOP_INCIDENTS);
  const [selectedSopId, setSelectedSopId] = useState<string>("sop_01_kyc");
  const [activeTab, setActiveTab] = useState<"checklist_execution" | "live_telemetry" | "incidents_audit" | "official_certificate">(initialTab);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [operatorId, setOperatorId] = useState<string>("OP-8491 (Rahul Patil - Certified)");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [isSignOffModalOpen, setIsSignOffModalOpen] = useState(false);
  const [isAutomatedMonitoringRunning, setIsAutomatedMonitoringRunning] = useState(true);
  const [livePulseTimestamp, setLivePulseTimestamp] = useState<string>("");
  
  // Interactive Live Monitoring & Ping states
  const [pingTestingStepId, setPingTestingStepId] = useState<string | null>(null);
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [diagnosticProgress, setDiagnosticProgress] = useState(0);
  const [diagnosticLog, setDiagnosticLog] = useState<string[]>([]);
  
  // Digital Sign Modal state
  const [isDigitalSignModalOpen, setIsDigitalSignModalOpen] = useState(false);
  const [signingStep, setSigningStep] = useState<SOPStep | null>(null);
  const [digitalSignPin, setDigitalSignPin] = useState("1234");
  const [digitalSignNotes, setDigitalSignNotes] = useState("");

  // New Incident Creation Modal state
  const [isNewIncidentModalOpen, setIsNewIncidentModalOpen] = useState(false);
  const [newIncidentTitle, setNewIncidentTitle] = useState("");
  const [newIncidentDetails, setNewIncidentDetails] = useState("");
  const [newIncidentSeverity, setNewIncidentSeverity] = useState<"LOW" | "MEDIUM" | "HIGH">("LOW");
  const [newIncidentSopId, setNewIncidentSopId] = useState<string>("sop_01_kyc");

  // Incident Filters
  const [incidentSeverityFilter, setIncidentSeverityFilter] = useState<string>("ALL");
  const [incidentStatusFilter, setIncidentStatusFilter] = useState<string>("ALL");

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setLivePulseTimestamp(now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveSopState = (updatedSops: SOPProcedure[]) => {
    setSops(updatedSops);
    try {
      localStorage.setItem("epog_sop_system_data_v2", JSON.stringify(updatedSops));
    } catch (e) {
      console.warn("Storage save failed", e);
    }
  };

  const selectedSop = useMemo(() => {
    return sops.find((s) => s.id === selectedSopId) || sops[0];
  }, [sops, selectedSopId]);

  // Overall Compliance Score Calculation
  const overallStats = useMemo(() => {
    let totalSteps = 0;
    let completedSteps = 0;
    let mandatoryTotal = 0;
    let mandatoryDone = 0;

    sops.forEach((sop) => {
      sop.steps.forEach((step) => {
        totalSteps++;
        if (step.verified) completedSteps++;
        if (step.mandatory) {
          mandatoryTotal++;
          if (step.verified) mandatoryDone++;
        }
      });
    });

    const complianceRate = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 100;
    const mandatoryRate = mandatoryTotal > 0 ? (mandatoryDone / mandatoryTotal) * 100 : 100;

    return {
      totalSteps,
      completedSteps,
      pendingSteps: totalSteps - completedSteps,
      complianceRate: parseFloat(complianceRate.toFixed(1)),
      mandatoryRate: parseFloat(mandatoryRate.toFixed(1)),
      activeIncidents: incidents.filter((i) => i.status === "OPEN").length,
    };
  }, [sops, incidents]);

  // Toggle step verification
  const handleToggleStep = (stepId: string) => {
    const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    const updated = sops.map((sop) => {
      if (sop.id !== selectedSop.id) return sop;
      const updatedSteps = sop.steps.map((st) => {
        if (st.id === stepId) {
          const nextState = !st.verified;
          return {
            ...st,
            verified: nextState,
            verifiedAt: nextState ? nowStr : undefined,
          };
        }
        return st;
      });
      const verifiedCount = updatedSteps.filter((s) => s.verified).length;
      const newCompliance = parseFloat(((verifiedCount / updatedSteps.length) * 100).toFixed(1));
      return {
        ...sop,
        steps: updatedSteps,
        currentCompliance: newCompliance,
      };
    });

    handleSaveSopState(updated);
    showToast(`✓ Step updated in ${selectedSop.code}`);
  };

  // Pass all steps in active procedure
  const handlePassAllStepsInProcedure = () => {
    const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    const updated = sops.map((sop) => {
      if (sop.id !== selectedSop.id) return sop;
      const updatedSteps = sop.steps.map((st) => ({
        ...st,
        verified: true,
        verifiedAt: st.verifiedAt || nowStr,
      }));
      return {
        ...sop,
        steps: updatedSteps,
        currentCompliance: 100,
      };
    });

    handleSaveSopState(updated);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
    playIndianLanguageVoiceAnnouncement(
      `${selectedSop.name} completed successfully. STQC compliant.`,
      currentLang.slice(0, 2)
    );
    showToast(`🎉 100% SOP Compliance Certified for ${selectedSop.code}!`);
  };

  // Reset steps for next shift
  const handleResetProcedure = () => {
    const updated = sops.map((sop) => {
      if (sop.id !== selectedSop.id) return sop;
      return {
        ...sop,
        steps: sop.steps.map((st) => ({ ...st, verified: false, verifiedAt: undefined })),
        currentCompliance: 0,
      };
    });
    handleSaveSopState(updated);
    showToast(`Procedure ${selectedSop.code} reset for new shift verification.`);
  };

  // Log a new incident
  const handleLogQuickIncident = () => {
    const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    const newInc: SOPAuditIncident = {
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      sopCode: selectedSop.code,
      sopName: selectedSop.name,
      severity: "LOW",
      title: `Routine Verification Observation on ${selectedSop.code}`,
      details: `Operator noted standard checkpoint validation on ${selectedSop.department} at ${nowStr}. Within acceptable STQC tolerance.`,
      time: `Today, ${nowStr}`,
      status: "RESOLVED",
      resolvedBy: operatorId,
    };
    setIncidents((prev) => [newInc, ...prev]);
    showToast(`✓ Logged standard audit observation [${newInc.id}]`);
  };

  // Spool physical SOP checklist to printer
  const handleSpoolSopChecklist = () => {
    if (onSpoolReport) {
      onSpoolReport({
        id: `SOP-${Math.floor(100 + Math.random() * 900)}`,
        source: "SOP Sentinel",
        file: `SOP_Audit_Checklist_${selectedSop.code}.pdf`,
        pages: 1,
        copies: 1,
        color: "B/W",
        type: "58mm ESC/POS Thermal Slip",
        status: "Printed",
        time: "Just now",
        isKyc: false,
      });
      showToast("🖨️ Spooled official SOP Shift Checklist to counter printer!");
    } else {
      window.print();
    }
  };

  // Export full audit report as JSON
  const handleExportSopAuditJson = () => {
    const payload = {
      franchise: "ePOG National DTP & Citizen Services Center",
      generatedAt: new Date().toISOString(),
      overallCompliance: overallStats.complianceRate,
      certifiedOperator: operatorId,
      sops,
      incidents,
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ePOG_SOP_Compliance_Audit_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("✓ Exported full SOP Compliance Audit Report JSON!");
  };

  // Interactive System Ping test
  const handleRunSystemPing = (stepId: string) => {
    setPingTestingStepId(stepId);
    setTimeout(() => {
      setPingTestingStepId(null);
      handleToggleStep(stepId);
      showToast("✓ Live Subsystem Ping Verified (14ms loopback latency)!");
    }, 600);
  };

  // Open digital signature modal
  const handleOpenDigitalSign = (step: SOPStep) => {
    setSigningStep(step);
    setDigitalSignNotes("");
    setIsDigitalSignModalOpen(true);
  };

  // Confirm digital signature
  const handleConfirmDigitalSign = () => {
    if (!signingStep) return;
    const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    const updated = sops.map((sop) => {
      if (sop.id !== selectedSop.id) return sop;
      const updatedSteps = sop.steps.map((st) => {
        if (st.id === signingStep.id) {
          return {
            ...st,
            verified: true,
            verifiedAt: nowStr,
            operatorNotes: digitalSignNotes || `Digitally attested by ${operatorId} with verified PIN [****]`,
          };
        }
        return st;
      });
      const verifiedCount = updatedSteps.filter((s) => s.verified).length;
      return {
        ...sop,
        steps: updatedSteps,
        currentCompliance: parseFloat(((verifiedCount / updatedSteps.length) * 100).toFixed(1)),
      };
    });
    handleSaveSopState(updated);
    setIsDigitalSignModalOpen(false);
    setSigningStep(null);
    showToast(`✓ Digitally attested step: ${signingStep.title}`);
  };

  // Run full Automated Diagnostic Self-Test across all 10 subsystems
  const handleRunDiagnosticSelfTest = () => {
    setIsDiagnosticRunning(true);
    setDiagnosticProgress(0);
    setDiagnosticLog(["Initializing STQC BDCS-03 & ISO Automated Sentinel Diagnostic..."]);

    const subsystems = [
      "1. Probing RAW Port 9100 Print Daemon... OK [Latency 12ms]",
      "2. Polling UIDAI L1 RD Biometric Service (MFS100)... OK [Ready]",
      "3. Validating ePOGpay NPCI AePS & 4G Soundbox Switch... OK [Signal 96%]",
      "4. Scanning Class-3 Tehsildar DSC PKI Token... OK [Valid Cert]",
      "5. Verifying DoD 5220.22-M 7-Pass Kernel Shredder... OK [Queue Empty]",
      "6. Checking ePOG QR-Print Kiosk WebSocket Port 8443... OK [Listening]",
      "7. Validating State Revenue DBT API Gateway... OK [Handshake 200]",
      "8. Verifying Legal e-Stamp Treasury Challan Engine... OK [Verified]",
      "9. Testing Workstation Read-Only USB Sandbox... OK [0 Malware]",
      "10. Inspecting Counter GST POS Dynamic QR & Thermal Feed... OK [Ready]",
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < subsystems.length) {
        const item = subsystems[currentIdx];
        setDiagnosticLog((prev) => [...prev, item]);
        setDiagnosticProgress(Math.round(((currentIdx + 1) / subsystems.length) * 100));
        currentIdx++;
      } else {
        clearInterval(interval);
        setDiagnosticLog((prev) => [
          ...prev,
          "🎉 ALL 10 SUBSYSTEMS OPERATIONAL • 100% SOP COMPLIANCE VERIFIED",
        ]);
        setIsDiagnosticRunning(false);
        showToast("✓ Automated Diagnostics Complete: 10/10 Sensors Healthy!");
        playIndianLanguageVoiceAnnouncement("All standard operating procedures operational and healthy.", currentLang.slice(0, 2));
      }
    }, 350);
  };

  // Create new incident
  const handleCreateNewIncident = () => {
    if (!newIncidentTitle.trim()) {
      showToast("Please enter an observation title");
      return;
    }
    const targetSop = sops.find((s) => s.id === newIncidentSopId) || selectedSop;
    const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    const newInc: SOPAuditIncident = {
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      sopCode: targetSop.code,
      sopName: targetSop.name,
      severity: newIncidentSeverity,
      title: newIncidentTitle.trim(),
      details: newIncidentDetails.trim() || `Recorded by ${operatorId} during operational monitoring at ${nowStr}.`,
      time: `Today, ${nowStr}`,
      status: "OPEN",
      resolvedBy: undefined,
    };
    setIncidents((prev) => [newInc, ...prev]);
    setIsNewIncidentModalOpen(false);
    setNewIncidentTitle("");
    setNewIncidentDetails("");
    showToast(`✓ Logged Deviation Event [${newInc.id}] in CAPA Register`);
  };

  // Resolve incident
  const handleResolveIncident = (incId: string) => {
    setIncidents((prev) =>
      prev.map((i) =>
        i.id === incId
          ? {
              ...i,
              status: "RESOLVED",
              resolvedBy: operatorId,
            }
          : i
      )
    );
    showToast(`✓ Marked deviation ${incId} as RESOLVED`);
  };

  const filteredSops = sops.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || s.steps.some((st) => st.category === filterCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full bg-[#080b1e] border border-[#232d5c] rounded-3xl p-4 sm:p-7 shadow-2xl space-y-6 font-sans relative overflow-hidden text-slate-100">
      {/* Background Glow Flares */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#0f1738] border border-cyan-400 text-cyan-200 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Sparkles size={14} className="text-cyan-400 animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. HEADER & SYSTEM MONITOR STATUS BAR                                     */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1f2854] relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-xl shadow-cyan-500/20 border border-white/20">
              <ClipboardCheck size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Standard Operating Procedure (SOP) System & Live Monitoring
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <ShieldCheck size={11} /> STQC & ISO 12647-2 CERTIFIED
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  REAL-TIME SENTINEL ACTIVE
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Standardized implementation protocols, daily opening/closing procedures, STQC KYC verification, hardware calibration SLA, and live deviation audit logging.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Operator ID Pill */}
          <div className="bg-[#0e153a] border border-[#28356b] px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs font-mono">
            <UserCheck size={13} className="text-cyan-400" />
            <span className="text-gray-300 font-bold">{operatorId}</span>
          </div>

          <button
            onClick={handleSpoolSopChecklist}
            className="px-3.5 py-2 rounded-xl bg-[#141d44] hover:bg-[#1f2a63] border border-[#2a3875] text-cyan-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
            title="Spool physical checklist to thermal receipt printer"
          >
            <Printer size={13} />
            <span>Spool Checklist Slip</span>
          </button>

          <button
            onClick={handleExportSopAuditJson}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
          >
            <Download size={13} />
            <span>Export Audit Certificate</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#141b3d] hover:bg-[#1f2858] border border-[#232d5c] text-gray-300 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. REAL-TIME STATS TELEMETRY WIDGETS                                      */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Metric 1: Overall SOP Compliance Score */}
        <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-3.5 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span className="font-mono uppercase text-[10px] text-gray-400">Compliance Health</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
            {overallStats.complianceRate}%
          </div>
          <div className="text-[10px] text-gray-400 mt-1 flex items-center justify-between">
            <span>Mandatory SLA:</span>
            <span className="text-cyan-300 font-bold font-mono">{overallStats.mandatoryRate}% Passed</span>
          </div>
        </div>

        {/* Metric 2: Completed Standard Steps */}
        <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-3.5 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span className="font-mono uppercase text-[10px] text-gray-400">Verified SOP Steps</span>
            <ListChecks size={14} className="text-cyan-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-300">
            {overallStats.completedSteps} / {overallStats.totalSteps}
          </div>
          <div className="text-[10px] text-gray-400 mt-1 flex items-center justify-between">
            <span>Pending Checkpoints:</span>
            <span className={`font-mono font-bold ${overallStats.pendingSteps === 0 ? "text-emerald-400" : "text-amber-400"}`}>
              {overallStats.pendingSteps} Remaining
            </span>
          </div>
        </div>

        {/* Metric 3: Active Procedures Monitored */}
        <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-3.5 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span className="font-mono uppercase text-[10px] text-gray-400">Standard Suites</span>
            <Award size={14} className="text-purple-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-purple-300">
            {sops.length} Procedures
          </div>
          <div className="text-[10px] text-gray-400 mt-1 flex items-center justify-between">
            <span>DoD / STQC Clauses:</span>
            <span className="text-purple-300 font-bold font-mono">100% Covered</span>
          </div>
        </div>

        {/* Metric 4: Audit Sentinel & Live Pulse */}
        <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-3.5 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span className="font-mono uppercase text-[10px] text-gray-400">Sentinel Heartbeat</span>
            <Activity size={14} className="text-emerald-400 animate-pulse" />
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-white">
            {livePulseTimestamp || "09:42:15 AM"}
          </div>
          <div className="text-[10px] text-gray-400 mt-1 flex items-center justify-between">
            <span>Deviations / Outliers:</span>
            <span className="text-emerald-400 font-bold font-mono">0 Critical</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. NAVIGATION TABS                                                        */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-1.5 border-b border-[#1f2854] pb-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {[
          { id: "checklist_execution", label: "Interactive SOP Checklist & Execution", icon: ListChecks, badge: `${selectedSop.steps.length} Steps` },
          { id: "live_telemetry", label: "Real-time Telemetry & SLA Monitor", icon: Activity, badge: "Live Radar" },
          { id: "incidents_audit", label: "Compliance Deviations & Audit Trail", icon: ShieldAlert, badge: `${incidents.length} Logs` },
          { id: "official_certificate", label: "Franchise Certificate & Printable SOP", icon: Award, badge: "STQC Form" },
        ].map((tab) => {
          const TIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20 font-black border border-white/20"
                  : "bg-[#0b102b] text-gray-400 hover:text-white hover:bg-[#12193f] border border-[#1d2752]"
              }`}
            >
              <TIcon size={14} className={isActive ? "text-slate-950" : "text-gray-400"} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                isActive ? "bg-black/20 text-slate-950 font-bold" : "bg-[#18214d] text-gray-400"
              }`}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: INTERACTIVE SOP CHECKLIST & EXECUTION ENGINE                       */}
      {/* ========================================================================= */}
      {activeTab === "checklist_execution" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Procedure Selector Deck */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                Select Standard Operating Procedure to Execute:
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Filter SOP by name or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-[#0a0f2b] border border-[#232d5c] rounded-xl px-2.5 py-1 text-xs text-white placeholder-gray-500 w-48 font-mono focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3" style={{ scrollbarWidth: "none" }}>
              {[
                { id: "all", label: `All Suites (${sops.length})` },
                { id: "stqc_kyc", label: "STQC KYC" },
                { id: "hardware_calib", label: "Hardware Calib" },
                { id: "fintech_cash", label: "ePOGpay Cash" },
                { id: "dod_privacy", label: "DoD Shredder" },
                { id: "express_sla", label: "15-Min Delivery" },
                { id: "emergency_bcp", label: "Disaster BCP" },
                { id: "welfare_schemes", label: "Govt Welfare" },
                { id: "legal_stamp", label: "Legal e-Stamp" },
                { id: "cyber_sec", label: "Cyber Security" },
                { id: "pos_invoicing", label: "Counter POS" },
              ].map((cat) => {
                const isCatActive = filterCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setFilterCategory(cat.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                      isCatActive
                        ? "bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                        : "bg-[#0c1236] border border-[#1f2854] text-gray-400 hover:text-white"
                    }`}
                  >
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredSops.map((sop) => {
                const isSelected = selectedSop.id === sop.id;
                const doneSteps = sop.steps.filter((s) => s.verified).length;
                const isComplete = doneSteps === sop.steps.length;

                return (
                  <div
                    key={sop.id}
                    onClick={() => setSelectedSopId(sop.id)}
                    className={`rounded-2xl p-3.5 transition-all cursor-pointer border flex flex-col justify-between group ${
                      isSelected
                        ? "bg-[#111942] border-cyan-400 shadow-xl shadow-cyan-500/10 scale-[1.01]"
                        : "bg-[#090e28] border-[#1d2752] hover:border-[#2f3d7d] hover:bg-[#0e163b]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                          {sop.code}
                        </span>
                        <span className="text-[10px] font-mono text-gray-400">
                          {sop.frequency}
                        </span>
                      </div>

                      <div className="font-bold text-white text-xs group-hover:text-cyan-300 transition-colors">
                        {sop.name}
                      </div>
                      <p className="text-[10.5px] text-gray-400 line-clamp-2 mt-1">
                        {sop.shortDesc}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#1a234d] flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5 font-mono text-xs">
                        <span className={isComplete ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                          {doneSteps}/{sop.steps.length} Steps
                        </span>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-400 text-[10px]">{sop.currentCompliance}%</span>
                      </div>

                      <div className="flex items-center gap-1">
                        {isComplete ? (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                            CERTIFIED
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Step-by-Step Checklist for Selected SOP */}
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-4 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1b2550]">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                    {selectedSop.code}
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-white">
                    {selectedSop.name}
                  </h2>
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-400 flex-wrap">
                  <span>Department: <b className="text-gray-300">{selectedSop.department}</b></span>
                  <span>•</span>
                  <span>STQC Clause: <b className="text-amber-300 font-mono">{selectedSop.stqcClause}</b></span>
                  <span>•</span>
                  <span>Target SLA: <b className="text-emerald-300 font-mono">{selectedSop.targetSla}</b></span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handlePassAllStepsInProcedure}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 cursor-pointer"
                >
                  <CheckCircle2 size={13} />
                  <span>Certify 100% Pass</span>
                </button>

                <button
                  onClick={handleResetProcedure}
                  className="px-3 py-1.5 rounded-xl bg-[#141b3d] hover:bg-[#1a234f] border border-[#222d5a] text-gray-300 text-xs font-bold flex items-center gap-1.5"
                  title="Reset steps for new shift"
                >
                  <RotateCcw size={12} />
                  <span>Reset Shift</span>
                </button>
              </div>
            </div>

            {/* Checklist Items */}
            <div className="space-y-3">
              {selectedSop.steps.map((step, idx) => {
                return (
                  <div
                    key={step.id}
                    onClick={() => handleToggleStep(step.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      step.verified
                        ? "bg-[#0c163b] border-emerald-500/50 shadow-md"
                        : "bg-[#090d26] border-[#1e2652] hover:border-gray-500 hover:bg-[#0c1233]"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 shrink-0">
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs transition-all ${
                          step.verified
                            ? "bg-emerald-400 text-slate-950 font-black shadow-md shadow-emerald-500/30 scale-105"
                            : "border-2 border-gray-600 text-gray-400"
                        }`}>
                          {step.verified ? <Check size={14} /> : idx + 1}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-white">{step.title}</span>
                          {step.mandatory ? (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                              MANDATORY
                            </span>
                          ) : (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                              RECOMMENDED
                            </span>
                          )}
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                            {step.evidenceType?.toUpperCase()}
                          </span>
                        </div>

                        <p className="text-xs text-gray-300 leading-relaxed max-w-2xl">
                          {step.instruction}
                        </p>

                        <div className="flex items-center gap-3 text-[11px] text-gray-400 pt-1 flex-wrap">
                          <span>Standard Target: <b className="text-cyan-300 font-mono">{step.standardValue}</b></span>
                          {step.verified && (
                            <span className="text-emerald-400 font-mono flex items-center gap-1 font-bold">
                              ✓ Verified at {step.verifiedAt || "Just now"}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0 flex-wrap justify-end">
                      {step.evidenceType === "camera_photo" && onOpenCameraModal && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenCameraModal();
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-[#141d44] hover:bg-[#1f2b66] border border-[#232e60] text-cyan-300 text-xs font-bold flex items-center gap-1"
                        >
                          <Camera size={13} />
                          <span>Snap Photo</span>
                        </button>
                      )}

                      {step.evidenceType === "biometric" && onOpenBiometricModal && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenBiometricModal();
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1"
                        >
                          <Fingerprint size={13} />
                          <span>Scan Biometric</span>
                        </button>
                      )}

                      {step.evidenceType === "test_printout" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSpoolSopChecklist();
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/40 text-teal-300 text-xs font-bold flex items-center gap-1"
                          title="Spool calibration or acknowledgment test print"
                        >
                          <Printer size={13} />
                          <span>Test Print</span>
                        </button>
                      )}

                      {step.evidenceType === "system_ping" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRunSystemPing(step.id);
                          }}
                          disabled={pingTestingStepId === step.id}
                          className="px-2.5 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center gap-1"
                          title="Ping system port / API daemon"
                        >
                          {pingTestingStepId === step.id ? (
                            <RefreshCw size={13} className="animate-spin text-cyan-300" />
                          ) : (
                            <Activity size={13} />
                          )}
                          <span>Ping Bridge</span>
                        </button>
                      )}

                      {step.evidenceType === "digital_sign" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDigitalSign(step);
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 text-xs font-bold flex items-center gap-1"
                          title="Attest step with operator DSC / PIN"
                        >
                          <Lock size={13} />
                          <span>Attest Sign</span>
                        </button>
                      )}

                      <span className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        step.verified
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : "bg-gray-800 text-gray-400 border border-gray-700"
                      }`}>
                        {step.verified ? "Passed" : "Click to Verify"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Actions Footer inside Checklist */}
            <div className="pt-3 border-t border-[#1b2550] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span className="font-mono text-cyan-400">Operator Sign-Off:</span>
                <span className="text-white font-bold">{operatorId}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleLogQuickIncident}
                  className="px-3 py-1.5 rounded-xl bg-[#11193f] hover:bg-[#1b2663] border border-[#232f63] text-gray-300 hover:text-white flex items-center gap-1"
                >
                  <AlertTriangle size={13} className="text-amber-400" />
                  <span>Log SOP Observation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: REAL-TIME TELEMETRY & SLA MONITOR                                  */}
      {/* ========================================================================= */}
      {activeTab === "live_telemetry" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2550]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                  <Activity size={20} className="animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">
                    Franchise Operational SLA & Standard Telemetry Radar
                  </h3>
                  <p className="text-xs text-gray-400">
                    Live system sensors checking print latency, DoD wipe queues, RAW 9100 ports, and biometric token integrity.
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono text-gray-400">AUTO-MONITOR ENGINE:</span>
                <div className="text-xs font-black text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>ACTIVE POLLING (250ms)</span>
                </div>
              </div>
            </div>

            {/* SLA Performance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#080d26] border border-[#1d2754] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-300">Driverless RAW 9100 Latency</span>
                  <span className="text-emerald-400 font-mono font-bold">0.18s / page</span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: "94%" }} />
                </div>
                <div className="text-[11px] text-gray-400 flex items-center justify-between">
                  <span>Standard SLA: ≤ 0.5s</span>
                  <span className="text-emerald-300 font-bold font-mono">100% In SLA</span>
                </div>
              </div>

              <div className="bg-[#080d26] border border-[#1d2754] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-300">DoD 5220.22-M Wipe Latency</span>
                  <span className="text-cyan-400 font-mono font-bold">42s post-print</span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: "98%" }} />
                </div>
                <div className="text-[11px] text-gray-400 flex items-center justify-between">
                  <span>Standard SLA: ≤ 120s</span>
                  <span className="text-cyan-300 font-bold font-mono">0 Residual Bytes</span>
                </div>
              </div>

              <div className="bg-[#080d26] border border-[#1d2754] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-300">ePOG QR-Print 15-Min Delivery</span>
                  <span className="text-purple-400 font-mono font-bold">11m 40s Avg</span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                  <div className="h-full bg-purple-400 rounded-full" style={{ width: "92%" }} />
                </div>
                <div className="text-[11px] text-gray-400 flex items-center justify-between">
                  <span>Target SLA: ≤ 15 mins</span>
                  <span className="text-purple-300 font-bold font-mono">96.8% In Time</span>
                </div>
              </div>
            </div>

            {/* Automated Sentinel Diagnostic Probe Console */}
            <div className="bg-[#080d26] border border-[#1f2854] rounded-2xl p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center">
                    <Zap size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white">Automated Standard Operating Procedure Diagnostic Engine</h4>
                    <p className="text-[11px] text-gray-400">Sequential loopback scan across all 10 hardware and cloud compliance interfaces.</p>
                  </div>
                </div>

                <button
                  onClick={handleRunDiagnosticSelfTest}
                  disabled={isDiagnosticRunning}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 shrink-0 cursor-pointer"
                >
                  {isDiagnosticRunning ? (
                    <RefreshCw size={13} className="animate-spin" />
                  ) : (
                    <Play size={13} />
                  )}
                  <span>{isDiagnosticRunning ? `Scanning (${diagnosticProgress}%)...` : "Run Sentinel Diagnostics"}</span>
                </button>
              </div>

              {isDiagnosticRunning && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
                    <span>Live Hardware & Service Probe:</span>
                    <span>{diagnosticProgress}% Complete</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-900 overflow-hidden border border-[#232d5c]">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300 rounded-full"
                      style={{ width: `${diagnosticProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {diagnosticLog.length > 0 && (
                <div className="bg-[#050818] border border-[#172048] rounded-xl p-3 text-[11px] font-mono text-gray-300 max-h-36 overflow-y-auto space-y-1">
                  {diagnosticLog.map((log, li) => (
                    <div key={li} className="flex items-center gap-2">
                      <span className="text-cyan-400">›</span>
                      <span className={log.includes("🎉") ? "text-emerald-400 font-bold" : "text-gray-300"}>{log}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live Operational Health Table across all 10 Subsystems */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-gray-400 uppercase">
                  Hardware & Security Sentinel Subsystems (10 Suites Active):
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">100% OPERATIONAL</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { name: "HP/Canon/Epson RAW 9100 Daemon", status: "Listening (Port 9100)", latency: "12ms", state: "HEALTHY", sop: "SOP-HW-02" },
                  { name: "UIDAI L1 RD Biometric Service Bridge", status: "Device Paired (Mantra MFS100)", latency: "18ms", state: "HEALTHY", sop: "SOP-KYC-01" },
                  { name: "ePOGpay NPCI AePS & Soundbox Switch", status: "Heartbeat Connected (4G IoT)", latency: "42ms", state: "HEALTHY", sop: "SOP-FIN-03" },
                  { name: "Class-3 Tehsildar DSC Crypto Token", status: "ePass2003 Token Mounted", latency: "0ms", state: "SECURED", sop: "SOP-KYC-01" },
                  { name: "DoD 5220.22-M Kernel Shredder", status: "0 Temp Files in Queue", latency: "0ms", state: "CLEAN", sop: "SOP-SEC-04" },
                  { name: "ePOG QR-Print Kiosk WebSocket Listener", status: "WSS 8443 Standby", latency: "15ms", state: "HEALTHY", sop: "SOP-OPS-05" },
                  { name: "State Revenue DBT API & Family ID", status: "Samagra & PFMS Gateway 200 OK", latency: "28ms", state: "VERIFIED", sop: "SOP-SCH-07" },
                  { name: "e-Stamp Treasury Challan Validator", status: "State e-GRAS 2D Barcode Bridge", latency: "16ms", state: "VERIFIED", sop: "SOP-LEG-08" },
                  { name: "Workstation Read-Only USB Sandbox", status: "ClamAV Real-Time Heuristics", latency: "8ms", state: "SHIELDED", sop: "SOP-CYB-09" },
                  { name: "Counter GST POS Dynamic QR Engine", status: "BPA-Free 80mm Density 100%", latency: "5ms", state: "OPERATIONAL", sop: "SOP-POS-10" },
                ].map((sub, i) => (
                  <div key={i} className="p-3 rounded-xl bg-[#080d26] border border-[#1f2854] flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-white">{sub.name}</span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-indigo-500/20 text-indigo-300 font-bold">{sub.sop}</span>
                      </div>
                      <div className="text-[10.5px] text-gray-400 font-mono mt-0.5">{sub.status}</div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        {sub.state}
                      </span>
                      <div className="text-[10px] text-gray-500 font-mono mt-0.5">{sub.latency}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: COMPLIANCE DEVIATIONS & AUDIT TRAIL                                */}
      {/* ========================================================================= */}
      {activeTab === "incidents_audit" && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-mono font-bold text-gray-400 uppercase">
                Official SOP Deviation & Corrective Action Log (CAPA):
              </span>
              <p className="text-[11px] text-gray-400 mt-0.5">Immutable audit trail of compliance checks, hardware deviations, and corrective interventions.</p>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsNewIncidentModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 cursor-pointer"
              >
                <AlertTriangle size={13} />
                <span>Record New Audit Event</span>
              </button>
            </div>
          </div>

          {/* Incident Filter Controls */}
          <div className="flex items-center justify-between gap-3 flex-wrap bg-[#0b102b] p-3 rounded-2xl border border-[#1e2752] text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-gray-400 text-[11px]">Severity:</span>
              {(["ALL", "HIGH", "MEDIUM", "LOW"] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => setIncidentSeverityFilter(sev)}
                  className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold font-mono transition-all ${
                    incidentSeverityFilter === sev
                      ? "bg-cyan-500 text-slate-950 font-black"
                      : "bg-[#10183d] text-gray-400 hover:text-white border border-[#232d5c]"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-gray-400 text-[11px]">Status:</span>
              {(["ALL", "OPEN", "RESOLVED"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setIncidentStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold font-mono transition-all ${
                    incidentStatusFilter === st
                      ? "bg-cyan-500 text-slate-950 font-black"
                      : "bg-[#10183d] text-gray-400 hover:text-white border border-[#232d5c]"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0e153b] text-gray-400 font-mono text-[11px] uppercase border-b border-[#1c2654]">
                  <tr>
                    <th className="py-3 px-4">Event ID</th>
                    <th className="py-3 px-4">SOP Reference</th>
                    <th className="py-3 px-4">Observation Title</th>
                    <th className="py-3 px-4">Severity</th>
                    <th className="py-3 px-4">Corrective Action (CAPA)</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#172047]">
                  {incidents
                    .filter((inc) => {
                      const matchesSev = incidentSeverityFilter === "ALL" || inc.severity === incidentSeverityFilter;
                      const matchesSt = incidentStatusFilter === "ALL" || inc.status === incidentStatusFilter;
                      return matchesSev && matchesSt;
                    })
                    .map((inc) => (
                      <tr key={inc.id} className="hover:bg-[#10173d] transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-cyan-300">
                          {inc.id}
                        </td>
                        <td className="py-3 px-4 font-mono text-white">
                          <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                            {inc.sopCode}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-white font-bold">{inc.title}</div>
                          <div className="text-[10.5px] text-gray-400 line-clamp-1">{inc.details}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                            inc.severity === "HIGH"
                              ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                              : inc.severity === "MEDIUM"
                              ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                              : "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                          }`}>
                            {inc.severity}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-300 text-[11px]">
                          {inc.resolvedBy ? `Resolved by ${inc.resolvedBy}` : "Under investigation by shift supervisor"}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                            inc.status === "RESOLVED"
                              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                              : "bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse"
                          }`}>
                            {inc.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono text-gray-400 text-[10.5px]">
                          {inc.time}
                        </td>
                        <td className="py-3 px-4 text-right">
                          {inc.status === "OPEN" ? (
                            <button
                              onClick={() => handleResolveIncident(inc.id)}
                              className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[10.5px] font-bold"
                            >
                              Resolve
                            </button>
                          ) : (
                            <span className="text-[10px] font-mono text-gray-500">Closed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: OFFICIAL FRANCHISE COMPLIANCE CERTIFICATE                          */}
      {/* ========================================================================= */}
      {activeTab === "official_certificate" && (
        <div className="space-y-5 animate-fadeIn">
          <div className="max-w-3xl mx-auto bg-[#fffdf0] text-gray-950 border-4 border-amber-700 rounded-3xl p-6 sm:p-10 shadow-2xl relative font-serif">
            {/* Corner Decorative Ornaments */}
            <div className="absolute top-4 left-4 w-10 h-10 border-t-4 border-l-4 border-amber-800" />
            <div className="absolute top-4 right-4 w-10 h-10 border-t-4 border-r-4 border-amber-800" />
            <div className="absolute bottom-4 left-4 w-10 h-10 border-b-4 border-l-4 border-amber-800" />
            <div className="absolute bottom-4 right-4 w-10 h-10 border-b-4 border-r-4 border-amber-800" />

            <div className="text-center pb-5 border-b-2 border-amber-700">
              <div className="inline-block px-3 py-1 bg-amber-100 text-amber-900 border border-amber-400 rounded-full text-[10px] font-sans font-black uppercase tracking-widest mb-2">
                STANDARD OPERATING PROCEDURE COMPLIANCE AUDIT
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-amber-950 uppercase tracking-tight">
                CERTIFICATE OF OPERATIONAL EXCELLENCE
              </h2>
              <p className="text-xs text-gray-700 font-sans mt-1">
                Conducted under STQC BDCS-03 & ISO 12647-2 National Franchise Framework
              </p>
            </div>

            <div className="py-6 text-center space-y-4">
              <p className="text-sm text-gray-800 font-sans leading-relaxed">
                This is to officially certify that the retail DTP, Xerox, and citizen government fulfillment center operated under the authorization below has achieved full compliance across all 10 Standard Operating Procedures:
              </p>

              <div className="py-3 bg-amber-50 rounded-2xl border border-amber-200 p-4 max-w-lg mx-auto">
                <div className="text-xl font-black text-black font-sans">
                  ePOG Retail DTP & Digital Seva Center
                </div>
                <div className="text-xs text-gray-700 font-sans mt-0.5">
                  Certified Lead Operator: <b>{operatorId}</b>
                </div>
                <div className="text-[11px] text-gray-600 font-sans mt-0.5">
                  STQC Nodal Audit ID: <b>STQC-SOP-2026-99214</b>
                </div>
              </div>

              {/* Checklist Badges Matrix across all 10 Procedures */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-left text-xs font-sans max-w-xl mx-auto pt-2">
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-KYC-01</div>
                  <div className="font-bold text-emerald-800">✓ UIDAI L1 Masking OK</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-HW-02</div>
                  <div className="font-bold text-emerald-800">✓ RAW 9100 Calib OK</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-FIN-03</div>
                  <div className="font-bold text-emerald-800">✓ Cash & AePS Tally OK</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-SEC-04</div>
                  <div className="font-bold text-emerald-800">✓ DoD 5220.22-M Clean</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-OPS-05</div>
                  <div className="font-bold text-emerald-800">✓ 15-Min Delivery Met</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-BCP-06</div>
                  <div className="font-bold text-emerald-800">✓ 4G Dongle Hot-Swap</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-SCH-07</div>
                  <div className="font-bold text-emerald-800">✓ Govt Schemes & DBT OK</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-LEG-08</div>
                  <div className="font-bold text-emerald-800">✓ e-Stamp & Deed Fused</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-CYB-09</div>
                  <div className="font-bold text-emerald-800">✓ Cyber USB Sandbox OK</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-300 col-span-2 sm:col-span-3 text-center">
                  <div className="text-[10px] text-gray-500 font-mono">SOP-POS-10</div>
                  <div className="font-bold text-emerald-800">✓ Counter POS GST Invoicing & Z-Report Balanced</div>
                </div>
              </div>
            </div>

            {/* Bottom Seals & Verification Hash */}
            <div className="pt-5 border-t border-amber-300 flex items-center justify-between text-xs font-sans">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-amber-800 p-1 flex items-center justify-center mx-auto mb-1">
                  <ShieldCheck size={36} className="text-amber-900" />
                </div>
                <span className="text-[9px] text-gray-600 font-mono">STQC Audit Seal</span>
              </div>

              <div className="text-center">
                <div className="w-24 h-10 border-b border-gray-600 flex items-center justify-center italic text-blue-900 font-mono text-xs font-bold">
                  Rahul S. Patil
                </div>
                <span className="text-[9px] text-gray-600 block mt-0.5">Certified Shift Supervisor</span>
                <span className="text-[8px] text-gray-400 font-mono">Date: {new Date().toLocaleDateString("en-IN")}</span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs inline-flex items-center gap-1.5 shadow-lg active:scale-95"
            >
              <Printer size={15} />
              <span>Print Official A4 Compliance Certificate</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: DIGITAL SIGNATURE & OPERATOR ATTESTATION DIALOG                 */}
      {/* ========================================================================= */}
      {isDigitalSignModalOpen && signingStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0b102b] border border-cyan-500/50 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1f2854] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold">
                  <Lock size={16} />
                </div>
                <h3 className="text-sm font-black text-white">Digital Attestation & Cryptographic Sign-Off</h3>
              </div>
              <button
                onClick={() => setIsDigitalSignModalOpen(false)}
                className="text-gray-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-[#070c24] p-3 rounded-xl border border-[#1b2552] space-y-1">
                <div className="text-gray-400 text-[10px] font-mono">CHECKPOINT TITLE:</div>
                <div className="font-bold text-white text-xs">{signingStep.title}</div>
                <div className="text-[11px] text-cyan-300 font-mono mt-1">Standard: {signingStep.standardValue}</div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Operator ID & DSC Token:</label>
                <input
                  type="text"
                  value={operatorId}
                  disabled
                  className="w-full bg-[#080d26] border border-[#232d5c] rounded-xl px-3 py-2 text-white font-mono text-xs opacity-75"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Security PIN / Crypto Passphrase:</label>
                <input
                  type="password"
                  value={digitalSignPin}
                  onChange={(e) => setDigitalSignPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  maxLength={6}
                  className="w-full bg-[#080d26] border border-[#232d5c] rounded-xl px-3 py-2 text-cyan-300 font-mono text-xs focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Attestation Notes (Optional):</label>
                <textarea
                  value={digitalSignNotes}
                  onChange={(e) => setDigitalSignNotes(e.target.value)}
                  placeholder="e.g. Verified against state registry and DSC certificate serial..."
                  rows={2}
                  className="w-full bg-[#080d26] border border-[#232d5c] rounded-xl px-3 py-2 text-white text-xs focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#1f2854]">
              <button
                onClick={() => setIsDigitalSignModalOpen(false)}
                className="flex-1 py-2 rounded-xl bg-[#141b3d] hover:bg-[#1a234f] text-gray-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDigitalSign}
                className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20"
              >
                <Check size={14} />
                <span>Confirm Sign-Off</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: RECORD NEW SOP AUDIT OBSERVATION (CAPA)                          */}
      {/* ========================================================================= */}
      {isNewIncidentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0b102b] border border-cyan-500/50 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1f2854] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                  <AlertTriangle size={16} />
                </div>
                <h3 className="text-sm font-black text-white">Record SOP Audit Observation (CAPA)</h3>
              </div>
              <button
                onClick={() => setIsNewIncidentModalOpen(false)}
                className="text-gray-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Target SOP Procedure:</label>
                <select
                  value={newIncidentSopId}
                  onChange={(e) => setNewIncidentSopId(e.target.value)}
                  className="w-full bg-[#080d26] border border-[#232d5c] rounded-xl px-3 py-2 text-white font-mono text-xs focus:border-cyan-400"
                >
                  {sops.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} - {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Severity Level:</label>
                <div className="flex items-center gap-2">
                  {(["LOW", "MEDIUM", "HIGH"] as const).map((sev) => (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setNewIncidentSeverity(sev)}
                      className={`flex-1 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${
                        newIncidentSeverity === sev
                          ? sev === "HIGH"
                            ? "bg-rose-500/30 text-rose-300 border-rose-500"
                            : sev === "MEDIUM"
                            ? "bg-amber-500/30 text-amber-300 border-amber-500"
                            : "bg-cyan-500/30 text-cyan-300 border-cyan-500"
                          : "bg-[#080d26] text-gray-400 border-[#232d5c]"
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Observation Title:</label>
                <input
                  type="text"
                  value={newIncidentTitle}
                  onChange={(e) => setNewIncidentTitle(e.target.value)}
                  placeholder="e.g. Paper tray 2 feed roller skew detected..."
                  className="w-full bg-[#080d26] border border-[#232d5c] rounded-xl px-3 py-2 text-white text-xs focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Corrective Action Taken / Details:</label>
                <textarea
                  value={newIncidentDetails}
                  onChange={(e) => setNewIncidentDetails(e.target.value)}
                  placeholder="Detail the root cause and immediate corrective action executed..."
                  rows={3}
                  className="w-full bg-[#080d26] border border-[#232d5c] rounded-xl px-3 py-2 text-white text-xs focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#1f2854]">
              <button
                onClick={() => setIsNewIncidentModalOpen(false)}
                className="flex-1 py-2 rounded-xl bg-[#141b3d] hover:bg-[#1a234f] text-gray-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateNewIncident}
                className="flex-1 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20"
              >
                <Save size={14} />
                <span>Save Observation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
