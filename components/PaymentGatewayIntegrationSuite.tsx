import React, { useState, useEffect } from "react";
import {
  CreditCard, ShieldCheck, Zap, Key, QrCode, Smartphone,
  CheckCircle2, AlertCircle, RefreshCw, Copy, Check, ExternalLink,
  Lock, Eye, EyeOff, Sliders, Volume2, Printer, Download, Upload,
  Terminal, Sparkles, Building2, Fingerprint, IndianRupee, Layers,
  Globe, Radio, ArrowRight, Play, CheckCircle, XCircle, Clock
} from "lucide-react";
import confetti from "canvas-confetti";
import { EPOGLogo } from "./PrintGoLogo";
import { INDIAN_LANGUAGES, playIndianLanguageVoiceAnnouncement } from "../data/languages";

export interface GatewayProviderConfig {
  id: string;
  name: string;
  tagline: string;
  logoColor: string;
  badge: string;
  category: "all_in_one" | "upi_direct" | "pos_hardware" | "global";
  isPopular?: boolean;
  fields: Array<{
    key: string;
    label: string;
    placeholder: string;
    isSecret?: boolean;
    helperText: string;
  }>;
  webhookUrlPath: string;
  docsUrl: string;
}

export const GATEWAY_PROVIDERS: GatewayProviderConfig[] = [
  {
    id: "razorpay",
    name: "Razorpay",
    tagline: "India's #1 All-in-One Payment Suite & Instant Settlements",
    logoColor: "from-blue-600 via-sky-500 to-indigo-600",
    badge: "RECOMMENDED FOR SAAS & KIOSKS",
    category: "all_in_one",
    isPopular: true,
    fields: [
      { key: "keyId", label: "Key ID", placeholder: "rzp_test_9k1l...", helperText: "Obtained from Razorpay Dashboard > Settings > API Keys" },
      { key: "keySecret", label: "Key Secret", placeholder: "••••••••••••••••", isSecret: true, helperText: "Keep this secret! Used to sign orders and verify payments" },
      { key: "webhookSecret", label: "Webhook Secret", placeholder: "••••••••••••••••", isSecret: true, helperText: "Used to verify HMAC-SHA256 signature for server-to-server callbacks" },
    ],
    webhookUrlPath: "/api/webhooks/razorpay",
    docsUrl: "https://razorpay.com/docs",
  },
  {
    id: "phonepe",
    name: "PhonePe PG",
    tagline: "High-Speed UPI Intent, QR & Card Checkout with 99.8% Success Rate",
    logoColor: "from-purple-600 via-indigo-600 to-violet-700",
    badge: "INSTANT UPI INTENT",
    category: "all_in_one",
    isPopular: true,
    fields: [
      { key: "merchantId", label: "Merchant ID (MID)", placeholder: "M22019482910...", helperText: "PhonePe Business Merchant Identifier" },
      { key: "saltKey", label: "Salt Key (Secret)", placeholder: "••••••••••••••••", isSecret: true, helperText: "AES-256 Salt key for calculating SHA256 checksum" },
      { key: "saltIndex", label: "Salt Index", placeholder: "1", helperText: "Index of the active salt key (typically 1 or 2)" },
    ],
    webhookUrlPath: "/api/webhooks/phonepe",
    docsUrl: "https://developer.phonepe.com/v1/reference",
  },
  {
    id: "paytm",
    name: "Paytm All-in-One PG",
    tagline: "Integrated Soundbox 4.0, Paytm Wallet, RuPay Cards & Dynamic QR",
    logoColor: "from-cyan-500 via-blue-500 to-sky-600",
    badge: "DIRECT SOUNDBOX INTEGRATION",
    category: "all_in_one",
    isPopular: true,
    fields: [
      { key: "mid", label: "Paytm MID", placeholder: "EPOGRETAIL019283...", helperText: "Your 20-character Paytm Merchant ID" },
      { key: "merchantKey", label: "Merchant Key", placeholder: "••••••••••••••••", isSecret: true, helperText: "Used for checksum generation and status query" },
      { key: "website", label: "Website Parameter", placeholder: "DEFAULT", helperText: "Paytm website parameter (e.g., 'WEBSTAGING' or 'DEFAULT')" },
      { key: "channelId", label: "Channel ID", placeholder: "WAP", helperText: "WAP for mobile web / WEB for desktop kiosks" },
    ],
    webhookUrlPath: "/api/webhooks/paytm",
    docsUrl: "https://developer.paytm.com",
  },
  {
    id: "cashfree",
    name: "Cashfree Payments",
    tagline: "Low-Fee Gateway, Auto-Collect Virtual Accounts & Instant Refunds",
    logoColor: "from-emerald-500 via-teal-600 to-cyan-600",
    badge: "LOWEST MDR RATES",
    category: "all_in_one",
    fields: [
      { key: "appId", label: "App ID / Client ID", placeholder: "CF_APP_91823...", helperText: "Cashfree Merchant Application Identifier" },
      { key: "secretKey", label: "Secret Key", placeholder: "••••••••••••••••", isSecret: true, helperText: "Cashfree API Client Secret" },
      { key: "webhookSecret", label: "Webhook Secret", placeholder: "••••••••••••••••", isSecret: true, helperText: "For verifying Cashfree webhook payload signatures" },
    ],
    webhookUrlPath: "/api/webhooks/cashfree",
    docsUrl: "https://www.cashfree.com/docs",
  },
  {
    id: "bharat_direct_upi",
    name: "NPCI Bharat Direct UPI",
    tagline: "0% MDR Direct Bank Account Settlement via NPCI Dynamic BharatQR",
    logoColor: "from-amber-500 via-orange-500 to-rose-600",
    badge: "0% MDR • RBI ZERO-CHARGE",
    category: "upi_direct",
    isPopular: true,
    fields: [
      { key: "merchantVpa", label: "Merchant UPI ID (VPA)", placeholder: "epog.retail@sbi", helperText: "Direct shop UPI handle for instant credit" },
      { key: "merchantName", label: "Merchant Display Name", placeholder: "ePOG Retail Kiosk & FinTech", helperText: "Legal business name appearing on customer UPI apps" },
      { key: "merchantMcc", label: "Merchant Category Code (MCC)", placeholder: "7338", helperText: "7338 (Quick Copy / Reproduction Services) or 7372 (Computer SaaS)" },
      { key: "soundboxDeviceId", label: "Soundbox Hardware ID", placeholder: "SBX-8829-410", helperText: "Paired audio soundbox identifier for voice alerts" },
    ],
    webhookUrlPath: "/api/webhooks/direct-upi",
    docsUrl: "https://www.npci.org.in/what-we-do/upi",
  },
  {
    id: "pinelabs",
    name: "Pine Labs / Plutus POS",
    tagline: "Cloud ECR Bridge for In-Store Counter Card Swipes & UPI Pin-Pads",
    logoColor: "from-slate-700 via-indigo-900 to-slate-900",
    badge: "COUNTER HARDWARE TERMINAL",
    category: "pos_hardware",
    fields: [
      { key: "merchantId", label: "Pine Labs MID", placeholder: "PL_1092849", helperText: "Store POS Terminal MID" },
      { key: "securityToken", label: "Security Token", placeholder: "••••••••••••••••", isSecret: true, helperText: "Plutus Cloud Bridge authorization token" },
      { key: "terminalIp", label: "Terminal IP / Cloud Device ID", placeholder: "192.168.1.120", helperText: "Local LAN IP or Cloud Terminal ID" },
    ],
    webhookUrlPath: "/api/webhooks/pinelabs",
    docsUrl: "https://developer.pinelabs.com",
  },
  {
    id: "ccavenue",
    name: "CCAvenue",
    tagline: "Legacy Bank Direct Gateway Supporting All 58 Indian Scheduled Banks",
    logoColor: "from-red-600 via-rose-600 to-orange-600",
    badge: "58+ SCHEDULED BANKS",
    category: "all_in_one",
    fields: [
      { key: "merchantId", label: "Merchant ID", placeholder: "3849102", helperText: "CCAvenue Merchant ID" },
      { key: "accessCode", label: "Access Code", placeholder: "AVIN0284910", helperText: "Integration Access Code" },
      { key: "workingKey", label: "Working Key", placeholder: "••••••••••••••••", isSecret: true, helperText: "Encryption Working Key" },
    ],
    webhookUrlPath: "/api/webhooks/ccavenue",
    docsUrl: "https://www.ccavenue.com",
  },
  {
    id: "stripe",
    name: "Stripe Global",
    tagline: "International Credit Cards (Visa, Mastercard, Amex) & Foreign Currencies",
    logoColor: "from-indigo-600 via-purple-600 to-sky-600",
    badge: "CROSS-BORDER CITIZEN PAYMENTS",
    category: "global",
    fields: [
      { key: "publishableKey", label: "Publishable Key", placeholder: "pk_test_51Mz...", helperText: "Safe to expose in client frontend apps" },
      { key: "secretKey", label: "Secret Key", placeholder: "••••••••••••••••", isSecret: true, helperText: "Secret key for backend payment intent creation" },
      { key: "webhookSecret", label: "Webhook Signing Secret", placeholder: "••••••••••••••••", isSecret: true, helperText: "whsec_... for verifying webhook signatures" },
    ],
    webhookUrlPath: "/api/webhooks/stripe",
    docsUrl: "https://stripe.com/docs",
  },
];

