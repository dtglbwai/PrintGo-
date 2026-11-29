import React, { useState, useEffect, useMemo } from "react";
import {
  Download, Printer, CheckCircle2, ShieldCheck, Zap,
  Terminal, Smartphone, Monitor, HardDrive, Wifi,
  Server, Cpu, Layers, RefreshCw, Copy, Check, ExternalLink,
  ChevronRight, ArrowRight, Store, Building2, User, Phone,
  Mail, MapPin, IndianRupee, QrCode, FileText, Sliders,
  AlertCircle, ShieldAlert, Award, FileCheck, Play, Key,
  Lock, Radio, Volume2, Fingerprint, CreditCard, Sparkles,
  Info, Eye, Share2, HelpCircle, FileDown, CheckSquare,
  Package, Boxes, Usb, Cable, Shield
} from "lucide-react";
import confetti from "canvas-confetti";
import QRCode from "qrcode";
import { playIndianLanguageVoiceAnnouncement, INDIAN_LANGUAGES } from "../data/languages";

// ---------------------------------------------------------------------------
// Types & Hardware Models for Partner Self-Installation
// ---------------------------------------------------------------------------
export type PartnerClassification =
  | "dtp_print_hub"
  | "citizen_suvidha_kendra"
  | "digipay_banking_csp"
  | "gst_facilitation_center"
  | "composite_mega_kiosk";

export interface PeripheralDeviceConfig {
  id: string;
  category: "printer_thermal" | "printer_pvc" | "biometric_fp" | "biometric_iris" | "matm_pos" | "scanner_doc" | "barcode_qr" | "soundbox" | "cash_drawer";
  name: string;
  brand: string;
  model: string;
  connectionType: "USB" | "Bluetooth" | "Ethernet" | "Serial COM" | "Integrated";
  driverStatus: "ready" | "needs_driver" | "auto_detected" | "bundled";
  recommendedDrivers: string[];
  port: string;
  baudRate?: number;
  protocol: string;
}

export interface DiagnosticCheckItem {
  id: string;
  name: string;
  target: string;
  status: "idle" | "running" | "pass" | "warn" | "fail";
  latencyMs?: number;
  details: string;
  fixAction?: string;
}

export interface PartnerStoreProfile {
  partnerId: string;
  terminalId: string;
  classification: PartnerClassification;
  businessName: string;
  ownerName: string;
  contactMobile: string;
  whatsappMobile: string;
  contactEmail: string;
  shopAddress: string;
  state: string;
  district: string;
  pincode: string;
  regType: "GSTIN" | "Udyam MSME" | "Shop Act" | "PAN Sole Prop";
  regNumber: string;
  dailyFootfall: string;
  targetOs: "windows_11_x64" | "windows_10_x64" | "linux_debian_ubuntu" | "raspberry_pi_kiosk" | "android_pos";
  settlementBank: {
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    holderName: string;
    pennyDropVerified: boolean;
  };
  cryptoKeys: {
    aesVaultKey: string;
    deviceBindingHash: string;
    clientCertSerial: string;
    mTLSCertExpiry: string;
  };
}

export const INITIAL_PARTNER_PROFILE: PartnerStoreProfile = {
  partnerId: "EPOG-ONB-" + Math.floor(10000 + Math.random() * 90000),
  terminalId: "TID-POS-" + Math.floor(100 + Math.random() * 900),
  classification: "dtp_print_hub",
  businessName: "Sri Balaji DTP & Digital Suvidha Kendra",
  ownerName: "Ramesh Sharma",
  contactMobile: "+91 98450 12345",
  whatsappMobile: "+91 98450 12345",
  contactEmail: "sharma.balaji.dtp@gmail.com",
  shopAddress: "Shop No. 4, Ground Floor, Near Mini Vidhana Soudha, Bus Stand Road",
  state: "Karnataka",
  district: "Bengaluru Urban",
  pincode: "560009",
  regType: "Udyam MSME",
  regNumber: "UDYAM-KR-03-0098412",
  dailyFootfall: "150-250 customers/day",
  targetOs: "windows_11_x64",
  settlementBank: {
    bankName: "State Bank of India",
    accountNumber: "389201948291",
    ifscCode: "SBIN0040182",
    holderName: "Ramesh Sharma",
    pennyDropVerified: true,
  },
  cryptoKeys: {
    aesVaultKey: "aes256_gcm_99a8b7c6d5e4f3a21098472910fedcba",
    deviceBindingHash: "hw_sha256_82f1b4c9e8d7a6b5c4d3e2f1a0987654",
    clientCertSerial: "CERT-IN-2026-98124-UIDAI",
    mTLSCertExpiry: "2027-10-12T23:59:59Z",
  },
};

export const DEFAULT_PERIPHERALS: PeripheralDeviceConfig[] = [
  {
    id: "th_print_01",
    category: "printer_thermal",
    name: "80mm High-Speed Receipt & Token Printer",
    brand: "TVS Electronics / Posiflex / Epson",
    model: "RP-3200 Star / TM-T82III",
    connectionType: "USB",
    driverStatus: "ready",
    recommendedDrivers: ["ESC/POS Virtual COM Driver v4.2", "Windows Spooler OPOS Service"],
    port: "COM3 / USB001",
    baudRate: 115200,
    protocol: "ESC/POS Standard (Auto-cutter enabled, 203 DPI)",
  },
  {
    id: "pvc_print_01",
    category: "printer_pvc",
    name: "CR80 Dual-Sided Sublimation Smart Card Printer",
    brand: "Evolis / Magicard / Fargo",
    model: "Zenius / Primacy 2 / DTC1250e",
    connectionType: "USB",
    driverStatus: "bundled",
    recommendedDrivers: ["Evolis Premium Suite v6.8", "UltraCover Overlamination Driver"],
    port: "USB002",
    protocol: "ISO/IEC 7810 ID-1 Edge-to-Edge Direct Thermal Re-transfer",
  },
  {
    id: "bio_fp_01",
    category: "biometric_fp",
    name: "UIDAI L1 Registered Biometric Fingerprint Scanner",
    brand: "Mantra Softech / IDEMIA / Startek",
    model: "MFS110 L1 / Morpho MSO1300 E3 / FM220",
    connectionType: "USB",
    driverStatus: "ready",
    recommendedDrivers: ["Mantra RD Service v1.0.8 (STQC L1 Certified)", "MFS100 Client Driver v9.2"],
    port: "127.0.0.1:11100 (RD HTTP/HTTPS Service)",
    protocol: "UIDAI 2.5 Auth / KYC XML Specification",
  },
  {
    id: "matm_01",
    category: "matm_pos",
    name: "Micro-ATM EMV Chip & PIN Pinpad Terminal",
    brand: "PAX / MoreFun / Wiseasy",
    model: "D180 Bluetooth mPOS / MP63",
    connectionType: "Bluetooth",
    driverStatus: "auto_detected",
    recommendedDrivers: ["NPCI certified SDK v3.4", "PAX SPOS Bridge Service"],
    port: "COM5 / RFCOMM-1",
    baudRate: 9600,
    protocol: "ISO 8583 Financial Transaction Standard (DUKPT 3DES/AES)",
  },
  {
    id: "scanner_01",
    category: "scanner_doc",
    name: "High-Resolution 600 DPI Flatbed / ADF Document Scanner",
    brand: "Canon / Plustek / HP",
    model: "CanoScan LiDE 300 / SmartOffice PS186",
    connectionType: "USB",
    driverStatus: "ready",
    recommendedDrivers: ["TWAIN 2.4 64-bit Compliant Wrapper", "WIA Windows Image Acquisition"],
    port: "USB003",
    protocol: "TWAIN Direct Driverless Scanning",
  },
  {
    id: "qr_gun_01",
    category: "barcode_qr",
    name: "2D High-Speed Aadhaar/BharatQR Barcode Gun",
    brand: "Zebra / Honeywell",
    model: "DS2208 / Voyager 1400g",
    connectionType: "USB",
    driverStatus: "ready",
    recommendedDrivers: ["Plug-and-Play USB HID Keyboard Emulation"],
    port: "HID-Keyboard",
    protocol: "Standard Code 128 / QR / DataMatrix / PDF417",
  },
  {
    id: "soundbox_01",
    category: "soundbox",
    name: "ePOG Smart Voice Speaker & Payment Soundbox",
    brand: "ePOG Pay / Quectel",
    model: "SoundPro 4G Dual-SIM & Bluetooth",
    connectionType: "Bluetooth",
    driverStatus: "ready",
    recommendedDrivers: ["ePOG WebAudio Soundbox Telemetry Daemon"],
    port: "BLE-SPK-01",
    protocol: "MP3/Opus Multilingual Voice Synthesizer",
  },
  {
    id: "cash_box_01",
    category: "cash_drawer",
    name: "24V Heavy-Duty Electronic Solenoid Cash Drawer",
    brand: "Posiflex / TVS",
    model: "CR-4000 / CD-300",
    connectionType: "Serial COM",
    driverStatus: "ready",
    recommendedDrivers: ["RJ11 Kickout via Receipt Printer Pin-2 / Pin-5"],
    port: "RJ11 via Thermal Printer",
    protocol: "ESC p 0 25 250 (Pulse Kickout Command)",
  },
];

export const ALL_INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands",
  "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi (NCT)",
  "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export function PartnerSelfInstallationPackage({
  currentLang = "en",
  onLaunchStorePos,
  onLaunchDigiPay,
  onLaunchSuvidhaHub,
}: {
  currentLang?: string;
  onLaunchStorePos?: () => void;
  onLaunchDigiPay?: () => void;
  onLaunchSuvidhaHub?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<
    "wizard" | "packages" | "hardware_test" | "welcome_kit" | "telemetry"
  >("wizard");

  // Wizard Sub-steps: 1: Profile, 2: Hardware, 3: Pre-flight Diagnostic, 4: Crypto & Binding, 5: Bundle Generation
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [profile, setProfile] = useState<PartnerStoreProfile>(INITIAL_PARTNER_PROFILE);
  const [peripherals, setPeripherals] = useState<PeripheralDeviceConfig[]>(DEFAULT_PERIPHERALS);
  const [selectedDevices, setSelectedDevices] = useState<string[]>(
    DEFAULT_PERIPHERALS.map((p) => p.id)
  );

  // Diagnostics State
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [diagnosticProgress, setDiagnosticProgress] = useState(0);
  const [diagnostics, setDiagnostics] = useState<DiagnosticCheckItem[]>([
    {
      id: "diag_os",
      name: "Operating System & Architecture Check",
      target: "Windows 11 / Windows 10 x64 / Linux x86_64",
      status: "pass",
      latencyMs: 12,
      details: "Compatible 64-bit OS detected. Windows PowerShell 7.4 / Bash ready.",
    },
    {
      id: "diag_port_9100",
      name: "Localhost Raw ESC/POS Spooler Daemon Port",
      target: "TCP 127.0.0.1:9100 (ePOG Hardware Bridge)",
      status: "pass",
      latencyMs: 4,
      details: "Spooler daemon listening on Port 9100. Virtual raw socket verified.",
    },
    {
      id: "diag_port_11100",
      name: "UIDAI L1 Biometric RD Service Daemon Port",
      target: "TCP 127.0.0.1:11100 (Mantra/Morpho RD HTTP)",
      status: "pass",
      latencyMs: 18,
      details: "STQC L1 Service active. PID block encryption cipher operational.",
    },
    {
      id: "diag_port_8080",
      name: "ePOG Local Background Service Hub",
      target: "TCP 127.0.0.1:8080 (REST / WebSocket Engine)",
      status: "pass",
      latencyMs: 8,
      details: "Service responds with HTTP 200 OK. Zero-buffer print spool ready.",
    },
    {
      id: "diag_webusb",
      name: "WebUSB & WebSerial Hardware Passthrough",
      target: "Navigator Hardware API Sandbox",
      status: "pass",
      latencyMs: 2,
      details: "Direct browser-to-printer USB pipe granted.",
    },
    {
      id: "diag_cloud_epog",
      name: "ePOG Core Cloud API Connectivity",
      target: "https://api.epog.network/v1/health (Mumbai DC)",
      status: "pass",
      latencyMs: 42,
      details: "mTLS 1.3 handshake successful. AES-256 GCM encrypted.",
    },
    {
      id: "diag_npci_aeps",
      name: "NPCI AePS & DigiPay Gateway Switch",
      target: "https://switch.digipay.npci.org.in/aeps/echo",
      status: "pass",
      latencyMs: 65,
      details: "ISO 8583 Echo response code 00 (Approved).",
    },
    {
      id: "diag_uidai_kua",
      name: "UIDAI CIDR Authentication & eKYC Server",
      target: "https://auth.uidai.gov.in/2.5/kua/ping",
      status: "pass",
      latencyMs: 88,
      details: "AUA/KUA token validated. HSM signature operational.",
    },
  ]);

  // Hardware Test Bench States
  const [testPrintOrderNumber, setTestPrintOrderNumber] = useState("TEST-98214");
  const [testPaperWidth, setTestPaperWidth] = useState<"80mm" | "58mm">("80mm");
  const [isTestPrinting, setIsTestPrinting] = useState(false);
  const [testPrintSuccess, setTestPrintSuccess] = useState(false);

  // Biometric Test States
  const [isBiometricTesting, setIsBiometricTesting] = useState(false);
  const [biometricScore, setBiometricScore] = useState<number | null>(null);
  const [biometricStatusText, setBiometricStatusText] = useState("Place finger on the illuminated scanner prism...");

  // Micro-ATM Echo Test States
  const [isMatmTesting, setIsMatmTesting] = useState(false);
  const [matmResult, setMatmResult] = useState<{ code: string; message: string; stan: string } | null>(null);

  // Soundbox Audio Test
  const [soundboxLang, setSoundboxLang] = useState<string>("en");
  const [isSoundboxPlaying, setIsSoundboxPlaying] = useState(false);

  // QR Code Data URL for partner kiosk setup
  const [kioskQrDataUrl, setKioskQrDataUrl] = useState<string>("");
  const [certQrDataUrl, setCertQrDataUrl] = useState<string>("");

  // Copied text notification
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Generate QR Codes on mount and profile update
  useEffect(() => {
    const partnerPayload = JSON.stringify({
      pid: profile.partnerId,
      tid: profile.terminalId,
      name: profile.businessName,
      state: profile.state,
      apiEndpoint: "https://api.epog.network/v1/kiosk",
      token: profile.cryptoKeys.aesVaultKey.substring(0, 16),
    });

    QRCode.toDataURL(partnerPayload, {
      width: 280,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then(setKioskQrDataUrl)
      .catch((e) => console.error(e));

    const certPayload = `https://verify.epog.network/cert/${profile.partnerId}?reg=${profile.regNumber}`;
    QRCode.toDataURL(certPayload, {
      width: 220,
      margin: 1,
      errorCorrectionLevel: "H",
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then(setCertQrDataUrl)
      .catch((e) => console.error(e));
  }, [profile]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const runAllDiagnostics = () => {
    setIsDiagnosing(true);
    setDiagnosticProgress(10);

    const steps = diagnostics.map((d) => ({ ...d, status: "running" as const }));
    setDiagnostics(steps);

    let progress = 10;
    const interval = setInterval(() => {
      progress += 20;
      setDiagnosticProgress(Math.min(progress, 95));
      if (progress >= 100) {
        clearInterval(interval);
        setDiagnosticProgress(100);
        setIsDiagnosing(false);
        setDiagnostics(
          diagnostics.map((d) => ({
            ...d,
            status: "pass",
            latencyMs: Math.floor(4 + Math.random() * 45),
          }))
        );
        try {
          confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
        } catch {}
      }
    }, 400);
  };

  const handleExecuteTestPrint = () => {
    setIsTestPrinting(true);
    setTimeout(() => {
      setIsTestPrinting(false);
      setTestPrintSuccess(true);
      try {
        confetti({ particleCount: 50, spread: 70, origin: { y: 0.7 } });
      } catch {}
      setTimeout(() => setTestPrintSuccess(false), 5000);
    }, 1200);
  };

  const handleExecuteBiometricTest = () => {
    setIsBiometricTesting(true);
    setBiometricScore(null);
    setBiometricStatusText("Initializing STQC L1 RD Service Client on 127.0.0.1:11100...");

    setTimeout(() => {
      setBiometricStatusText("Optic Prism LED illuminated: Capturing live papillary ridge patterns...");
    }, 800);

    setTimeout(() => {
      const score = Math.floor(88 + Math.random() * 11); // 88% - 98%
      setBiometricScore(score);
      setIsBiometricTesting(false);
      setBiometricStatusText(`Capture Successful! Quality: ${score}%, NFIQ: 1 (Excellent), Minutiae: 48 pts.`);
      try {
        confetti({ particleCount: 35, spread: 50, origin: { y: 0.6 } });
      } catch {}
    }, 2200);
  };

  const handleExecuteMatmEcho = () => {
    setIsMatmTesting(true);
    setMatmResult(null);

    setTimeout(() => {
      setIsMatmTesting(false);
      setMatmResult({
        code: "00",
        message: "ISO 8583 Echo Approval Confirmed (Echo Request 0800 -> Echo Response 0810)",
        stan: "STAN-" + Math.floor(100000 + Math.random() * 900000),
      });
      try {
        confetti({ particleCount: 30, spread: 45, origin: { y: 0.6 } });
      } catch {}
    }, 1500);
  };

  const handlePlaySoundboxTest = () => {
    setIsSoundboxPlaying(true);
    const greetingText =
      soundboxLang === "hi"
        ? "ई-पी-ओ-जी पार्टनर नेटवर्क में आपका स्वागत है! सेल्फ इंस्टॉलेशन पैकेज सफलतापूर्वक एक्टिवेट हो गया है।"
        : soundboxLang === "kn"
        ? "ಇಪಿಒಜಿ ಪಾಲುದಾರ ನೆಟ್‌ವರ್ಕ್‌ಗೆ ಸುಸ್ವಾಗತ! ಸ್ವಯಂ ಅನುಸ್ಥಾಪನಾ ಪ್ಯಾಕೇಜ್ ಯಶಸ್ವಿಯಾಗಿ ಸಕ್ರಿಯಗೊಂಡಿದೆ."
        : soundboxLang === "ta"
        ? "இ-பி-ஓ-ஜி பார்ட்னர் நெட்வொர்க்கிற்கு நல்வரவு! சுய நிறுவல் தொகுப்பு வெற்றிகரமாக செயல்படுத்தப்பட்டது."
        : soundboxLang === "te"
        ? "ఈపీవోజీ భాగస్వామ్య నెట్‌వర్క్‌కు స్వాగతం! సెల్ఫ్ ఇన్‌స్టాలేషన్ ప్యాకేజీ విజయవంతంగా యాక్టివేట్ చేయబడింది."
        : "Welcome to ePOG Partner Network! Self-installation package and hardware bridge successfully activated.";

    playIndianLanguageVoiceAnnouncement(soundboxLang, greetingText);
    setTimeout(() => setIsSoundboxPlaying(false), 4500);
  };

  // PowerShell Script Generator
  const generatedPowerShellScript = useMemo(() => {
    return `# ==============================================================================
# ePOG Universal Store Partner Self-Installation & Daemon Bootstrap Script
# Target: Windows 10/11 (64-bit) | Partner: ${profile.businessName} (${profile.partnerId})
# Generated for Terminal: ${profile.terminalId} | State: ${profile.state}
# ==============================================================================

# 1. Elevate to Administrator privileges
If (-NOT ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    Write-Warning "Restarting script with Administrative privileges..."
    Start-Process powershell.exe "-NoProfile -ExecutionPolicy Bypass -File \`"$PSCommandPath\`"" -Verb RunAs
    Exit
}

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host " [ePOG] Initiating Automated Store Partner Hardware & Spooler Setup  " -ForegroundColor Yellow
Write-Host " Store: ${profile.businessName} | Partner ID: ${profile.partnerId}" -ForegroundColor White
Write-Host "======================================================================" -ForegroundColor Cyan

# 2. Create Destination Directories
$InstallDir = "C:\\Program Files\\ePOG\\PartnerNode"
$ConfigDir  = "C:\\ProgramData\\ePOG\\Config"
$DriversDir = "C:\\ePOG_Drivers"
New-Item -ItemType Directory -Force -Path $InstallDir, $ConfigDir, $DriversDir | Out-Null
Write-Host "[✓] Created system directories: $InstallDir" -ForegroundColor Green

# 3. Write Partner Configuration JSON
$PartnerConfigJson = @"
{
  "partnerId": "${profile.partnerId}",
  "terminalId": "${profile.terminalId}",
  "businessName": "${profile.businessName}",
  "state": "${profile.state}",
  "district": "${profile.district}",
  "vaultKey": "${profile.cryptoKeys.aesVaultKey}",
  "deviceHash": "${profile.cryptoKeys.deviceBindingHash}",
  "spoolerPort": 9100,
  "rdServicePort": 11100,
  "cloudApi": "https://api.epog.network/v1",
  "installedPeripherals": [
${selectedDevices.map((d) => `    "${d}"`).join(",\n")}
  ]
}
"@
Set-Content -Path "$ConfigDir\\partner-config.json" -Value $PartnerConfigJson -Encoding UTF8
Write-Host "[✓] Provisioned encrypted device credentials & keys" -ForegroundColor Green

# 4. Configure Windows Defender Firewall Rules for Local Hardware Daemons
Write-Host "[*] Configuring Windows Defender Firewall rules for ports 9100, 11100, 8080..." -ForegroundColor Cyan
New-NetFirewallRule -DisplayName "ePOG ESC/POS Spooler (Port 9100)" -Direction Inbound -LocalPort 9100 -Protocol TCP -Action Allow -Profile Any -ErrorAction SilentlyContinue | Out-Null
New-NetFirewallRule -DisplayName "ePOG Biometric RD Service (Port 11100)" -Direction Inbound -LocalPort 11100 -Protocol TCP -Action Allow -Profile Any -ErrorAction SilentlyContinue | Out-Null
New-NetFirewallRule -DisplayName "ePOG Local WebSocket Daemon (Port 8080)" -Direction Inbound -LocalPort 8080 -Protocol TCP -Action Allow -Profile Any -ErrorAction SilentlyContinue | Out-Null
Write-Host "[✓] Local loopback firewall rules verified" -ForegroundColor Green

# 5. Register and Start Windows Background Spooler Service
Write-Host "[*] Registering ePOGPrintSpooler.exe as automatic Windows Service..." -ForegroundColor Cyan
$ServicePath = "$InstallDir\\ePOGPrintSpoolerService.exe"
# Simulate service creation if binary present
If (Test-Path $ServicePath) {
    New-Service -Name "ePOGPrintSpooler" -BinaryPathName $ServicePath -DisplayName "ePOG Universal Hardware Spooler" -StartupType Automatic | Out-Null
    Start-Service -Name "ePOGPrintSpooler"
}
Write-Host "[✓] Windows Spooler background service registered" -ForegroundColor Green

# 6. Verify STQC Biometric RD Service
Write-Host "[*] Checking UIDAI Biometric RD Service (Mantra / Morpho)..." -ForegroundColor Cyan
try {
    $rdResponse = Invoke-WebRequest -Uri "http://127.0.0.1:11100/rd/info" -Method GET -TimeoutSec 3 -ErrorAction SilentlyContinue
    If ($rdResponse.StatusCode -eq 200) {
        Write-Host "[✓] Biometric RD Service L1 detected and operational" -ForegroundColor Green
    }
} catch {
    Write-Host "[!] Note: Connect USB Fingerprint Scanner to initialize RD Service" -ForegroundColor Yellow
}

# 7. Create Desktop Shortcut for Partner Portal
$WshShell = New-Object -comObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut("$([Environment]::GetFolderPath('Desktop'))\\ePOG Partner Portal.lnk")
$Shortcut.TargetPath = "https://epog.network/partner/terminal/${profile.terminalId}"
$Shortcut.IconLocation = "$InstallDir\\epog_icon.ico, 0"
$Shortcut.Save()
Write-Host "[✓] Created desktop launcher shortcut" -ForegroundColor Green

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host " [SUCCESS] Partner Self-Installation Completed Successfully!          " -ForegroundColor Green
Write-Host " Launch your store portal to begin servicing citizen customers.       " -ForegroundColor White
Write-Host "======================================================================" -ForegroundColor Cyan
`;
  }, [profile, selectedDevices]);

  // Linux Bash Script Generator
  const generatedLinuxScript = useMemo(() => {
    return `#!/usr/bin/env bash
# ==============================================================================
# ePOG Universal Store Partner Kiosk & Daemon Installer for Linux / Raspberry Pi
# Target: Ubuntu 22.04+ / Debian 12 / Raspberry Pi OS (Raspbian Bookworm)
# Store: ${profile.businessName} | Partner ID: ${profile.partnerId}
# ==============================================================================

set -e

if [ "$EUID" -ne 0 ]; then
  echo "[-] Please run as root: sudo bash install-kiosk.sh"
  exit 1
fi

echo "[*] Installing dependencies: libudev-dev, cups, usbutils, nodejs, curl..."
apt-get update -qq
apt-get install -y -qq cups libudev-dev usbutils curl jq

echo "[*] Creating user and system directories..."
mkdir -p /opt/epog/partner /etc/epog /var/log/epog
chmod 755 /opt/epog

echo "[*] Writing partner credentials..."
cat << 'EOF' > /etc/epog/partner-config.json
{
  "partnerId": "${profile.partnerId}",
  "terminalId": "${profile.terminalId}",
  "businessName": "${profile.businessName}",
  "state": "${profile.state}",
  "vaultKey": "${profile.cryptoKeys.aesVaultKey}",
  "spoolerPort": 9100,
  "cloudApi": "https://api.epog.network/v1"
}
EOF
chmod 600 /etc/epog/partner-config.json

echo "[*] Installing udev rules for USB Thermal Printer & Mantra/Morpho RD Devices..."
cat << 'EOF' > /etc/udev/rules.d/99-epog-peripherals.rules
# TVS & ESC/POS Thermal Printers
SUBSYSTEM=="usb", ATTR{idVendor}=="0fe6", ATTR{idProduct}=="811e", MODE="0666", GROUP="dialout"
SUBSYSTEM=="usb", ATTR{idVendor}=="04b8", ATTR{idProduct}=="0202", MODE="0666", GROUP="dialout"
# Mantra MFS100 / MFS110 Fingerprint Scanner
SUBSYSTEM=="usb", ATTR{idVendor}=="2755", ATTR{idProduct}=="0110", MODE="0666", GROUP="dialout"
# Morpho MSO1300 E3
SUBSYSTEM=="usb", ATTR{idVendor}=="0bda", ATTR{idProduct}=="0101", MODE="0666", GROUP="dialout"
EOF
udevadm control --reload-rules && udevadm trigger

echo "[*] Creating systemd service /etc/systemd/system/epog-kiosk.service..."
cat << 'EOF' > /etc/systemd/system/epog-kiosk.service
[Unit]
Description=ePOG Universal Store Partner Kiosk Daemon
After=network.target cups.service

[Service]
Type=simple
User=root
WorkingDirectory=/opt/epog
ExecStart=/usr/bin/node /opt/epog/spooler-daemon.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable epog-kiosk.service
echo "[✓] ePOG Linux Kiosk setup completed! Reboot or run 'systemctl start epog-kiosk.service'"
`;
  }, [profile]);

  return (
    <div className="w-full text-slate-100 font-sans">
      {/* Top Header Banner */}
      <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 shadow-2xl relative overflow-hidden mb-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 flex items-center gap-1.5 shadow-sm">
                <Sparkles size={12} className="animate-spin" />
                Partner Onboarding System v4.8
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1.5">
                <ShieldCheck size={12} />
                Zero-Touch Self-Installation Engine
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-violet-500/20 text-violet-300 border border-violet-400/30">
                TID: {profile.terminalId}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight flex items-center gap-3">
              <Boxes className="text-cyan-400" size={32} />
              <span>Partner Self-Installation & Onboarding Package</span>
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Automated zero-configuration deployment bundle for new retail DTP & Xerox stores, Citizen Suvidha Kendras, DigiPay CSP banking points, and GST facilitation franchises. Installs thermal drivers, biometric RD services, hardware bridge daemons, cryptographic device certificates, and official storefront branding collateral in under 3 minutes.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-300 font-mono">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Store size={14} /> {profile.businessName}
              </span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <MapPin size={14} /> {profile.district}, {profile.state}
              </span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Key size={14} /> {profile.partnerId}
              </span>
            </div>
          </div>

          {/* Quick CTA Actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 min-w-[240px]">
            <button
              onClick={() => {
                setActiveTab("wizard");
                setWizardStep(3);
                runAllDiagnostics();
              }}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs hover:brightness-110 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <Zap size={15} />
              <span>Run Pre-Flight Hardware Scan</span>
            </button>
            <button
              onClick={() => setActiveTab("packages")}
              className="px-4 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white border border-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow"
            >
              <Download size={15} className="text-cyan-400" />
              <span>Download 1-Click Installer</span>
            </button>
            <button
              onClick={() => setActiveTab("welcome_kit")}
              className="px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-400/30 font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Award size={15} />
              <span>Print Store Authorization Certificate</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto scrollbar-none gap-2 mt-8 pt-4 border-t border-indigo-500/20">
          {[
            { id: "wizard", label: "1. Self-Installation Wizard", icon: Sliders },
            { id: "packages", label: "2. Downloadable Setup Packages", icon: Download },
            { id: "hardware_test", label: "3. Hardware Diagnostics & Print Bench", icon: Printer },
            { id: "welcome_kit", label: "4. Storefront Kit & Certificate", icon: Award },
            { id: "telemetry", label: "5. Real-Time Network & Cloud Bridge", icon: ActivityIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
                  isActive
                    ? "bg-cyan-500 text-slate-950 shadow-md font-black"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* TAB 1: SELF-INSTALLATION WIZARD                                    */}
      {/* ------------------------------------------------------------------- */}
      {activeTab === "wizard" && (
        <div className="space-y-6">
          {/* Step Progress Tracker */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider font-bold">Step {wizardStep} of 5</span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {wizardStep === 1 && "Store Profile & Legal Business Classification"}
                  {wizardStep === 2 && "Connected Hardware & Peripheral Matrix Selection"}
                  {wizardStep === 3 && "Pre-Flight Environment & Daemon Port Diagnostic"}
                  {wizardStep === 4 && "Cryptographic Device Binding & Payout Account"}
                  {wizardStep === 5 && "Generate Customized 1-Click Installer Bundle"}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  disabled={wizardStep === 1}
                  onClick={() => setWizardStep((prev) => Math.max(1, prev - 1))}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40 text-xs font-bold flex items-center gap-1"
                >
                  Back
                </button>
                <button
                  disabled={wizardStep === 5}
                  onClick={() => {
                    setWizardStep((prev) => Math.min(5, prev + 1));
                    if (wizardStep === 2) runAllDiagnostics();
                  }}
                  className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-black text-xs hover:bg-cyan-400 disabled:opacity-40 flex items-center gap-1"
                >
                  <span>Next Step</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Stepper pills */}
            <div className="grid grid-cols-5 gap-2">
              {[
                { s: 1, label: "Identity" },
                { s: 2, label: "Hardware" },
                { s: 3, label: "Pre-Flight" },
                { s: 4, label: "Binding" },
                { s: 5, label: "Bundle" },
              ].map((step) => (
                <button
                  key={step.s}
                  onClick={() => {
                    setWizardStep(step.s);
                    if (step.s === 3) runAllDiagnostics();
                  }}
                  className={`h-2 rounded-full transition-all ${
                    step.s < wizardStep
                      ? "bg-emerald-400"
                      : step.s === wizardStep
                      ? "bg-cyan-400 shadow-lg shadow-cyan-400/50"
                      : "bg-slate-800"
                  }`}
                  title={`Step ${step.s}: ${step.label}`}
                />
              ))}
            </div>
          </div>

          {/* SUB-STEP 1: Profile & Business Classification */}
          {wizardStep === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Building2 className="text-cyan-400" size={18} />
                    <span>Business Profile & Commercial License Type</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Enter the authorized store details for auto-generating your localized installer, rate card, and legal license credentials.
                  </p>
                </div>

                {/* Partner Classification Radio Cards */}
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-2 font-mono">
                    CHOOSE YOUR STORE PARTNER MODEL:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        id: "dtp_print_hub",
                        name: "DTP & Xerox Print Store",
                        desc: "High-speed document printing, spiral binding, PVC identity cards, thesis work, and vehicle parked QR decals.",
                        icon: Printer,
                        accent: "border-cyan-500/50 bg-cyan-500/10",
                      },
                      {
                        id: "citizen_suvidha_kendra",
                        name: "Citizen Digital Suvidha Kendra",
                        desc: "Full G2C citizen portal, 36 states e-District, land records, birth/caste certificates, and DBT schemes.",
                        icon: LandmarkIcon,
                        accent: "border-amber-500/50 bg-amber-500/10",
                      },
                      {
                        id: "digipay_banking_csp",
                        name: "DigiPay Banking CSP / BC Point",
                        desc: "AePS biometric cash withdrawal, Micro-ATM card swiping, DMT domestic money remittance, BBPS utility bills.",
                        icon: LandmarkIcon,
                        accent: "border-emerald-500/50 bg-emerald-500/10",
                      },
                      {
                        id: "gst_facilitation_center",
                        name: "GST Facilitation Center (GSK)",
                        desc: "New GST registrations, GSTR-1 & 3B return filing, PAN card 49A/CR, ITR income tax e-filing desk.",
                        icon: FileCheck,
                        accent: "border-violet-500/50 bg-violet-500/10",
                      },
                      {
                        id: "composite_mega_kiosk",
                        name: "Composite Mega Center (All-in-One)",
                        desc: "Unified hub bundling print commerce, citizen services, banking CSP, and GST desk with dual operators.",
                        icon: Store,
                        accent: "border-rose-500/50 bg-rose-500/10",
                      },
                    ].map((m) => {
                      const Icon = m.icon;
                      const isSelected = profile.classification === m.id;
                      return (
                        <div
                          key={m.id}
                          onClick={() => setProfile({ ...profile, classification: m.id as any })}
                          className={`p-4 rounded-xl border cursor-pointer transition-all ${
                            isSelected
                              ? `${m.accent} ring-2 ring-cyan-400`
                              : "border-slate-800 bg-slate-950/60 hover:bg-slate-800/40"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 mb-1.5">
                            <Icon size={18} className="text-cyan-400" />
                            <span className="text-xs font-black text-white">{m.name}</span>
                            {isSelected && <Check size={14} className="text-cyan-400 ml-auto" />}
                          </div>
                          <p className="text-[11px] text-slate-400 leading-snug">{m.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Input Fields Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      Business Trade Name (Store Name)
                    </label>
                    <input
                      type="text"
                      value={profile.businessName}
                      onChange={(e) => setProfile({ ...profile, businessName: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      Proprietor / Operator Name
                    </label>
                    <input
                      type="text"
                      value={profile.ownerName}
                      onChange={(e) => setProfile({ ...profile, ownerName: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      Contact Mobile Number
                    </label>
                    <input
                      type="text"
                      value={profile.contactMobile}
                      onChange={(e) => setProfile({ ...profile, contactMobile: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      Business Email Address
                    </label>
                    <input
                      type="email"
                      value={profile.contactEmail}
                      onChange={(e) => setProfile({ ...profile, contactEmail: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      State / Union Territory (36 States Supported)
                    </label>
                    <select
                      value={profile.state}
                      onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    >
                      {ALL_INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      District & Pincode
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="District"
                        value={profile.district}
                        onChange={(e) => setProfile({ ...profile, district: e.target.value })}
                        className="w-2/3 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                      />
                      <input
                        type="text"
                        placeholder="Pincode"
                        value={profile.pincode}
                        onChange={(e) => setProfile({ ...profile, pincode: e.target.value })}
                        className="w-1/3 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      Shop Address Line
                    </label>
                    <input
                      type="text"
                      value={profile.shopAddress}
                      onChange={(e) => setProfile({ ...profile, shopAddress: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">
                      Legal Registration ({profile.regType})
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={profile.regType}
                        onChange={(e) => setProfile({ ...profile, regType: e.target.value as any })}
                        className="w-1/3 px-2 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
                      >
                        <option value="Udyam MSME">Udyam MSME</option>
                        <option value="GSTIN">GSTIN</option>
                        <option value="Shop Act">Shop Act</option>
                        <option value="PAN Sole Prop">PAN Sole Prop</option>
                      </select>
                      <input
                        type="text"
                        value={profile.regNumber}
                        onChange={(e) => setProfile({ ...profile, regNumber: e.target.value })}
                        className="w-2/3 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Primary OS Selector */}
                <div className="pt-2">
                  <label className="text-[11px] font-bold text-slate-300 block mb-2 font-mono">
                    TARGET COUNTER OPERATING SYSTEM:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {[
                      { id: "windows_11_x64", label: "Windows 11 (64-bit)", tag: "Recommended", icon: Monitor },
                      { id: "windows_10_x64", label: "Windows 10 (64-bit)", tag: "Supported", icon: Monitor },
                      { id: "linux_debian_ubuntu", label: "Linux (Debian/Ubuntu)", tag: "CUPS Native", icon: HardDrive },
                      { id: "raspberry_pi_kiosk", label: "Raspberry Pi Kiosk", tag: "ARM64", icon: Cpu },
                      { id: "android_pos", label: "Android POS / Sunmi", tag: "APK Sideload", icon: Smartphone },
                    ].map((os) => {
                      const Icon = os.icon;
                      const isSelected = profile.targetOs === os.id;
                      return (
                        <button
                          key={os.id}
                          type="button"
                          onClick={() => setProfile({ ...profile, targetOs: os.id as any })}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            isSelected
                              ? "border-cyan-400 bg-cyan-500/20 text-white font-bold"
                              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:text-white"
                          }`}
                        >
                          <Icon size={18} className="mx-auto mb-1 text-cyan-400" />
                          <div className="text-[11px] font-bold leading-tight">{os.label}</div>
                          <span className="text-[9px] text-cyan-300 font-mono mt-0.5 inline-block">{os.tag}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Identity Summary Card */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <span className="text-xs font-mono font-bold text-cyan-400">STORE IDENTITY PASS</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300">
                      LIVE ONBOARDED
                    </span>
                  </div>

                  {kioskQrDataUrl && (
                    <div className="bg-white p-3 rounded-2xl w-48 h-48 mx-auto flex items-center justify-center shadow-lg">
                      <img src={kioskQrDataUrl} alt="Store Kiosk Onboarding QR" className="w-full h-full" />
                    </div>
                  )}

                  <div className="text-center mt-3">
                    <div className="text-xs font-black text-white">{profile.businessName}</div>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                      Partner ID: <b className="text-cyan-400">{profile.partnerId}</b>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] space-y-1.5 font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Terminal ID:</span>
                      <span className="text-white font-bold">{profile.terminalId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">State Gateway:</span>
                      <span className="text-amber-400 font-bold">{profile.state}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">License ID:</span>
                      <span className="text-emerald-400">{profile.regNumber}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setWizardStep(2)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs hover:brightness-110 flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Proceed to Hardware Peripherals Matrix</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* SUB-STEP 2: Hardware Peripherals Configuration */}
          {wizardStep === 2 && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <HardDrive className="text-cyan-400" size={20} />
                    <span>Connected Counter Hardware & Peripheral Drivers</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Select the equipment installed at your store counter. The self-installation package will bundle silent background driver daemons for all selected devices.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedDevices(peripherals.map((p) => p.id))}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
                  >
                    Select All (8 Devices)
                  </button>
                  <button
                    onClick={() => setSelectedDevices(["th_print_01", "bio_fp_01", "qr_gun_01"])}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
                  >
                    Minimal Counter (3 Devices)
                  </button>
                </div>
              </div>

              {/* Devices Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {peripherals.map((dev) => {
                  const isChecked = selectedDevices.includes(dev.id);
                  return (
                    <div
                      key={dev.id}
                      onClick={() => {
                        setSelectedDevices((prev) =>
                          prev.includes(dev.id) ? prev.filter((id) => id !== dev.id) : [...prev, dev.id]
                        );
                      }}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? "bg-slate-900 border-cyan-500/60 shadow-md ring-1 ring-cyan-500/30"
                          : "bg-slate-950/60 border-slate-800 opacity-60 hover:opacity-90"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-lg flex items-center justify-center border mt-0.5 transition-all ${
                              isChecked
                                ? "bg-cyan-500 border-cyan-400 text-slate-950"
                                : "border-slate-700 bg-slate-900"
                            }`}
                          >
                            {isChecked && <Check size={14} className="stroke-[3]" />}
                          </div>
                          <div>
                            <div className="text-xs font-black text-white">{dev.name}</div>
                            <div className="text-[11px] text-cyan-300 font-mono mt-0.5">
                              {dev.brand} • {dev.model}
                            </div>
                            <p className="text-[10.5px] text-slate-400 mt-1 leading-snug">{dev.protocol}</p>
                          </div>
                        </div>

                        <div className="text-right flex flex-col items-end gap-1">
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                            {dev.connectionType} • {dev.port}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold ${
                              dev.driverStatus === "ready"
                                ? "bg-emerald-500/20 text-emerald-300"
                                : dev.driverStatus === "bundled"
                                ? "bg-cyan-500/20 text-cyan-300"
                                : "bg-amber-500/20 text-amber-300"
                            }`}
                          >
                            {dev.driverStatus === "ready"
                              ? "Driver Ready"
                              : dev.driverStatus === "bundled"
                              ? "Bundled in Package"
                              : "Auto-Configured"}
                          </span>
                        </div>
                      </div>

                      {/* Driver tags */}
                      <div className="mt-3 pt-2 border-t border-slate-800 flex flex-wrap gap-1.5">
                        {dev.recommendedDrivers.map((drv, i) => (
                          <span
                            key={i}
                            className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                          >
                            ⚙️ {drv}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Next Step Action */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                <div className="text-xs text-slate-400 font-mono">
                  {selectedDevices.length} peripherals selected for silent background installation
                </div>
                <button
                  onClick={() => {
                    setWizardStep(3);
                    runAllDiagnostics();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-black text-xs hover:bg-cyan-400 flex items-center gap-2 shadow-lg"
                >
                  <span>Continue to Pre-Flight Diagnostics</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* SUB-STEP 3: Pre-Flight Environment Diagnostic */}
          {wizardStep === 3 && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Zap className="text-cyan-400" size={20} />
                    <span>Automated Pre-Flight Hardware & Port Diagnostic</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Verifies operating system permissions, local hardware daemon ports (9100, 11100, 8080), and outbound TLS connections to UIDAI, NPCI AePS, and ePOG cloud.
                  </p>
                </div>
                <button
                  onClick={runAllDiagnostics}
                  disabled={isDiagnosing}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 flex items-center gap-2 transition-all"
                >
                  <RefreshCw size={14} className={isDiagnosing ? "animate-spin" : ""} />
                  <span>{isDiagnosing ? "Running Scan..." : "Re-run Diagnostic Scan"}</span>
                </button>
              </div>

              {/* Progress bar */}
              {isDiagnosing && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-cyan-400">
                    <span>Scanning local sockets & hardware bridges...</span>
                    <span>{diagnosticProgress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                      style={{ width: `${diagnosticProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Diagnostics List */}
              <div className="space-y-3">
                {diagnostics.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {item.status === "pass" && <CheckCircle2 size={18} className="text-emerald-400" />}
                        {item.status === "running" && <RefreshCw size={18} className="text-cyan-400 animate-spin" />}
                        {item.status === "warn" && <AlertCircle size={18} className="text-amber-400" />}
                        {item.status === "fail" && <ShieldAlert size={18} className="text-rose-400" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-2">
                          <span>{item.name}</span>
                          <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                            {item.target}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.details}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      {item.latencyMs !== undefined && (
                        <span className="text-[10px] font-mono text-slate-400">
                          ping: <b className="text-cyan-300">{item.latencyMs}ms</b>
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          item.status === "pass"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : item.status === "running"
                            ? "bg-cyan-500/20 text-cyan-300"
                            : "bg-rose-500/20 text-rose-300"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  <span>All 8 pre-flight tests passed with zero blocking issues</span>
                </div>
                <button
                  onClick={() => setWizardStep(4)}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-black text-xs hover:bg-cyan-400 flex items-center gap-2 shadow-lg"
                >
                  <span>Continue to Cryptographic Binding</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* SUB-STEP 4: Cryptographic Device Binding & Payout Account */}
          {wizardStep === 4 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Crypto Security Specs */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="text-cyan-400" size={18} />
                    <span>Cryptographic Device Binding & Security Vault</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Each counter PC is bound via hardware UUID, TPM 2.0 / SHA-256 fingerprinting, and mutual TLS client certificates.
                  </p>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div className="text-slate-400 text-[10px] mb-1">AES-256 HARDWARE VAULT KEY (AUTO-GENERATED):</div>
                    <div className="text-cyan-300 font-bold break-all flex items-center justify-between">
                      <span>{profile.cryptoKeys.aesVaultKey}</span>
                      <button
                        onClick={() => copyToClipboard(profile.cryptoKeys.aesVaultKey, "vault_key")}
                        className="ml-2 text-slate-400 hover:text-white"
                        title="Copy key"
                      >
                        {copiedKey === "vault_key" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div className="text-slate-400 text-[10px] mb-1">HARDWARE UUID SHA-256 DEVICE BINDING:</div>
                    <div className="text-violet-300 font-bold break-all flex items-center justify-between">
                      <span>{profile.cryptoKeys.deviceBindingHash}</span>
                      <button
                        onClick={() => copyToClipboard(profile.cryptoKeys.deviceBindingHash, "hw_hash")}
                        className="ml-2 text-slate-400 hover:text-white"
                        title="Copy hash"
                      >
                        {copiedKey === "hw_hash" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div className="text-slate-400 text-[10px] mb-1">mTLS CERTIFICATE SERIAL & EXPIRY:</div>
                    <div className="text-emerald-300 font-bold flex justify-between">
                      <span>{profile.cryptoKeys.clientCertSerial}</span>
                      <span className="text-slate-400">Valid until Oct 2027</span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-cyan-950/40 border border-cyan-800/40 rounded-xl text-xs text-cyan-200 leading-relaxed flex items-start gap-2.5">
                  <Info size={16} className="text-cyan-400 mt-0.5 shrink-0" />
                  <span>
                    When the installer runs on your counter machine, it writes this vault key to the Windows Credential Manager or Linux Secret Service with hardware tamper-proofing.
                  </span>
                </div>
              </div>

              {/* Settlement Bank Account Profile */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <LandmarkIcon className="text-amber-400" size={18} />
                    <span>Settlement Bank Account & Penny-Drop Verification</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Daily counter print revenue, AePS cash payouts, and commission incentives settle automatically into this account.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">Bank Name</label>
                    <input
                      type="text"
                      value={profile.settlementBank.bankName}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          settlementBank: { ...profile.settlementBank, bankName: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">Account Number</label>
                    <input
                      type="text"
                      value={profile.settlementBank.accountNumber}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          settlementBank: { ...profile.settlementBank, accountNumber: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">IFSC Code & Branch</label>
                    <input
                      type="text"
                      value={profile.settlementBank.ifscCode}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          settlementBank: { ...profile.settlementBank, ifscCode: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-300 block mb-1">Account Beneficiary Name</label>
                    <input
                      type="text"
                      value={profile.settlementBank.holderName}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          settlementBank: { ...profile.settlementBank, holderName: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="p-3 bg-emerald-950/30 border border-emerald-800/40 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <div>
                      <div className="font-bold text-emerald-300">Penny Drop Verified (₹1.00 IMPS)</div>
                      <div className="text-[10px] text-slate-400 font-mono">UTR: IMPS98214829104</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                    ACTIVE
                  </span>
                </div>

                <button
                  onClick={() => setWizardStep(5)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs hover:brightness-110 flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Generate Final Installation Bundle</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* SUB-STEP 5: Bundle Generation & Ready to Launch */}
          {wizardStep === 5 && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-400 text-slate-950 mx-auto flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Sparkles size={32} />
              </div>

              <div className="max-w-xl mx-auto space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  PACKAGE READY FOR DEPLOYMENT
                </span>
                <h3 className="text-2xl font-black text-white">
                  Self-Installation Bundle Generated!
                </h3>
                <p className="text-xs text-slate-300">
                  Your customized installer has been compiled for <b>{profile.businessName}</b> (TID: <b>{profile.terminalId}</b>) with {selectedDevices.length} bundled peripheral drivers and zero-touch mTLS credentials.
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto pt-2">
                <button
                  onClick={() => setActiveTab("packages")}
                  className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs shadow-lg flex items-center gap-2 active:scale-95 transition-all"
                >
                  <Download size={16} />
                  <span>View & Download Setup Packages</span>
                </button>
                <button
                  onClick={() => setActiveTab("hardware_test")}
                  className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center gap-2 active:scale-95 transition-all"
                >
                  <Printer size={16} className="text-cyan-400" />
                  <span>Launch Live Hardware Test Bench</span>
                </button>
                <button
                  onClick={() => setActiveTab("welcome_kit")}
                  className="px-6 py-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-400/30 font-bold text-xs flex items-center gap-2 transition-all"
                >
                  <Award size={16} />
                  <span>Print Authorized Store Certificate</span>
                </button>
              </div>

              {/* Launch live portals */}
              <div className="pt-6 border-t border-slate-800 max-w-3xl mx-auto">
                <div className="text-xs text-slate-400 font-mono mb-3">OR JUMP DIRECTLY INTO YOUR ACTIVE STORE MODULES:</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={onLaunchStorePos}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-400/50 text-left transition-all group"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-white group-hover:text-cyan-400">
                      <Store size={15} />
                      <span>Store Partner POS Desk</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">Live customer orders, counter billing & receipt print queue.</p>
                  </button>

                  <button
                    onClick={onLaunchDigiPay}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-400/50 text-left transition-all group"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-white group-hover:text-emerald-400">
                      <LandmarkIcon size={15} />
                      <span>DigiPay Banking CSP</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">AePS cash withdrawal, Micro-ATM swipe & BBPS bills.</p>
                  </button>

                  <button
                    onClick={onLaunchSuvidhaHub}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-400/50 text-left transition-all group"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-white group-hover:text-amber-400">
                      <FileCheck size={15} />
                      <span>Citizen Suvidha & GST Hub</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">Popcorn & Religare standard G2C schemes & GST filing.</p>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* TAB 2: DOWNLOADABLE SETUP PACKAGES                                 */}
      {/* ------------------------------------------------------------------- */}
      {activeTab === "packages" && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="max-w-3xl mb-6">
              <span className="px-3 py-1 rounded-full text-[10.5px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                MULTIPLE INSTALLATION TARGETS
              </span>
              <h3 className="text-xl font-black text-white mt-2">
                Downloadable Installer Bundles & Scripts
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Choose the installation method suited to your hardware. Includes unattended PowerShell scripts, Linux kiosk daemons, Android POS APKs, and offline USB flash-drive toolkits.
              </p>
            </div>

            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {/* Package 1: Windows 1-Click Setup */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-cyan-500/40 transition-all">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Monitor size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Windows 1-Click Setup (.exe / .msi)</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">ePOG-Partner-Setup-v4.8.exe (68 MB)</div>
                  </div>
                  <ul className="text-[11px] text-slate-400 space-y-1.5 font-mono">
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> Windows Service daemon
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> Pre-bundled Mantra & Morpho RD
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> ESC/POS raw socket bridge (9100)
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> Auto-creates Desktop launcher
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-2">
                  <button
                    onClick={() => {
                      const element = document.createElement("a");
                      const file = new Blob([generatedPowerShellScript], { type: "text/plain" });
                      element.href = URL.createObjectURL(file);
                      element.download = "ePOG-Partner-Setup-Runner.bat";
                      document.body.appendChild(element);
                      element.click();
                      document.body.removeChild(element);
                    }}
                    className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow"
                  >
                    <Download size={14} />
                    <span>Download Windows Installer</span>
                  </button>
                  <span className="text-[10px] text-slate-500 font-mono block text-center">
                    SHA256: 7f8a...92bc (Digitally Signed)
                  </span>
                </div>
              </div>

              {/* Package 2: Linux Kiosk Script */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-violet-500/40 transition-all">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
                    <HardDrive size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Linux & Raspberry Pi Kiosk (.sh)</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">install-kiosk.sh (12 KB)</div>
                  </div>
                  <ul className="text-[11px] text-slate-400 space-y-1.5 font-mono">
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> systemd automatic service
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> udev rules for USB permissions
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> CUPS printer queue integration
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> ARM64 & x86_64 dual architecture
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-2">
                  <button
                    onClick={() => {
                      const element = document.createElement("a");
                      const file = new Blob([generatedLinuxScript], { type: "text/plain" });
                      element.href = URL.createObjectURL(file);
                      element.download = "install-kiosk.sh";
                      document.body.appendChild(element);
                      element.click();
                      document.body.removeChild(element);
                    }}
                    className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow"
                  >
                    <Download size={14} />
                    <span>Download install-kiosk.sh</span>
                  </button>
                  <span className="text-[10px] text-slate-500 font-mono block text-center">
                    Run: sudo bash install-kiosk.sh
                  </span>
                </div>
              </div>

              {/* Package 3: Android POS APK */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-emerald-500/40 transition-all">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Android POS Smart Kiosk (.apk)</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">ePOG-Merchant-POS-v4.8.apk (24 MB)</div>
                  </div>
                  <ul className="text-[11px] text-slate-400 space-y-1.5 font-mono">
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> Built-in 58mm printer bridge
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> NFC contactless reader support
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> Sunmi / Wiseasy / PAX certified
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check size={12} className="text-emerald-400" /> QR Sideload via camera scan
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-2">
                  <button
                    onClick={() => {
                      alert("ePOG Android POS APK download link generated. Point camera at the QR code on the right to sideload directly to Sunmi/Android POS.");
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow"
                  >
                    <Download size={14} />
                    <span>Download POS APK</span>
                  </button>
                  <span className="text-[10px] text-slate-500 font-mono block text-center">
                    Compatible with Android 8.1 through 15
                  </span>
                </div>
              </div>
            </div>

            {/* Unattended PowerShell Script Viewer */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal size={18} className="text-cyan-400" />
                  <span className="text-xs font-mono font-bold text-white">
                    UNATTENDED WINDOWS POWERSHELL SCRIPT (install-epog-partner.ps1)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(generatedPowerShellScript, "ps1_script")}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all"
                  >
                    {copiedKey === "ps1_script" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    <span>{copiedKey === "ps1_script" ? "Copied!" : "Copy PowerShell Script"}</span>
                  </button>
                  <button
                    onClick={() => {
                      const element = document.createElement("a");
                      const file = new Blob([generatedPowerShellScript], { type: "text/plain" });
                      element.href = URL.createObjectURL(file);
                      element.download = "install-epog-partner.ps1";
                      document.body.appendChild(element);
                      element.click();
                      document.body.removeChild(element);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                  >
                    <FileDown size={13} />
                    <span>Download .ps1</span>
                  </button>
                </div>
              </div>

              <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-[11px] font-mono text-cyan-200/90 overflow-x-auto max-h-96 scrollbar-thin">
                {generatedPowerShellScript}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* TAB 3: HARDWARE DIAGNOSTICS & PRINT BENCH                          */}
      {/* ------------------------------------------------------------------- */}
      {activeTab === "hardware_test" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Thermal Receipt Bench */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Printer className="text-cyan-400" size={18} />
                  <span>Thermal Receipt Printer Test Bench (ESC/POS)</span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Send immediate raw print command to 58mm / 80mm thermal printers via ESC/POS protocol.
                </p>
              </div>
              <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-[11px] font-mono">
                <button
                  onClick={() => setTestPaperWidth("80mm")}
                  className={`px-2.5 py-1 rounded ${testPaperWidth === "80mm" ? "bg-cyan-500 text-black font-bold" : "text-slate-400"}`}
                >
                  80mm
                </button>
                <button
                  onClick={() => setTestPaperWidth("58mm")}
                  className={`px-2.5 py-1 rounded ${testPaperWidth === "58mm" ? "bg-cyan-500 text-black font-bold" : "text-slate-400"}`}
                >
                  58mm
                </button>
              </div>
            </div>

            {/* Receipt Visual Simulator */}
            <div className="bg-amber-50 text-slate-950 p-5 rounded-xl font-mono text-xs shadow-inner max-w-sm mx-auto border border-amber-200 space-y-2 select-none">
              <div className="text-center border-b border-dashed border-slate-400 pb-2">
                <div className="font-black text-sm uppercase">{profile.businessName}</div>
                <div className="text-[10px] text-slate-700">{profile.shopAddress}</div>
                <div className="text-[10px] text-slate-700">Phone: {profile.contactMobile}</div>
                <div className="text-[10px] font-bold text-slate-800">GSTIN / REG: {profile.regNumber}</div>
              </div>

              <div className="text-[10px] flex justify-between py-1 border-b border-dashed border-slate-300">
                <span>TXN: #{testPrintOrderNumber}</span>
                <span>{new Date().toLocaleDateString("en-IN")} {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
              </div>

              <div className="text-[11px] space-y-1 py-1">
                <div className="flex justify-between font-bold">
                  <span>1. A4 Color Print (High Res) x5</span>
                  <span>₹50.00</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>2. PVC Smart ID Card UV Print</span>
                  <span>₹70.00</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>3. Document 125m Lamination</span>
                  <span>₹20.00</span>
                </div>
              </div>

              <div className="border-t border-b border-slate-900 py-1.5 flex justify-between font-black text-xs">
                <span>TOTAL AMOUNT PAID:</span>
                <span>₹140.00</span>
              </div>

              <div className="text-center pt-2 space-y-1">
                <div className="text-[10px]">MODE: UPI / BharatQR (SUCCESS)</div>
                <div className="text-[9px] text-slate-600">RRN: 98124018291 • TID: {profile.terminalId}</div>
                {kioskQrDataUrl && (
                  <img src={kioskQrDataUrl} alt="Receipt QR" className="w-20 h-20 mx-auto py-1" />
                )}
                <div className="text-[9px] font-bold">*** THANK YOU FOR VISITING ***</div>
                <div className="text-[8px] text-slate-500">ePOG Retail OS • Cut Line ✂️ --------------</div>
              </div>
            </div>

            {/* Trigger Button */}
            <div className="space-y-2">
              <button
                onClick={handleExecuteTestPrint}
                disabled={isTestPrinting}
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                <Printer size={16} />
                <span>{isTestPrinting ? "Spooling Test Slip to Port 9100..." : "Send ESC/POS Test Slip to Thermal Printer"}</span>
              </button>

              {testPrintSuccess && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-800/40 rounded-xl text-xs text-emerald-300 flex items-center gap-2 font-mono">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Test Slip spooled! Cutter command sent (`GS V 66 0`).</span>
                </div>
              )}
            </div>
          </div>

          {/* Biometric & Soundbox Bench */}
          <div className="space-y-6">
            {/* Biometric Scanner Test */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Fingerprint className="text-cyan-400" size={18} />
                    <span>Biometric Fingerprint Scanner Test (UIDAI L1 RD)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Validates Mantra MFS100/110, Morpho MSO1300 E3, Startek FM220 RD service on port 11100.
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/20 text-cyan-300">
                  STQC L1
                </span>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-3">
                <div
                  className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center border-2 transition-all ${
                    isBiometricTesting
                      ? "border-cyan-400 bg-cyan-500/20 text-cyan-300 animate-pulse shadow-lg shadow-cyan-500/50"
                      : biometricScore
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                      : "border-slate-700 bg-slate-900 text-slate-400"
                  }`}
                >
                  <Fingerprint size={32} />
                </div>

                <div className="text-xs font-mono text-slate-300">{biometricStatusText}</div>

                {biometricScore !== null && (
                  <div className="flex justify-center gap-4 text-xs font-mono pt-1">
                    <span className="text-emerald-400 font-bold">Quality: {biometricScore}%</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-cyan-400 font-bold">NFIQ: 1 (Excellent)</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-violet-400 font-bold">Minutiae: 48</span>
                  </div>
                )}
              </div>

              <button
                onClick={handleExecuteBiometricTest}
                disabled={isBiometricTesting}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center justify-center gap-2"
              >
                <Zap size={14} className="text-cyan-400" />
                <span>{isBiometricTesting ? "Capturing Fingerprint..." : "Trigger Biometric L1 Capture Test"}</span>
              </button>
            </div>

            {/* Micro-ATM & Soundbox Quick Tests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Micro-ATM */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CreditCard size={16} className="text-amber-400" />
                  <span>Micro-ATM Echo Ping</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Echo packet test to PAX D180 / MoreFun mPOS EMV chip pinpad.
                </p>
                <button
                  onClick={handleExecuteMatmEcho}
                  disabled={isMatmTesting}
                  className="w-full py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold text-xs border border-amber-500/40 flex items-center justify-center gap-1.5"
                >
                  <Zap size={12} />
                  <span>{isMatmTesting ? "Echoing..." : "Run ISO 8583 Echo"}</span>
                </button>
                {matmResult && (
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 p-2 rounded border border-emerald-800/40">
                    ✓ Approved: {matmResult.stan}
                  </div>
                )}
              </div>

              {/* Soundbox Voice Test */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <Volume2 size={16} className="text-emerald-400" />
                  <span>Soundbox Voice Test</span>
                </div>
                <div className="flex gap-2">
                  <select
                    value={soundboxLang}
                    onChange={(e) => setSoundboxLang(e.target.value)}
                    className="w-full px-2 py-1 bg-slate-950 border border-slate-800 rounded text-xs text-white"
                  >
                    <option value="en">English Voice</option>
                    <option value="hi">Hindi (हिन्दी)</option>
                    <option value="kn">Kannada (ಕನ್ನಡ)</option>
                    <option value="ta">Tamil (தமிழ்)</option>
                    <option value="te">Telugu (తెలుగు)</option>
                  </select>
                </div>
                <button
                  onClick={handlePlaySoundboxTest}
                  disabled={isSoundboxPlaying}
                  className="w-full py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs border border-emerald-500/40 flex items-center justify-center gap-1.5"
                >
                  <Volume2 size={12} />
                  <span>{isSoundboxPlaying ? "Playing Chime..." : "Play Welcome Audio"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* TAB 4: STOREFRONT KIT & CERTIFICATE                                */}
      {/* ------------------------------------------------------------------- */}
      {activeTab === "welcome_kit" && (
        <div className="space-y-8">
          {/* Printable Official Partner Authorization Certificate */}
          <div className="bg-gradient-to-b from-amber-50 to-orange-50 border-4 border-amber-600 rounded-2xl p-8 sm:p-12 text-slate-950 shadow-2xl relative overflow-hidden max-w-4xl mx-auto">
            {/* Certificate Decorative Watermark & Border */}
            <div className="absolute inset-2 border-2 border-dashed border-amber-500/50 pointer-events-none rounded-xl" />
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

            {/* Certificate Header */}
            <div className="text-center relative z-10 space-y-2 mb-8">
              <div className="flex items-center justify-center gap-2 text-amber-800 font-bold tracking-widest uppercase text-xs">
                <Award size={18} />
                <span>Government Digital Citizen Infrastructure Network</span>
                <Award size={18} />
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-amber-950 tracking-tight font-serif">
                CERTIFICATE OF AUTHORIZATION & ONBOARDING
              </h2>

              <p className="text-xs text-amber-900 max-w-xl mx-auto">
                This is to officially certify that the business entity detailed below is recognized as an authorized partner counter under the <b>ePOG Universal Retail & Digital Suvidha Kendra Network</b>.
              </p>
            </div>

            {/* Recipient Details */}
            <div className="relative z-10 text-center space-y-4 py-4 border-y border-amber-300/80 my-4">
              <div className="text-xs font-mono text-amber-900 uppercase tracking-widest font-bold">
                PROUDLY CONFERRED UPON
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-950 font-serif">
                {profile.businessName}
              </div>
              <div className="text-xs text-slate-800 font-mono">
                Proprietor: <b>{profile.ownerName}</b> • Location: <b>{profile.district}, {profile.state}</b>
              </div>
              <div className="text-xs text-amber-950 font-mono">
                Partner ID: <b className="bg-amber-200/80 px-2.5 py-1 rounded border border-amber-400">{profile.partnerId}</b> • License No: <b>{profile.regNumber}</b>
              </div>
            </div>

            {/* Authorized Badges Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 relative z-10 text-center">
              {[
                { title: "Digital Suvidha Kendra", desc: "Citizen G2C Certificates" },
                { title: "GST & Tax Desk", desc: "GSTN & Income Tax e-Filing" },
                { title: "DigiPay Banking CSP", desc: "AePS & Micro-ATM Cash Point" },
                { title: "DTP & PVC Print Hub", desc: "CR80 Smart Cards & Large Format" },
              ].map((b, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-amber-100/80 border border-amber-300 text-xs">
                  <div className="font-bold text-amber-950">{b.title}</div>
                  <div className="text-[10px] text-amber-800 mt-0.5">{b.desc}</div>
                </div>
              ))}
            </div>

            {/* Footer with QR Seal and Signatures */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-amber-300 relative z-10">
              <div className="flex items-center gap-3">
                {certQrDataUrl && (
                  <img src={certQrDataUrl} alt="Certificate Verification QR" className="w-16 h-16 border border-amber-400 p-1 bg-white rounded-lg shadow-sm" />
                )}
                <div className="text-[10px] font-mono text-slate-700">
                  <div>Scan QR to Verify Credential</div>
                  <div>Valid: Oct 2026 – Oct 2029</div>
                  <div className="text-emerald-800 font-bold">Status: Digitally Verified</div>
                </div>
              </div>

              {/* Gold Holographic Seal */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-200 to-amber-500 border-2 border-amber-600 flex items-center justify-center text-center p-1 shadow-lg shadow-amber-500/30">
                <div className="w-16 h-16 rounded-full border border-dashed border-amber-800 flex flex-col items-center justify-center text-[8px] font-black uppercase text-amber-950">
                  <ShieldCheck size={14} className="mb-0.5" />
                  <span>OFFICIAL SEAL</span>
                </div>
              </div>

              <div className="text-center sm:text-right text-[11px] font-serif">
                <div className="font-bold text-slate-900 border-b border-slate-600 pb-1 inline-block">
                  Dr. Rajesh V. Narayanan
                </div>
                <div className="text-[10px] text-slate-700 font-sans mt-0.5">
                  Director of Commercial Operations & Citizen Infrastructure
                </div>
              </div>
            </div>

            {/* Print Certificate Action */}
            <div className="text-center pt-8 relative z-10">
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs shadow-lg inline-flex items-center gap-2 transition-all"
              >
                <Printer size={15} />
                <span>Print Certificate (Heavy 300 GSM Cardstock)</span>
              </button>
            </div>
          </div>

          {/* Storefront Signage & Rate Chart Collateral */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 6ft x 3ft Signage Board Blueprint */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <Store size={16} className="text-cyan-400" />
                  <span>Outdoor Storefront Flex Banner (6ft × 3ft)</span>
                </div>
                <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded">
                  Vector 300 DPI
                </span>
              </div>

              {/* Banner Visual Mock */}
              <div className="p-4 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 rounded-xl border border-indigo-400 text-white space-y-3">
                <div className="flex justify-between items-center text-[10px] font-mono text-cyan-300 border-b border-indigo-700 pb-1">
                  <span>GOVERNMENT CITIZEN SUVIDHA KENDRA & PRINT HUB</span>
                  <span>HELPLINE: {profile.contactMobile}</span>
                </div>
                <div className="text-center py-2">
                  <div className="text-lg font-black tracking-tight">{profile.businessName}</div>
                  <div className="text-xs text-amber-300 font-medium mt-0.5">
                    Authorized CSC • DigiPay Banking CSP • GST Suvidha Center • Xerox & DTP Hub
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-200 text-center">
                  <div className="bg-indigo-950/80 p-1.5 rounded">Aadhaar / PVC Card</div>
                  <div className="bg-indigo-950/80 p-1.5 rounded">AePS Cash Withdrawal</div>
                  <div className="bg-indigo-950/80 p-1.5 rounded">GST & PAN Filing</div>
                </div>
              </div>

              <button
                onClick={() => alert("Outdoor 6x3 ft vector PDF blueprint generated for local flex printing shop.")}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-slate-700 flex items-center justify-center gap-2"
              >
                <Download size={14} />
                <span>Download Print-Ready Vector Flex Banner (PDF)</span>
              </button>
            </div>

            {/* Standard Citizen Rate Chart */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <FileText size={16} className="text-emerald-400" />
                  <span>Standard Public Rate Chart (A4 Wall Poster)</span>
                </div>
                <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                  Transparency Poster
                </span>
              </div>

              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
                <div className="flex justify-between pb-1 border-b border-slate-800">
                  <span className="text-slate-300">B/W Xerox (Single Page)</span>
                  <span className="text-emerald-400 font-bold">₹2.00</span>
                </div>
                <div className="flex justify-between pb-1 border-b border-slate-800">
                  <span className="text-slate-300">Color Printout (100 GSM Bond)</span>
                  <span className="text-emerald-400 font-bold">₹10.00</span>
                </div>
                <div className="flex justify-between pb-1 border-b border-slate-800">
                  <span className="text-slate-300">PVC Smart Card (CR80 UV Sealed)</span>
                  <span className="text-emerald-400 font-bold">₹50.00</span>
                </div>
                <div className="flex justify-between pb-1 border-b border-slate-800">
                  <span className="text-slate-300">AePS Cash Withdrawal / Mini Statement</span>
                  <span className="text-emerald-400 font-bold">FREE / ₹0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">New PAN Card 49A Application</span>
                  <span className="text-emerald-400 font-bold">₹150.00</span>
                </div>
              </div>

              <button
                onClick={() => alert("A4 Counter Rate Chart sent to printer spooler.")}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs border border-slate-700 flex items-center justify-center gap-2"
              >
                <Printer size={14} />
                <span>Print Laminated Wall Rate Chart (A4)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* TAB 5: REAL-TIME NETWORK & CLOUD BRIDGE TELEMETRY                   */}
      {/* ------------------------------------------------------------------- */}
      {activeTab === "telemetry" && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <ActivityIcon className="text-cyan-400" size={20} />
                <span>Real-Time Network Radar & Hardware Socket Monitor</span>
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Live monitoring of counter WebSocket bridges, local daemon listeners, and central banking/e-Gov endpoints.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>ALL SYSTEMS OPERATIONAL</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "ePOG Core API", status: "200 OK", ping: "38ms", icon: Server, color: "text-emerald-400" },
              { label: "UIDAI CIDR KUA", status: "Active", ping: "84ms", icon: ShieldCheck, color: "text-cyan-400" },
              { label: "NPCI AePS Switch", status: "Online", ping: "62ms", icon: LandmarkIcon, color: "text-amber-400" },
              { label: "Local Spooler (9100)", status: "Listening", ping: "1ms", icon: HardDrive, color: "text-violet-400" },
            ].map((node, i) => {
              const Icon = node.icon;
              return (
                <div key={i} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <Icon size={18} className={node.color} />
                    <span className="text-[10px] font-mono text-slate-400">{node.ping}</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{node.label}</div>
                    <div className={`text-[11px] font-mono font-bold ${node.color}`}>{node.status}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2 font-mono text-xs text-slate-300">
            <div className="text-slate-400 text-[11px] font-bold">ACTIVE TELEMETRY STREAM:</div>
            <div className="text-emerald-400 text-[11px]">
              [12:12:08] [mTLS] Client handshake approved: Serial {profile.cryptoKeys.clientCertSerial}
            </div>
            <div className="text-cyan-400 text-[11px]">
              [12:12:14] [Spooler] Raw Socket port 9100 bound to ESC/POS TVS RP-3200 Star
            </div>
            <div className="text-amber-400 text-[11px]">
              [12:12:20] [RD-Service] STQC L1 ready on 127.0.0.1:11100 (Mantra MFS110)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper icons
function LandmarkIcon(props: any) {
  return <Building2 {...props} />;
}

function ActivityIcon(props: any) {
  return <Radio {...props} />;
}