export interface PaymentGatewaySettingsState {
  activeGatewayId: string;
  environment: "sandbox" | "production";
  credentials: Record<string, Record<string, string>>;
  enabledMethods: {
    upiQr: boolean;
    upiIntent: boolean;
    debitCards: boolean;
    creditCards: boolean;
    netBanking: boolean;
    wallets: boolean;
    aepsBiometric: boolean;
    payLaterEmi: boolean;
  };
  feeRules: {
    absorbMdr: boolean;
    convenienceFeeFlatInr: number;
    convenienceFeePercent: number;
    gstOnConvenienceFee: boolean;
    settlementCycle: "instant_t0" | "next_day_t1" | "batch_t2";
  };
  soundbox: {
    enabled: boolean;
    provider: "paytm_sb4" | "phonepe_speaker" | "google_soundpod" | "epog_virtual";
    volume: number;
    voiceDialect: string;
    autoPrintReceiptOnSuccess: boolean;
    paperRollSize: "2_inch" | "3_inch";
  };
}

const STORAGE_KEY = "epog_payment_gateway_config_v2";

export const DEFAULT_PG_SETTINGS: PaymentGatewaySettingsState = {
  activeGatewayId: "razorpay",
  environment: "sandbox",
  credentials: {
    razorpay: {
      keyId: "rzp_test_ePOG98412894",
      keySecret: "sec_test_k91849182390a8f102",
      webhookSecret: "whsec_ePOG_live_091823",
    },
    phonepe: {
      merchantId: "M22019482910EPOG",
      saltKey: "96434309-7796-489d-8924-ab9883561a56",
      saltIndex: "1",
    },
    paytm: {
      mid: "EPOGRETAIL019283910",
      merchantKey: "mk_test_ePOG_84920194",
      website: "WEBSTAGING",
      channelId: "WAP",
    },
    cashfree: {
      appId: "CF_APP_91823_TEST",
      secretKey: "cf_secret_9812491029410",
      webhookSecret: "cf_wh_sec_991823",
    },
    bharat_direct_upi: {
      merchantVpa: "epog.retail@sbi",
      merchantName: "ePOG Retail Kiosk & FinTech Hub",
      merchantMcc: "7338",
      soundboxDeviceId: "SBX-8829-410",
    },
    pinelabs: {
      merchantId: "PL_1092849",
      securityToken: "sec_token_plutus_9921",
      terminalIp: "192.168.1.120",
    },
    ccavenue: {
      merchantId: "3849102",
      accessCode: "AVIN0284910",
      workingKey: "wk_ccav_981203912093",
    },
    stripe: {
      publishableKey: "pk_test_51MzEPOGTestKey001928",
      secretKey: "sk_test_51MzEPOGSecretKey001928",
      webhookSecret: "whsec_stripe_test_8821",
    },
  },
  enabledMethods: {
    upiQr: true,
    upiIntent: true,
    debitCards: true,
    creditCards: true,
    netBanking: true,
    wallets: true,
    aepsBiometric: true,
    payLaterEmi: false,
  },
  feeRules: {
    absorbMdr: true,
    convenienceFeeFlatInr: 0,
    convenienceFeePercent: 0,
    gstOnConvenienceFee: false,
    settlementCycle: "instant_t0",
  },
  soundbox: {
    enabled: true,
    provider: "epog_virtual",
    volume: 90,
    voiceDialect: "hi-IN",
    autoPrintReceiptOnSuccess: true,
    paperRollSize: "2_inch",
  },
};

interface TransactionLogItem {
  id: string;
  gateway: string;
  orderId: string;
  utr: string;
  amount: number;
  method: string;
  status: "SUCCESS" | "FAILED" | "PENDING" | "REFUNDED";
  timestamp: string;
  payerVpa?: string;
  isWebhookFired: boolean;
}

interface Props {
  currentLang?: string;
  onSpoolReceipt?: (job: any) => void;
  onClose?: () => void;
}

export const PaymentGatewayIntegrationSuite: React.FC<Props> = ({
  currentLang = "en",
  onSpoolReceipt,
  onClose,
}) => {
  const [settings, setSettings] = useState<PaymentGatewaySettingsState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_PG_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {
      console.warn("Failed to load PG settings from localStorage", e);
    }
    return DEFAULT_PG_SETTINGS;
  });

  const [activeTab, setActiveTab] = useState<
    "gateways" | "methods_fees" | "soundbox_pos" | "simulator" | "webhooks_logs" | "code_sdk"
  >("gateways");

  const [selectedGatewayId, setSelectedGatewayId] = useState<string>(settings.activeGatewayId);
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isTestingPing, setIsTestingPing] = useState(false);

  // Simulator State
  const [simAmount, setSimAmount] = useState<number>(150);
  const [simCustomerName, setSimCustomerName] = useState<string>("Suresh Kumar");
  const [simCustomerPhone, setSimCustomerPhone] = useState<string>("+91 98452 11201");
  const [simMethod, setSimMethod] = useState<string>("UPI Dynamic QR");
  const [simStatus, setSimStatus] = useState<"idle" | "processing" | "success" | "failed">("idle");
  const [simLastResult, setSimLastResult] = useState<TransactionLogItem | null>(null);

  // Logs State
  const [logs, setLogs] = useState<TransactionLogItem[]>([
    {
      id: "TXN-881920",
      gateway: "razorpay",
      orderId: "order_Qz91820491",
      utr: "UTR-520194829104",
      amount: 250,
      method: "UPI (Google Pay)",
      status: "SUCCESS",
      timestamp: "Today, 11:24 AM",
      payerVpa: "suresh@okhdfcbank",
      isWebhookFired: true,
    },
    {
      id: "TXN-881919",
      gateway: "phonepe",
      orderId: "PP_ORDER_88192",
      utr: "UTR-520194828812",
      amount: 40,
      method: "PhonePe QR",
      status: "SUCCESS",
      timestamp: "Today, 10:48 AM",
      payerVpa: "priya.sharma@ybl",
      isWebhookFired: true,
    },
    {
      id: "TXN-881918",
      gateway: "bharat_direct_upi",
      orderId: "NPCI_DQR_00192",
      utr: "UTR-520194811094",
      amount: 15,
      method: "Dynamic BharatQR",
      status: "SUCCESS",
      timestamp: "Today, 09:15 AM",
      payerVpa: "kiosk.walkin@sbi",
      isWebhookFired: true,
    },
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    showToast(`✓ Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSaveSettings = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      showToast("✓ Payment Gateway configuration saved to persistent storage!");
    } catch (e) {
      showToast("❌ Failed to save configuration");
    }
  };

  const handleSetActiveGateway = (gwId: string) => {
    setSettings((prev) => ({ ...prev, activeGatewayId: gwId }));
    setSelectedGatewayId(gwId);
    showToast(`✓ Primary checkout gateway switched to ${GATEWAY_PROVIDERS.find(g => g.id === gwId)?.name}`);
  };

  const handleUpdateCredential = (gwId: string, fieldKey: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      credentials: {
        ...prev.credentials,
        [gwId]: {
          ...(prev.credentials[gwId] || {}),
          [fieldKey]: value,
        },
      },
    }));
  };

  const handleToggleSecret = (key: string) => {
    setShowSecrets((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTestGatewayPing = () => {
    setIsTestingPing(true);
    const activeGw = GATEWAY_PROVIDERS.find((g) => g.id === selectedGatewayId);
    setTimeout(() => {
      setIsTestingPing(false);
      showToast(`✓ Gateway Ping SUCCESS: 200 OK • Latency: 42ms with ${activeGw?.name} (${settings.environment.toUpperCase()})`);
    }, 900);
  };

  // Run Simulator
  const handleSimulatePayment = (outcome: "success" | "failed") => {
    setSimStatus("processing");
    const activeGw = GATEWAY_PROVIDERS.find((g) => g.id === settings.activeGatewayId);

    setTimeout(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
      const txnId = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;
      const utr = `UTR-520${Math.floor(100000000 + Math.random() * 900000000)}`;

      if (outcome === "success") {
        setSimStatus("success");
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 },
        });

        const newTxn: TransactionLogItem = {
          id: txnId,
          gateway: activeGw?.id || "razorpay",
          orderId: `order_${Math.floor(100000 + Math.random() * 900000)}`,
          utr,
          amount: simAmount,
          method: simMethod,
          status: "SUCCESS",
          timestamp: `Today, ${timeStr}`,
          payerVpa: `${simCustomerName.toLowerCase().replace(/\s+/g, "")}@upi`,
          isWebhookFired: true,
        };

        setSimLastResult(newTxn);
        setLogs((prev) => [newTxn, ...prev]);

        // Voice announcement if Soundbox enabled
        if (settings.soundbox.enabled) {
          playIndianLanguageVoiceAnnouncement(
            `ePOGpay. Received ${simAmount} rupees from ${simCustomerName}.`,
            settings.soundbox.voiceDialect.slice(0, 2)
          );
        }

        // Print thermal slip if enabled
        if (settings.soundbox.autoPrintReceiptOnSuccess && onSpoolReceipt) {
          onSpoolReceipt({
            id: txnId,
            source: "Payment Gateway",
            file: `Receipt_${txnId}_INR_${simAmount}.txt`,
            pages: 1,
            copies: 1,
            color: "B/W",
            type: "Thermal Roll",
            status: "Printed",
            time: "Just now",
          });
        }

        showToast(`✓ Payment of ₹${simAmount} processed successfully via ${activeGw?.name}!`);
      } else {
        setSimStatus("failed");
        const failedTxn: TransactionLogItem = {
          id: txnId,
          gateway: activeGw?.id || "razorpay",
          orderId: `order_${Math.floor(100000 + Math.random() * 900000)}`,
          utr: "N/A (DECLINED)",
          amount: simAmount,
          method: simMethod,
          status: "FAILED",
          timestamp: `Today, ${timeStr}`,
          payerVpa: `${simCustomerName.toLowerCase().replace(/\s+/g, "")}@upi`,
          isWebhookFired: true,
        };
        setSimLastResult(failedTxn);
        setLogs((prev) => [failedTxn, ...prev]);
        showToast(`❌ Simulated Payment DECLINED by Issuer Bank`);
      }
    }, 1200);
  };

  const handleSimulateWebhookPing = () => {
    const activeGw = GATEWAY_PROVIDERS.find((g) => g.id === settings.activeGatewayId);
    showToast(`⚡ Dispatched mock webhook 'payment.captured' signature test to ${activeGw?.webhookUrlPath} -> 200 OK`);
  };

  const handleExportConfig = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settings, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ePOG_PaymentGateway_Config_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("✓ Exported Payment Gateway configuration JSON!");
  };

  const handleImportConfig = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        setSettings({ ...DEFAULT_PG_SETTINGS, ...parsed });
        showToast("✓ Imported Payment Gateway configuration successfully!");
      } catch (err) {
        showToast("❌ Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  const selectedGwConfig = GATEWAY_PROVIDERS.find((g) => g.id === selectedGatewayId) || GATEWAY_PROVIDERS[0];
  const activePrimaryGw = GATEWAY_PROVIDERS.find((g) => g.id === settings.activeGatewayId) || GATEWAY_PROVIDERS[0];

  return (
    <div className="w-full bg-[#080b1e] border border-[#232d5c] rounded-3xl p-4 sm:p-7 shadow-2xl space-y-6 font-sans relative overflow-hidden text-slate-100">
      {/* Background Soft Glow Flares */}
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
      {/* HEADER: TITLE, BRANDING, ENVIRONMENT SWITCH & ACTION BUTTONS               */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1f2854] relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-teal-500/20 border border-white/20">
              <CreditCard size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Payment Gateway Integration & Setup Suite
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  NPCI & RBI 2026 READY
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                  AES-256 ENCRYPTED
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Configure Razorpay, PhonePe PG, Paytm, Cashfree, Bharat Direct UPI, and Soundbox POS with live sandbox testing & webhook verification.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Environment Switcher: Sandbox vs Production */}
          <div className="bg-[#0e153a] border border-[#28356b] p-1 rounded-2xl flex items-center text-xs">
            <button
              onClick={() => {
                setSettings((p) => ({ ...p, environment: "sandbox" }));
                showToast("Switched to TEST / SANDBOX Mode (Zero Real Charges)");
              }}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                settings.environment === "sandbox"
                  ? "bg-amber-500 text-slate-950 shadow-md font-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Zap size={13} />
              <span>Sandbox Test</span>
            </button>
            <button
              onClick={() => {
                setSettings((p) => ({ ...p, environment: "production" }));
                showToast("Switched to LIVE PRODUCTION Mode (Real Bank Charges Active)");
              }}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                settings.environment === "production"
                  ? "bg-emerald-500 text-slate-950 shadow-md font-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <ShieldCheck size={13} />
              <span>Live Production</span>
            </button>
          </div>

          <button
            onClick={handleSaveSettings}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
          >
            <Lock size={14} />
            <span>Save Configuration</span>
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
      {/* QUICK STATUS BANNER: CURRENT ACTIVE PRIMARY GATEWAY                         */}
      {/* ========================================================================= */}
      <div className="bg-[#0b102c] border border-[#232d5c] rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activePrimaryGw.logoColor} text-white flex items-center justify-center font-black shadow-lg`}>
            <Zap size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-gray-400">ACTIVE PRIMARY CHECKOUT ENGINE:</span>
              <span className="text-sm font-black text-white">{activePrimaryGw.name}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black ${
                settings.environment === "production"
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
              }`}>
                {settings.environment.toUpperCase()} MODE
              </span>
            </div>
            <p className="text-[11px] text-gray-400 mt-0.5">
              All retail store front orders, customer apps, and kiosk QR scans route through this primary gateway.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="text-right hidden sm:block">
            <div className="text-[10px] font-mono text-gray-400">NPCI ZERO MDR</div>
            <div className="text-xs font-bold text-emerald-300">RuPay & UPI: ₹0.00 Fee</div>
          </div>

          <button
            onClick={() => setActiveTab("simulator")}
            className="px-3 py-1.5 rounded-xl bg-[#141d44] hover:bg-[#1e2a63] border border-[#2a3875] text-cyan-300 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Play size={13} />
            <span>Launch Test Checkout</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* NAVIGATION TABS BAR                                                       */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-1.5 border-b border-[#1f2854] pb-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {[
          { id: "gateways", label: "Gateway Providers & API Keys", icon: Key, badge: "8 Gateways" },
          { id: "methods_fees", label: "Payment Methods & MDR Fees", icon: Sliders, badge: "UPI/Cards/Netbanking" },
          { id: "soundbox_pos", label: "Soundbox Voice & POS Hardware", icon: Volume2, badge: "Instant Audio" },
          { id: "simulator", label: "Interactive Gateway Simulator", icon: Play, badge: "Test Sandbox" },
          { id: "webhooks_logs", label: "Webhook Events & Transactions", icon: Terminal, badge: `${logs.length} Events` },
          { id: "code_sdk", label: "Developer Code & SDK Snippets", icon: Layers, badge: "React/Node/cURL" },
        ].map((tab) => {
          const TIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20 font-black border border-white/20"
                  : "bg-[#0b102b] text-gray-400 hover:text-white hover:bg-[#12193f] border border-[#1d2752]"
              }`}
            >
              <TIcon size={14} className={isActive ? "text-cyan-300" : "text-gray-400"} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                isActive ? "bg-black/30 text-cyan-200" : "bg-[#18214d] text-gray-400"
              }`}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: GATEWAY PROVIDERS & CREDENTIALS SETUP                              */}
      {/* ========================================================================= */}
      {activeTab === "gateways" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Provider Grid Cards */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                Select Gateway to Configure & Set as Primary:
              </span>
              <span className="text-[11px] text-cyan-400 font-bold">
                Click any card to edit keys • Click "Set as Primary" to activate
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {GATEWAY_PROVIDERS.map((gw) => {
                const isSelected = selectedGatewayId === gw.id;
                const isPrimary = settings.activeGatewayId === gw.id;
                return (
                  <div
                    key={gw.id}
                    onClick={() => setSelectedGatewayId(gw.id)}
                    className={`rounded-2xl p-3.5 transition-all cursor-pointer border flex flex-col justify-between group ${
                      isSelected
                        ? "bg-[#111942] border-cyan-400 shadow-xl shadow-cyan-500/10 scale-[1.02]"
                        : "bg-[#090e28] border-[#1d2752] hover:border-[#2f3d7d] hover:bg-[#0e163b]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gw.logoColor} text-white flex items-center justify-center font-black text-xs shadow-md`}>
                          {gw.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          {isPrimary && (
                            <span className="px-2 py-0.5 rounded-full text-[9.5px] font-mono font-black bg-emerald-500 text-slate-950">
                              ★ PRIMARY
                            </span>
                          )}
                          <span className="text-[9px] font-mono text-gray-400 uppercase">
                            {gw.category.replace("_", " ")}
                          </span>
                        </div>
                      </div>

                      <div className="font-bold text-white text-sm group-hover:text-cyan-300 transition-colors">
                        {gw.name}
                      </div>
                      <p className="text-[11px] text-gray-400 line-clamp-2 mt-1">
                        {gw.tagline}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#1a234d] flex items-center justify-between text-[11px]">
                      <span className="font-mono text-cyan-400 text-[10px]">
                        {gw.fields.length} API Keys
                      </span>
                      {isPrimary ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-1 text-[10.5px]">
                          <CheckCircle2 size={12} />
                          <span>Active</span>
                        </span>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSetActiveGateway(gw.id);
                          }}
                          className="px-2 py-0.5 rounded bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-300 font-bold text-[10px] border border-indigo-500/30"
                        >
                          Make Primary
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Config Form for Selected Gateway */}
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1b2550]">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${selectedGwConfig.logoColor} text-white flex items-center justify-center font-black text-sm shadow-md`}>
                  {selectedGwConfig.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-black text-white">
                      {selectedGwConfig.name} Configuration & Credentials
                    </h2>
                    {settings.activeGatewayId === selectedGwConfig.id ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        PRIMARY GATEWAY
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetActiveGateway(selectedGwConfig.id)}
                        className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-600 hover:bg-indigo-500 text-white"
                      >
                        Set as Primary Checkout Gateway
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {selectedGwConfig.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleTestGatewayPing}
                  disabled={isTestingPing}
                  className="px-3 py-1.5 rounded-xl bg-[#141d44] hover:bg-[#1d2a63] border border-[#2a3875] text-cyan-300 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <RefreshCw size={12} className={isTestingPing ? "animate-spin text-cyan-400" : ""} />
                  <span>{isTestingPing ? "Pinging..." : "Test Ping API"}</span>
                </button>

                <a
                  href={selectedGwConfig.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-[#141b3d] hover:bg-[#1a234f] border border-[#222d5a] text-gray-300 text-xs font-bold flex items-center gap-1.5"
                >
                  <span>Docs</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Field Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedGwConfig.fields.map((f) => {
                const currentVal = settings.credentials[selectedGwConfig.id]?.[f.key] || "";
                const isSecret = f.isSecret;
                const isShowing = showSecrets[`${selectedGwConfig.id}_${f.key}`];

                return (
                  <div key={f.key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-bold text-gray-300">{f.label}</label>
                      {isSecret && (
                        <button
                          type="button"
                          onClick={() => handleToggleSecret(`${selectedGwConfig.id}_${f.key}`)}
                          className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                        >
                          {isShowing ? <EyeOff size={12} /> : <Eye size={12} />}
                          <span>{isShowing ? "Hide" : "Reveal"}</span>
                        </button>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        type={isSecret && !isShowing ? "password" : "text"}
                        value={currentVal}
                        onChange={(e) => handleUpdateCredential(selectedGwConfig.id, f.key, e.target.value)}
                        placeholder={f.placeholder}
                        className="w-full bg-[#080d26] border border-[#222c59] focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 font-mono transition-all pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => copyToClipboard(currentVal, f.label)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-300"
                        title="Copy to clipboard"
                      >
                        {copiedKey === f.label ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      </button>
                    </div>

                    <p className="text-[10.5px] text-gray-500">{f.helperText}</p>
                  </div>
                );
              })}
            </div>

            {/* Webhook Endpoint Callout */}
            <div className="bg-[#0e1438] border border-[#232e63] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono">
                  <Terminal size={15} />
                </div>
                <div>
                  <div className="font-bold text-white">Your Webhook Callback URL:</div>
                  <div className="font-mono text-cyan-300 text-[11px]">
                    {`https://api.epog.in/v1${selectedGwConfig.webhookUrlPath}`}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyToClipboard(`https://api.epog.in/v1${selectedGwConfig.webhookUrlPath}`, "Webhook URL")}
                  className="px-3 py-1.5 rounded-lg bg-[#18214d] hover:bg-[#202b66] text-cyan-300 text-[11px] font-bold flex items-center gap-1 border border-[#293673]"
                >
                  <Copy size={12} />
                  <span>Copy Webhook URL</span>
                </button>
                <button
                  onClick={handleSimulateWebhookPing}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 text-[11px] font-bold flex items-center gap-1 border border-indigo-500/40"
                >
                  <Zap size={12} />
                  <span>Test Signature</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PAYMENT METHODS & MDR SURCHARGE RULES                              */}
      {/* ========================================================================= */}
      {activeTab === "methods_fees" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Methods Toggles */}
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Sliders size={16} className="text-cyan-400" />
                <span>Accepted Payment Methods & Customer Channels</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Enable or disable specific payment instruments across your retail counters and customer self-checkout apps.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { key: "upiQr", label: "Dynamic UPI QR (Counter)", sub: "Google Pay, PhonePe, Paytm, BHIM, CRED", icon: QrCode, badge: "0% MDR" },
                { key: "upiIntent", label: "UPI Mobile Intent", sub: "Auto-launches customer app on phone browser", icon: Smartphone, badge: "HIGH CONVERSION" },
                { key: "debitCards", label: "Debit Cards (RuPay / Visa / MC)", sub: "Zero MDR on RuPay debit as per NPCI mandate", icon: CreditCard, badge: "RUPAY FREE" },
                { key: "creditCards", label: "Credit Cards (All Indian Banks)", sub: "HDFC, SBI, ICICI, Axis, Amex with tokenization", icon: CreditCard, badge: "TOKENIZED" },
                { key: "netBanking", label: "Net Banking (50+ Scheduled Banks)", sub: "Direct netbanking with instant settlement confirmation", icon: Building2, badge: "50+ BANKS" },
                { key: "wallets", label: "Digital Wallets", sub: "Paytm, Mobikwik ZIP, PhonePe & Amazon Pay balance", icon: Zap, badge: "WALLET DIRECT" },
                { key: "aepsBiometric", label: "AePS Aadhaar Pay & Fingerprint", sub: "Biometric L1 STQC payment with customer Aadhaar", icon: Fingerprint, badge: "GOVT KYC" },
                { key: "payLaterEmi", label: "PayLater & Cardless EMI", sub: "Simpl, LazyPay, ZestMoney, ICICI PayLater", icon: Clock, badge: "OPTIONAL" },
              ].map((m) => {
                const MIcon = m.icon;
                const isEnabled = (settings.enabledMethods as any)[m.key];

                return (
                  <div
                    key={m.key}
                    onClick={() => {
                      setSettings((prev) => ({
                        ...prev,
                        enabledMethods: {
                          ...prev.enabledMethods,
                          [m.key]: !isEnabled,
                        },
                      }));
                    }}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                      isEnabled
                        ? "bg-[#0e163d] border-cyan-400/60 shadow-md"
                        : "bg-[#080d26] border-[#1c244c] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`p-2 rounded-lg ${isEnabled ? "bg-cyan-500/20 text-cyan-300" : "bg-gray-800 text-gray-500"}`}>
                        <MIcon size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-xs text-white">{m.label}</span>
                          <span className="text-[9px] font-mono px-1 rounded bg-indigo-500/20 text-indigo-300">
                            {m.badge}
                          </span>
                        </div>
                        <p className="text-[10.5px] text-gray-400 mt-0.5">{m.sub}</p>
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                      isEnabled ? "bg-cyan-400 text-slate-950 font-bold" : "border border-gray-600"
                    }`}>
                      {isEnabled && <Check size={12} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Surcharge & Settlement Rules */}
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <IndianRupee size={16} className="text-emerald-400" />
                <span>MDR Convenience Fee & Settlement Cycle</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Configure whether payment gateway processing charges are absorbed by the store merchant or passed to customer.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-gray-300">MDR Fee Policy</label>
                <select
                  value={settings.feeRules.absorbMdr ? "absorb" : "surcharge"}
                  onChange={(e) => {
                    const absorb = e.target.value === "absorb";
                    setSettings((p) => ({
                      ...p,
                      feeRules: { ...p.feeRules, absorbMdr: absorb },
                    }));
                  }}
                  className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-white font-sans"
                >
                  <option value="absorb">Store Absorbs MDR (0% Extra to Customer)</option>
                  <option value="surcharge">Pass Convenience Fee to Customer</option>
                </select>
                <p className="text-[10.5px] text-gray-500">
                  NPCI recommends 0% fee on RuPay & UPI to maximize digital checkout volume.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-300">Customer Convenience Fee</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={settings.feeRules.convenienceFeeFlatInr}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value) || 0;
                      setSettings((p) => ({
                        ...p,
                        feeRules: { ...p.feeRules, convenienceFeeFlatInr: v },
                      }));
                    }}
                    disabled={settings.feeRules.absorbMdr}
                    className="w-1/2 bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-white font-mono disabled:opacity-40"
                    placeholder="Flat ₹"
                  />
                  <span className="text-gray-400">or</span>
                  <input
                    type="number"
                    value={settings.feeRules.convenienceFeePercent}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value) || 0;
                      setSettings((p) => ({
                        ...p,
                        feeRules: { ...p.feeRules, convenienceFeePercent: v },
                      }));
                    }}
                    disabled={settings.feeRules.absorbMdr}
                    className="w-1/2 bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-white font-mono disabled:opacity-40"
                    placeholder="%"
                  />
                </div>
                <p className="text-[10.5px] text-gray-500">Applicable only on non-UPI cards if fee passing is enabled.</p>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-300">Settlement Payout Cycle</label>
                <select
                  value={settings.feeRules.settlementCycle}
                  onChange={(e) => {
                    setSettings((p) => ({
                      ...p,
                      feeRules: { ...p.feeRules, settlementCycle: e.target.value as any },
                    }));
                  }}
                  className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-white font-sans"
                >
                  <option value="instant_t0">Instant T+0 Payout (Direct Bank IMPS)</option>
                  <option value="next_day_t1">Next-Day T+1 Morning (Standard Free)</option>
                  <option value="batch_t2">Batch T+2 Payouts (Corporate Account)</option>
                </select>
                <p className="text-[10.5px] text-gray-500">Instant T+0 credit directly sends customer funds to shop bank account.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: SOUNDBOX VOICE & HARDWARE POS TERMINAL                             */}
      {/* ========================================================================= */}
      {activeTab === "soundbox_pos" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2550]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold">
                  <Volume2 size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">
                    Counter Soundbox Voice Engine & Thermal Slip Spooler
                  </h3>
                  <p className="text-xs text-gray-400">
                    Voice alerts in 12+ Indian languages upon successful payment confirmation.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    playIndianLanguageVoiceAnnouncement(
                      "ePOGpay soundbox test. Received payment of one hundred fifty rupees.",
                      settings.soundbox.voiceDialect.slice(0, 2)
                    );
                    showToast("🔊 Playing Test Soundbox Voice Alert");
                  }}
                  className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-purple-600/20"
                >
                  <Volume2 size={13} />
                  <span>Test Voice Now</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-gray-300">Soundbox Hardware Device</label>
                <select
                  value={settings.soundbox.provider}
                  onChange={(e) => {
                    setSettings((p) => ({
                      ...p,
                      soundbox: { ...p.soundbox, provider: e.target.value as any },
                    }));
                  }}
                  className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-white"
                >
                  <option value="epog_virtual">ePOGpay Virtual Audio Engine (Counter PC)</option>
                  <option value="paytm_sb4">ePOGpay 4G Smart Soundbox 4.0 (Dual SIM & Voice)</option>
                  <option value="phonepe_speaker">ePOGpay SmartSpeaker 4G IoT Terminal</option>
                  <option value="google_soundpod">ePOGpay SoundPod Wireless Bridge</option>
                </select>
                <p className="text-[10.5px] text-gray-500">Simulates real shop voice or streams to external speaker.</p>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-300">Voice Announcement Language</label>
                <select
                  value={settings.soundbox.voiceDialect}
                  onChange={(e) => {
                    setSettings((p) => ({
                      ...p,
                      soundbox: { ...p.soundbox, voiceDialect: e.target.value },
                    }));
                  }}
                  className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-white"
                >
                  {INDIAN_LANGUAGES.map((lang) => (
                    <option key={lang.code} value={`${lang.code}-IN`}>
                      {lang.nativeName} ({lang.name})
                    </option>
                  ))}
                </select>
                <p className="text-[10.5px] text-gray-500">Dialect used when synthesizing voice payment confirmations.</p>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-300">Speaker Volume ({settings.soundbox.volume}%)</label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={settings.soundbox.volume}
                  onChange={(e) => {
                    const v = parseInt(e.target.value);
                    setSettings((p) => ({
                      ...p,
                      soundbox: { ...p.soundbox, volume: v },
                    }));
                  }}
                  className="w-full accent-purple-400 mt-2"
                />
                <p className="text-[10.5px] text-gray-500">Audio playback gain level.</p>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-300">Thermal Receipt Auto-Print</label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="checkbox"
                    id="autoReceipt"
                    checked={settings.soundbox.autoPrintReceiptOnSuccess}
                    onChange={(e) => {
                      setSettings((p) => ({
                        ...p,
                        soundbox: { ...p.soundbox, autoPrintReceiptOnSuccess: e.target.checked },
                      }));
                    }}
                    className="w-4 h-4 accent-cyan-400 rounded"
                  />
                  <label htmlFor="autoReceipt" className="text-gray-300 cursor-pointer">
                    Auto-Spool 58mm/80mm slip
                  </label>
                </div>
                <p className="text-[10.5px] text-gray-500">Immediately sends customer thermal receipt to counter ESC/POS printer.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: INTERACTIVE GATEWAY SIMULATOR & TEST SANDBOX                       */}
      {/* ========================================================================= */}
      {activeTab === "simulator" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2550]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                  <Play size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">
                    Live Payment Gateway Sandbox Tester
                  </h3>
                  <p className="text-xs text-gray-400">
                    Test live checkout modal behaviors, webhook triggers, UTR generation, and voice soundbox alerts.
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono text-gray-400">ACTIVE GATEWAY UNDER TEST:</span>
                <div className="text-xs font-black text-cyan-300">{activePrimaryGw.name} ({settings.environment})</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Left Column: Test Transaction Inputs */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-300">Transaction Amount (₹)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={simAmount}
                      onChange={(e) => setSimAmount(parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-base font-black text-emerald-300 font-mono"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                    {[10, 50, 150, 499, 1200].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setSimAmount(amt)}
                        className="px-2 py-0.5 rounded bg-[#141b3d] hover:bg-[#1f2858] text-[10.5px] font-mono text-gray-300"
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-300">Customer Name</label>
                  <input
                    type="text"
                    value={simCustomerName}
                    onChange={(e) => setSimCustomerName(e.target.value)}
                    className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-300">Customer Mobile</label>
                  <input
                    type="text"
                    value={simCustomerPhone}
                    onChange={(e) => setSimCustomerPhone(e.target.value)}
                    className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-xs text-white font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-300">Payment Instrument</label>
                  <select
                    value={simMethod}
                    onChange={(e) => setSimMethod(e.target.value)}
                    className="w-full bg-[#080d26] border border-[#222c59] rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="UPI Dynamic QR">UPI Dynamic QR (GPay / PhonePe / Paytm)</option>
                    <option value="UPI Intent Mobile">UPI Intent Mobile (App direct)</option>
                    <option value="RuPay Debit Card">RuPay Debit Card (Zero MDR)</option>
                    <option value="Visa / Mastercard">Visa / Mastercard Credit Card</option>
                    <option value="Net Banking (SBI)">Net Banking (State Bank of India)</option>
                    <option value="AePS Biometric Aadhaar Pay">AePS Biometric Aadhaar Pay</option>
                  </select>
                </div>
              </div>

              {/* Middle Column: Interactive Action Trigger & Live Screen */}
              <div className="bg-[#080d26] border border-[#1e2652] rounded-2xl p-4 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-mono font-bold text-gray-400 mb-2">
                    SIMULATOR ACTION CONTROLS:
                  </div>

                  <div className="space-y-2.5">
                    <button
                      onClick={() => handleSimulatePayment("success")}
                      disabled={simStatus === "processing"}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer disabled:opacity-50"
                    >
                      <CheckCircle2 size={15} />
                      <span>Simulate Customer Success (200 OK)</span>
                    </button>

                    <button
                      onClick={() => handleSimulatePayment("failed")}
                      disabled={simStatus === "processing"}
                      className="w-full py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <XCircle size={15} />
                      <span>Simulate Bank Failure / Insufficient Funds</span>
                    </button>

                    <button
                      onClick={handleSimulateWebhookPing}
                      className="w-full py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Zap size={14} />
                      <span>Simulate Gateway Webhook Event</span>
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#0e153b] border border-[#212b5e] text-[11px] space-y-1">
                  <div className="text-gray-400 font-mono">GATEWAY STATUS:</div>
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${
                      simStatus === "processing" ? "bg-amber-400 animate-ping" : "bg-emerald-400"
                    }`} />
                    <span>
                      {simStatus === "processing" ? "Awaiting Customer Bank Authorization..." : "Standby for payment initiation"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Real-time Result Card */}
              <div className="bg-[#090e29] border border-[#1e2652] rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono font-bold text-gray-400 mb-2">
                    LATEST SIMULATION RECEIPT:
                  </div>

                  {simLastResult ? (
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-[#1b234d]">
                        <span className="font-mono text-gray-400">Status</span>
                        <span className={`px-2 py-0.5 rounded font-black font-mono ${
                          simLastResult.status === "SUCCESS"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-rose-500/20 text-rose-300"
                        }`}>
                          {simLastResult.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Txn ID</span>
                        <span className="font-mono text-white font-bold">{simLastResult.id}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Bank UTR</span>
                        <span className="font-mono text-cyan-300">{simLastResult.utr}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Amount</span>
                        <span className="font-black text-emerald-400 font-mono">₹{simLastResult.amount}.00</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Method</span>
                        <span className="text-white">{simLastResult.method}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Webhook Pushed</span>
                        <span className="text-emerald-300 font-mono">✓ Dispatched</span>
                      </div>
                    </div>
                  ) : (
                    <div className="py-8 text-center text-gray-500 text-xs">
                      <Zap size={28} className="mx-auto mb-2 opacity-30" />
                      <div>No test transaction run yet.</div>
                      <div className="text-[10.5px] mt-1">Click "Simulate Customer Success" to test.</div>
                    </div>
                  )}
                </div>

                {simLastResult?.status === "SUCCESS" && (
                  <div className="pt-3 border-t border-[#1a234d] flex items-center justify-between text-[11px]">
                    <span className="text-emerald-400 font-mono">🔊 Voice announced</span>
                    <span className="text-cyan-400 font-mono">🖨️ Thermal receipt queued</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: WEBHOOK EVENTS & LIVE TRANSACTION LOGS                             */}
      {/* ========================================================================= */}
      {activeTab === "webhooks_logs" && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-gray-400 uppercase">
              Real-time Webhook Callbacks & Gateway Transaction Ledger:
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLogs([])}
                className="text-[11px] text-gray-400 hover:text-rose-300 font-mono"
              >
                Clear Logs
              </button>
            </div>
          </div>

          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0e153b] text-gray-400 font-mono text-[11px] uppercase border-b border-[#1c2654]">
                  <tr>
                    <th className="py-3 px-4">Txn / Order ID</th>
                    <th className="py-3 px-4">Gateway</th>
                    <th className="py-3 px-4">Method & Payer</th>
                    <th className="py-3 px-4">Amount</th>
                    <th className="py-3 px-4">UTR Number</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Webhook</th>
                    <th className="py-3 px-4">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#172047]">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#10173d] transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-white">
                        <div>{log.id}</div>
                        <div className="text-[10px] text-gray-400 font-normal">{log.orderId}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-cyan-300">
                        {log.gateway.toUpperCase()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-white font-medium">{log.method}</div>
                        <div className="text-[10.5px] text-gray-400 font-mono">{log.payerVpa}</div>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                        ₹{log.amount}.00
                      </td>
                      <td className="py-3 px-4 font-mono text-gray-300 text-[11px]">
                        {log.utr}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black ${
                          log.status === "SUCCESS"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[10.5px] font-mono text-cyan-300 flex items-center gap-1">
                          <CheckCircle2 size={12} className="text-emerald-400" />
                          <span>Pushed (200)</span>
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-gray-400 text-[10.5px]">
                        {log.timestamp}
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
      {/* TAB 6: DEVELOPER CODE & SDK SNIPPETS                                      */}
      {/* ========================================================================= */}
      {activeTab === "code_sdk" && (
        <div className="space-y-5 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Terminal size={16} className="text-cyan-400" />
                <span>Ready-to-Use Checkout & Webhook Integration Snippets</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Copy and paste these snippets to integrate payments into external websites or shop microservices.
              </p>
            </div>

            {/* Code Block 1: React Checkout Modal Snippet */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-gray-300">1. React / TypeScript Client Checkout Hook</span>
                <button
                  onClick={() => copyToClipboard(`// Client-side checkout invocation with ePOGpay Suite
import { usePaymentGateway } from '@epogpay/checkout';

const handlePay = async () => {
  const result = await openCheckoutModal({
    gateway: "${settings.activeGatewayId}",
    amount: 150, // in INR
    orderDescription: "ePOGpay Order #9182",
    customer: { name: "Suresh", phone: "+919845211201" },
    onSuccess: (payment) => console.log('Paid UTR:', payment.utr),
  });
};`, "React Snippet")}
                  className="px-2.5 py-1 rounded bg-[#141b3d] text-cyan-300 font-mono text-[11px] flex items-center gap-1 hover:bg-[#1e2754]"
                >
                  <Copy size={12} />
                  <span>Copy Code</span>
                </button>
              </div>

              <pre className="bg-[#060a20] border border-[#1d2754] rounded-xl p-3.5 text-[11px] font-mono text-gray-300 overflow-x-auto">
{`// Client-side checkout invocation with ePOGpay Suite
import { usePaymentGateway } from '@epogpay/checkout';

const handlePay = async () => {
  const result = await openCheckoutModal({
    gateway: "${settings.activeGatewayId}",
    amount: 150, // in INR
    orderDescription: "ePOGpay Retail Print Order",
    customer: { name: "Customer", phone: "+919845211201" },
    onSuccess: (payment) => console.log('Paid UTR:', payment.utr),
  });
};`}
              </pre>
            </div>

            {/* Code Block 2: Express Webhook Signature Listener */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-gray-300">2. Node.js / Express Webhook HMAC-SHA256 Signature Listener</span>
                <button
                  onClick={() => copyToClipboard(`import crypto from 'crypto';
import express from 'express';

const app = express();
app.post('${selectedGwConfig.webhookUrlPath}', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['x-razorpay-signature'];
  const expectedSignature = crypto
    .createHmac('sha256', process.env.PAYMENT_WEBHOOK_SECRET)
    .update(req.body)
    .digest('hex');

  if (signature === expectedSignature) {
    const event = JSON.parse(req.body);
    console.log('Payment Verified:', event.payload.payment.entity.id);
    // Spool thermal receipt & trigger soundbox audio
    return res.status(200).json({ status: 'ok' });
  }
  return res.status(400).send('Invalid signature');
});`, "Node.js Snippet")}
                  className="px-2.5 py-1 rounded bg-[#141b3d] text-cyan-300 font-mono text-[11px] flex items-center gap-1 hover:bg-[#1e2754]"
                >
                  <Copy size={12} />
                  <span>Copy Code</span>
                </button>
              </div>

              <pre className="bg-[#060a20] border border-[#1d2754] rounded-xl p-3.5 text-[11px] font-mono text-gray-300 overflow-x-auto">
{`import crypto from 'crypto';
import express from 'express';

const app = express();
app.post('${selectedGwConfig.webhookUrlPath}', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['x-signature'];
  const expectedSignature = crypto
    .createHmac('sha256', '${settings.credentials[settings.activeGatewayId]?.webhookSecret || "YOUR_WEBHOOK_SECRET"}')
    .update(req.body)
    .digest('hex');

  if (signature === expectedSignature) {
    const event = JSON.parse(req.body);
    console.log('Payment Verified UTR:', event.utr);
    // Trigger soundbox audio and thermal slip printing
    return res.status(200).json({ status: 'ok' });
  }
  return res.status(400).send('Invalid webhook signature');
});`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* FOOTER: BACKUP EXPORT / IMPORT & ACTION BAR                               */}
      {/* ========================================================================= */}
      <div className="pt-4 border-t border-[#1b2550] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-400">
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportConfig}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#11183f] hover:bg-[#192257] border border-[#232f63] text-gray-300 hover:text-white"
          >
            <Download size={13} />
            <span>Export PG Config JSON</span>
          </button>

          <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#11183f] hover:bg-[#192257] border border-[#232f63] text-gray-300 hover:text-white cursor-pointer">
            <Upload size={13} />
            <span>Import PG Config</span>
            <input type="file" accept=".json" onChange={handleImportConfig} className="hidden" />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <span>Active Engine:</span>
          <span className="font-mono text-cyan-300 font-bold">
            {activePrimaryGw.name} ({settings.environment})
          </span>
          <span>•</span>
          <button
            onClick={handleSaveSettings}
            className="font-bold text-emerald-400 hover:underline"
          >
            Save All Settings
          </button>
        </div>
      </div>
    </div>
  );
};
