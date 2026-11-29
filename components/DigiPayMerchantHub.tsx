import React, { useState, useEffect } from "react";
import {
  Landmark, CreditCard, Send, Zap, Smartphone, ShieldCheck, CheckCircle2,
  RefreshCw, ArrowRight, ArrowLeft, ArrowUpRight, ArrowDownLeft, Search, Filter,
  FileText, Download, Printer, Award, AlertCircle, Check, DollarSign, Wallet,
  Volume2, Fingerprint, Camera, Lock, Building2, Store, HelpCircle, ChevronRight,
  TrendingUp, PlayCircle, HardDrive, Wifi, Plus, Clock, Share2, Sparkles, Copy,
  Phone, User, CheckCheck, QrCode
} from "lucide-react";
import {
  POPULAR_BANKS, BBPS_BILLERS, CMS_PARTNERS, AEPS_COMMISSION_SLABS,
  DMT_CHARGES, BBPS_COMMISSIONS, INITIAL_DIGIPAY_TRANSACTIONS, BC_AGENT_PROFILE
} from "../data/digipayData";
import {
  BankItem, BBPSBiller, CMSPartner, DigiPayTransaction, BeneficiaryAccount, CreditScoreReport
} from "../types";
import { BiometricAuthModal, BiometricAuthResult } from "./BiometricAuthModal";
import { CameraCaptureModal } from "./CameraCaptureModal";
import { DigiPayThermalReceiptModal } from "./DigiPayThermalReceiptModal";
import { UPIPaymentGatewayModal } from "./UPIPaymentGatewayModal";
import { EPOGLogo } from "./PrintGoLogo";
import { CreditScoreChecker } from "./CreditScoreChecker";
import { CREDIT_CHECK_PRICING } from "../data/creditScoreData";
import { PaymentGatewayIntegrationSuite } from "./PaymentGatewayIntegrationSuite";

interface DigiPayMerchantHubProps {
  onSpoolJobToPrinter?: (job: any) => void;
  compact?: boolean;
}

export const DigiPayMerchantHub: React.FC<DigiPayMerchantHubProps> = ({
  onSpoolJobToPrinter,
  compact = false,
}) => {
  // Navigation & Sub-modules
  const [activeTab, setActiveTab] = useState<
    "overview" | "credit_score" | "aeps" | "matm" | "dmt" | "bbps" | "cms" | "pan" | "passbook" | "certificate" | "pg_setup"
  >("overview");

  // Dual Wallets & Financial Balances
  const [mainWalletBalance, setMainWalletBalance] = useState<number>(8500.0);
  const [aepsWalletBalance, setAepsWalletBalance] = useState<number>(15459.5);
  const [transactions, setTransactions] = useState<DigiPayTransaction[]>(INITIAL_DIGIPAY_TRANSACTIONS);

  // Modals
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [selectedReceiptTxn, setSelectedReceiptTxn] = useState<DigiPayTransaction | null>(null);
  const [isMoveToBankOpen, setIsMoveToBankOpen] = useState(false);
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [isUpiGatewayOpen, setIsUpiGatewayOpen] = useState(false);

  // Soundbox Announcement Voice Synthesizer
  const announceSoundbox = (text: string) => {
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.05;
        utterance.lang = "en-IN";
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn("Soundbox speech synthesis error", e);
      }
    }
  };

  // ---------------------------------------------------------------------------
  // 1. AePS (Aadhaar Enabled Payment System) State
  // ---------------------------------------------------------------------------
  const [aepsServiceMode, setAepsServiceMode] = useState<"CW" | "BE" | "MS" | "AP">("CW");
  const [aepsSelectedBank, setAepsSelectedBank] = useState<string>("sbi");
  const [aepsAadhaar, setAepsAadhaar] = useState<string>("9482 0192 8472");
  const [aepsMobile, setAepsMobile] = useState<string>("98452 11201");
  const [aepsAmount, setAepsAmount] = useState<number>(2000);
  const [aepsIsProcessing, setAepsIsProcessing] = useState<boolean>(false);

  const calculateAepsCommission = (amt: number): { commission: number; net: number } => {
    const slab = AEPS_COMMISSION_SLABS.find((s) => amt >= s.minAmount && amt <= s.maxAmount);
    const comm = slab ? slab.commission : 0;
    const tds = comm * 0.05;
    return { commission: comm, net: comm - tds };
  };

  const handleExecuteAeps = () => {
    setIsBiometricModalOpen(true);
  };

  const handleAepsBiometricSuccess = (result: BiometricAuthResult) => {
    setIsBiometricModalOpen(false);
    setAepsIsProcessing(true);

    setTimeout(() => {
      setAepsIsProcessing(false);
      const bankObj = POPULAR_BANKS.find((b) => b.id === aepsSelectedBank) || POPULAR_BANKS[0];
      const isCW = aepsServiceMode === "CW" || aepsServiceMode === "AP";
      const { commission, net } = isCW ? calculateAepsCommission(aepsAmount) : { commission: 0, net: 0 };
      const txnAmt = isCW ? aepsAmount : 0;

      const newTxn: DigiPayTransaction = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `DP${Date.now()}`,
        rrn: `6230${Math.floor(10000000 + Math.random() * 90000000)}`,
        serviceType:
          aepsServiceMode === "CW"
            ? "aeps_cash_withdrawal"
            : aepsServiceMode === "BE"
            ? "aeps_balance_enquiry"
            : aepsServiceMode === "MS"
            ? "aeps_mini_statement"
            : "aeps_aadhaar_pay",
        serviceName:
          aepsServiceMode === "CW"
            ? "AePS Cash Withdrawal"
            : aepsServiceMode === "BE"
            ? "AePS Balance Enquiry"
            : aepsServiceMode === "MS"
            ? "AePS Mini Statement"
            : "Aadhaar Pay Merchant Txn",
        amount: txnAmt,
        commission: commission,
        tds: commission * 0.05,
        netEarning: net,
        status: "SUCCESS",
        timestamp: "Just now",
        customerIdentifier: `XXXX-XXXX-${aepsAadhaar.replace(/\s+/g, "").slice(-4)}`,
        customerName: "Citizen Customer",
        bankName: bankObj.name,
        walletDebitedOrCredited: "aeps",
        openingBalance: aepsWalletBalance,
        closingBalance: aepsWalletBalance + txnAmt + net,
        operatorRef: `UIDAI-AUTH-${result.qualityScore}%`,
        narration: `AePS ${aepsServiceMode} on ${bankObj.shortCode} • Biometric Validated`,
        meta: {
          balanceRemaining: `₹${(Math.floor(5000 + Math.random() * 25000)).toLocaleString("en-IN")}.00`,
          deviceModel: result.deviceModel,
        },
      };

      if (isCW) {
        setAepsWalletBalance((prev) => prev + txnAmt + net);
        announceSoundbox(
          `AePS Cash Withdrawal of rupees ${txnAmt} successful on ${bankObj.name}. Retailer commission rupees ${net.toFixed(2)} credited.`
        );
      } else {
        announceSoundbox(`AePS ${aepsServiceMode === "BE" ? "Balance Enquiry" : "Mini Statement"} successful.`);
      }

      setTransactions((prev) => [newTxn, ...prev]);
      setSelectedReceiptTxn(newTxn);
      setIsReceiptModalOpen(true);
    }, 1200);
  };

  // ---------------------------------------------------------------------------
  // 2. Micro-ATM (mPOS) State
  // ---------------------------------------------------------------------------
  const [matmMode, setMatmMode] = useState<"CW" | "BE">("CW");
  const [matmCardNumber, setMatmCardNumber] = useState<string>("5046 8492 1092 8412");
  const [matmAmount, setMatmAmount] = useState<number>(3000);
  const [matmPin, setMatmPin] = useState<string>("••••");
  const [matmProcessing, setMatmProcessing] = useState<boolean>(false);

  const handleExecuteMatm = () => {
    setMatmProcessing(true);
    setTimeout(() => {
      setMatmProcessing(false);
      const isCW = matmMode === "CW";
      const { commission, net } = isCW ? calculateAepsCommission(matmAmount) : { commission: 0, net: 0 };
      const txnAmt = isCW ? matmAmount : 0;

      const newTxn: DigiPayTransaction = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `DP${Date.now()}`,
        rrn: `6230${Math.floor(10000000 + Math.random() * 90000000)}`,
        serviceType: isCW ? "matm_cash_withdrawal" : "matm_balance_enquiry",
        serviceName: isCW ? "Micro-ATM Card Withdrawal" : "Micro-ATM Balance Enquiry",
        amount: txnAmt,
        commission: commission,
        tds: commission * 0.05,
        netEarning: net,
        status: "SUCCESS",
        timestamp: "Just now",
        customerIdentifier: `Card ending ${matmCardNumber.slice(-4)}`,
        customerName: "Debit Card Holder",
        bankName: "State Bank of India (RuPay)",
        walletDebitedOrCredited: "aeps",
        openingBalance: aepsWalletBalance,
        closingBalance: aepsWalletBalance + txnAmt + net,
        operatorRef: "MATM-EMV-CHIP-OK",
        narration: `Micro-ATM ${matmMode} • PIN Verified`,
        meta: {
          balanceRemaining: "₹14,920.00",
          terminalId: BC_AGENT_PROFILE.terminalId,
        },
      };

      if (isCW) {
        setAepsWalletBalance((prev) => prev + txnAmt + net);
        announceSoundbox(`Micro ATM cash withdrawal of rupees ${txnAmt} successful.`);
      }

      setTransactions((prev) => [newTxn, ...prev]);
      setSelectedReceiptTxn(newTxn);
      setIsReceiptModalOpen(true);
    }, 1500);
  };

  // ---------------------------------------------------------------------------
  // 3. Domestic Money Transfer (DMT / Remittance) State
  // ---------------------------------------------------------------------------
  const [dmtSenderPhone, setDmtSenderPhone] = useState<string>("98452 11201");
  const [dmtSenderName, setDmtSenderName] = useState<string>("Basavaraj Patil");
  const [dmtBeneficiaries, setDmtBeneficiaries] = useState<BeneficiaryAccount[]>([
    {
      id: "BEN-1",
      senderPhone: "98452 11201",
      beneficiaryName: "Mallikarjun S. Patil",
      accountNumber: "019284729182",
      ifscCode: "CNRB0001092",
      bankName: "Canara Bank",
      isVerified: true,
      createdAt: "2024-02-10",
    },
    {
      id: "BEN-2",
      senderPhone: "98452 11201",
      beneficiaryName: "Kavitha B. Patil",
      accountNumber: "309482019482",
      ifscCode: "SBIN0000849",
      bankName: "State Bank of India",
      isVerified: true,
      createdAt: "2024-03-01",
    },
  ]);
  const [dmtSelectedBen, setDmtSelectedBen] = useState<string>("BEN-1");
  const [dmtAmount, setDmtAmount] = useState<number>(4000);
  const [dmtTransferMode, setDmtTransferMode] = useState<"IMPS" | "NEFT">("IMPS");
  const [dmtIsProcessing, setDmtIsProcessing] = useState<boolean>(false);

  // Add Beneficiary State
  const [newBenName, setNewBenName] = useState("");
  const [newBenAcc, setNewBenAcc] = useState("");
  const [newBenIfsc, setNewBenIfsc] = useState("SBIN0000849");
  const [newBenBank, setNewBenBank] = useState("State Bank of India");
  const [isPennyDropping, setIsPennyDropping] = useState(false);
  const [pennyDropSuccessName, setPennyDropSuccessName] = useState<string | null>(null);

  const handlePennyDropVerify = () => {
    if (!newBenAcc) return;
    setIsPennyDropping(true);
    setTimeout(() => {
      setIsPennyDropping(false);
      const verifiedName = "Suresh K. Patil";
      setPennyDropSuccessName(verifiedName);
      setNewBenName(verifiedName);
      announceSoundbox(`Penny drop successful. Account holder verified as ${verifiedName}`);
    }, 1200);
  };

  const handleAddBeneficiary = () => {
    if (!newBenAcc || !newBenName) return;
    const newBen: BeneficiaryAccount = {
      id: `BEN-${Date.now()}`,
      senderPhone: dmtSenderPhone,
      beneficiaryName: newBenName,
      accountNumber: newBenAcc,
      ifscCode: newBenIfsc,
      bankName: newBenBank,
      isVerified: true,
      createdAt: "Today",
    };
    setDmtBeneficiaries((prev) => [...prev, newBen]);
    setDmtSelectedBen(newBen.id);
    setNewBenName("");
    setNewBenAcc("");
    setPennyDropSuccessName(null);
  };

  const handleExecuteDmtTransfer = () => {
    const ben = dmtBeneficiaries.find((b) => b.id === dmtSelectedBen);
    if (!ben) return;

    if (mainWalletBalance < dmtAmount) {
      alert("Insufficient balance in Main Service Wallet. Please load money or transfer from Trade Wallet.");
      return;
    }

    setDmtIsProcessing(true);
    setTimeout(() => {
      setDmtIsProcessing(false);
      const commission = dmtAmount * 0.0045; // 0.45%
      const tds = commission * 0.05;
      const net = commission - tds;

      setMainWalletBalance((prev) => prev - dmtAmount + net);

      const newTxn: DigiPayTransaction = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `DP${Date.now()}`,
        rrn: `6230${Math.floor(10000000 + Math.random() * 90000000)}`,
        serviceType: "dmt_remittance",
        serviceName: `DMT ${dmtTransferMode} Remittance`,
        amount: dmtAmount,
        commission: commission,
        tds: tds,
        netEarning: net,
        status: "SUCCESS",
        timestamp: "Just now",
        customerIdentifier: `${dmtSenderPhone} (Sender)`,
        customerName: dmtSenderName,
        bankName: ben.bankName,
        walletDebitedOrCredited: "main",
        openingBalance: mainWalletBalance,
        closingBalance: mainWalletBalance - dmtAmount + net,
        operatorRef: `IMPS-UTR-${Date.now()}`,
        narration: `IMPS to A/c ${ben.accountNumber.slice(-4)} (${ben.beneficiaryName})`,
        meta: {
          beneficiaryName: ben.beneficiaryName,
          accountNumber: ben.accountNumber,
          ifsc: ben.ifscCode,
        },
      };

      announceSoundbox(`Money remittance of rupees ${dmtAmount} to ${ben.beneficiaryName} successful via IMPS.`);
      setTransactions((prev) => [newTxn, ...prev]);
      setSelectedReceiptTxn(newTxn);
      setIsReceiptModalOpen(true);
    }, 1300);
  };

  // ---------------------------------------------------------------------------
  // 4. BBPS (Bharat Bill Payment System) State
  // ---------------------------------------------------------------------------
  const [bbpsCategory, setBbpsCategory] = useState<BBPSBiller["category"]>("electricity");
  const [bbpsSelectedBillerId, setBbpsSelectedBillerId] = useState<string>("gescom");
  const [bbpsConsumerId, setBbpsConsumerId] = useState<string>("5810294821");
  const [bbpsCustomerMobile, setBbpsCustomerMobile] = useState<string>("98452 11201");
  const [bbpsFetchedBill, setBbpsFetchedBill] = useState<{
    customerName: string;
    billNumber: string;
    dueDate: string;
    amount: number;
    fetched: boolean;
  } | null>(null);
  const [bbpsIsFetching, setBbpsIsFetching] = useState<boolean>(false);
  const [bbpsIsPaying, setBbpsIsPaying] = useState<boolean>(false);

  const filteredBillers = BBPS_BILLERS.filter((b) => b.category === bbpsCategory);
  const currentBiller = BBPS_BILLERS.find((b) => b.id === bbpsSelectedBillerId) || filteredBillers[0];

  const handleFetchBbpsBill = () => {
    setBbpsIsFetching(true);
    setTimeout(() => {
      setBbpsIsFetching(false);
      setBbpsFetchedBill({
        customerName: "Smt. Shobha K. Patil",
        billNumber: `BILL-${Math.floor(100000 + Math.random() * 900000)}`,
        dueDate: "28 August 2026",
        amount: bbpsCategory === "electricity" ? 840 : bbpsCategory === "gas" ? 960 : bbpsCategory === "fastag" ? 500 : 1250,
        fetched: true,
      });
      announceSoundbox("Bill details fetched successfully from Bharat BillPay.");
    }, 900);
  };

  const handlePayBbpsBill = () => {
    if (!bbpsFetchedBill) return;

    if (mainWalletBalance < bbpsFetchedBill.amount) {
      alert("Insufficient Main Wallet balance. Please load money into wallet.");
      return;
    }

    setBbpsIsPaying(true);
    setTimeout(() => {
      setBbpsIsPaying(false);
      const comm = BBPS_COMMISSIONS[bbpsCategory as keyof typeof BBPS_COMMISSIONS] || 2.0;
      const tds = comm * 0.05;
      const net = comm - tds;

      setMainWalletBalance((prev) => prev - bbpsFetchedBill.amount + net);

      const newTxn: DigiPayTransaction = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `DP${Date.now()}`,
        rrn: `6230${Math.floor(10000000 + Math.random() * 90000000)}`,
        serviceType: `bbps_${bbpsCategory}` as any,
        serviceName: `${currentBiller.name} Bill`,
        amount: bbpsFetchedBill.amount,
        commission: comm,
        tds: tds,
        netEarning: net,
        status: "SUCCESS",
        timestamp: "Just now",
        customerIdentifier: bbpsConsumerId,
        customerName: bbpsFetchedBill.customerName,
        walletDebitedOrCredited: "main",
        openingBalance: mainWalletBalance,
        closingBalance: mainWalletBalance - bbpsFetchedBill.amount + net,
        operatorRef: `BBPS-BND-${Date.now()}`,
        narration: `BBPS Payment for ${currentBiller.name} • Receipt Issued`,
      };

      announceSoundbox(
        `Bill payment of rupees ${bbpsFetchedBill.amount} for ${currentBiller.name} successful. Commission rupees ${net.toFixed(2)} earned.`
      );

      setTransactions((prev) => [newTxn, ...prev]);
      setSelectedReceiptTxn(newTxn);
      setIsReceiptModalOpen(true);
      setBbpsFetchedBill(null);
    }, 1200);
  };

  // ---------------------------------------------------------------------------
  // 5. CMS (Cash Management Services) State
  // ---------------------------------------------------------------------------
  const [cmsPartnerId, setCmsPartnerId] = useState<string>("swiggy");
  const [cmsAgentId, setCmsAgentId] = useState<string>("SWIGGY-DE-84920");
  const [cmsAgentPhone, setCmsAgentPhone] = useState<string>("94820 19284");
  const [cmsAmount, setCmsAmount] = useState<number>(3200);
  const [cmsOtp, setCmsOtp] = useState<string>("482910");
  const [cmsIsProcessing, setCmsIsProcessing] = useState<boolean>(false);

  const selectedCmsPartner = CMS_PARTNERS.find((p) => p.id === cmsPartnerId) || CMS_PARTNERS[0];

  const handleExecuteCmsDrop = () => {
    setCmsIsProcessing(true);
    setTimeout(() => {
      setCmsIsProcessing(false);
      const comm = selectedCmsPartner.commissionPerTxn;
      const tds = comm * 0.05;
      const net = comm - tds;

      setMainWalletBalance((prev) => prev + comm);

      const newTxn: DigiPayTransaction = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `DP${Date.now()}`,
        rrn: `6230${Math.floor(10000000 + Math.random() * 90000000)}`,
        serviceType: "cms_cash_drop",
        serviceName: `${selectedCmsPartner.companyName} Cash Drop`,
        amount: cmsAmount,
        commission: comm,
        tds: tds,
        netEarning: net,
        status: "SUCCESS",
        timestamp: "Just now",
        customerIdentifier: cmsAgentId,
        customerName: "Field Agent / Rider",
        walletDebitedOrCredited: "main",
        openingBalance: mainWalletBalance,
        closingBalance: mainWalletBalance + net,
        operatorRef: `CMS-REF-${Date.now()}`,
        narration: `${selectedCmsPartner.companyName} Cash Collection • OTP Verified`,
      };

      announceSoundbox(
        `Cash management collection of rupees ${cmsAmount} for ${selectedCmsPartner.companyName} recorded. Retailer commission rupees ${net.toFixed(2)} credited.`
      );

      setTransactions((prev) => [newTxn, ...prev]);
      setSelectedReceiptTxn(newTxn);
      setIsReceiptModalOpen(true);
    }, 1300);
  };

  // ---------------------------------------------------------------------------
  // 6. Instant e-PAN Card Desk (UTIITSL / NSDL) State
  // ---------------------------------------------------------------------------
  const [panApplicantName, setPanApplicantName] = useState<string>("Rahul Suresh Patil");
  const [panFatherName, setPanFatherName] = useState<string>("Suresh Patil");
  const [panAadhaar, setPanAadhaar] = useState<string>("9482 0192 8472");
  const [panDob, setPanDob] = useState<string>("1995-06-12");
  const [panType, setPanType] = useState<"new" | "correction">("new");
  const [panPhotoAttached, setPanPhotoAttached] = useState<boolean>(true);
  const [panPhotoUrl, setPanPhotoUrl] = useState<string>(
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=750&q=90"
  );
  const [panIsProcessing, setPanIsProcessing] = useState<boolean>(false);

  const handleExecutePanApplication = () => {
    setPanIsProcessing(true);
    setTimeout(() => {
      setPanIsProcessing(false);
      const fee = 107;
      const commission = 8.0;
      const net = commission - commission * 0.05;

      setMainWalletBalance((prev) => prev - fee + net);

      const newTxn: DigiPayTransaction = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `DP${Date.now()}`,
        rrn: `6230${Math.floor(10000000 + Math.random() * 90000000)}`,
        serviceType: "pan_card_service",
        serviceName: "NSDL Instant Paperless e-PAN",
        amount: fee,
        commission: commission,
        tds: commission * 0.05,
        netEarning: net,
        status: "SUCCESS",
        timestamp: "Just now",
        customerIdentifier: `Aadhaar XXXX-${panAadhaar.slice(-4)}`,
        customerName: panApplicantName,
        walletDebitedOrCredited: "main",
        openingBalance: mainWalletBalance,
        closingBalance: mainWalletBalance - fee + net,
        operatorRef: `NSDL-ACK-${Date.now()}`,
        narration: `Instant e-PAN Application for ${panApplicantName} • Biometric / OTP e-KYC`,
      };

      announceSoundbox(`NSDL Instant e-PAN application for ${panApplicantName} submitted successfully.`);

      setTransactions((prev) => [newTxn, ...prev]);
      setSelectedReceiptTxn(newTxn);
      setIsReceiptModalOpen(true);
    }, 1400);
  };

  // ---------------------------------------------------------------------------
  // Credit Bureau Score Check Transaction Handler
  // ---------------------------------------------------------------------------
  const handleRecordCreditScoreTxn = (report: CreditScoreReport) => {
    const fee = CREDIT_CHECK_PRICING.customerFee;
    const commission = CREDIT_CHECK_PRICING.retailerGrossCommission;
    const net = CREDIT_CHECK_PRICING.retailerNetCommission;

    setAepsWalletBalance((prev) => prev + net);

    const newTxn: DigiPayTransaction = {
      id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      txnId: `CR${Date.now()}`,
      rrn: `CIC${Math.floor(100000000000 + Math.random() * 900000000000)}`,
      serviceType: "credit_score_check",
      serviceName: `${report.bureau} Credit Health & CIBIL Check`,
      amount: fee,
      commission: commission,
      tds: commission * 0.05,
      netEarning: net,
      status: "SUCCESS",
      timestamp: "Just now",
      customerIdentifier: `PAN: ${report.panNumber}`,
      customerName: report.citizenName,
      walletDebitedOrCredited: "aeps",
      openingBalance: aepsWalletBalance,
      closingBalance: aepsWalletBalance + net,
      operatorRef: report.reportId,
      narration: `Credit Score Check for ${report.citizenName} • Score: ${report.score} (${report.scoreRating})`,
      meta: {
        creditScore: report.score,
        scoreRating: report.scoreRating,
        bureau: report.bureau,
        utilization: `${report.creditUtilizationPercentage}%`,
        onTime: `${report.onTimePaymentPercentage}%`,
      },
    };

    setTransactions((prev) => [newTxn, ...prev]);
  };

  const handleSpoolCreditReport = (report: CreditScoreReport, format: "a4_pdf" | "thermal_slip" | "pvc_card") => {
    if (format === "thermal_slip") {
      const txn: DigiPayTransaction = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `CR${Date.now()}`,
        rrn: `CIC${Math.floor(100000000000 + Math.random() * 900000000000)}`,
        serviceType: "credit_score_check",
        serviceName: `${report.bureau} Bureau Credit Score Report`,
        amount: 50.0,
        commission: 35.0,
        tds: 1.75,
        netEarning: 33.25,
        status: "SUCCESS",
        timestamp: "Just now",
        customerIdentifier: `PAN: ${report.panNumber}`,
        customerName: report.citizenName,
        walletDebitedOrCredited: "aeps",
        openingBalance: aepsWalletBalance,
        closingBalance: aepsWalletBalance + 33.25,
        operatorRef: report.reportId,
        narration: `Credit Score: ${report.score} (${report.scoreRating})`,
        meta: {
          creditScore: report.score,
          scoreRating: report.scoreRating,
          bureau: report.bureau,
          utilization: `${report.creditUtilizationPercentage}%`,
          onTime: `${report.onTimePaymentPercentage}%`,
        },
      };
      setSelectedReceiptTxn(txn);
      setIsReceiptModalOpen(true);
    } else if (onSpoolJobToPrinter) {
      onSpoolJobToPrinter({
        id: `JOB-CR-${Date.now().toString().slice(-4)}`,
        source: "PrintGo Pay CSP",
        file: `${report.bureau}_Credit_Health_Report_${report.citizenName.replace(/\s+/g, "_")}.pdf`,
        pages: format === "pvc_card" ? 1 : 2,
        copies: 1,
        color: "Color",
        type: format === "pvc_card" ? "PVC Smart Card (CR80)" : "A4 Color Certificate (125µ Glossy)",
        status: "Queued",
        time: "Just now",
        format: format === "pvc_card" ? "pvc_smart_card" : "a4_certificate",
      });
      announceSoundbox(`Official ${report.bureau} Credit Health Report spooled to Desk Print Agent.`);
    }
  };

  // ---------------------------------------------------------------------------
  // 7. Move to Bank (Instant IMPS Payout) from Trade Wallet
  // ---------------------------------------------------------------------------
  const [payoutAmount, setPayoutAmount] = useState<number>(10000);
  const [payoutIsProcessing, setPayoutIsProcessing] = useState<boolean>(false);

  const handleExecutePayout = () => {
    if (aepsWalletBalance < payoutAmount) {
      alert("Insufficient balance in Trade / AePS Wallet.");
      return;
    }

    setPayoutIsProcessing(true);
    setTimeout(() => {
      setPayoutIsProcessing(false);
      setAepsWalletBalance((prev) => prev - payoutAmount);
      setIsMoveToBankOpen(false);

      announceSoundbox(
        `Instant settlement of rupees ${payoutAmount} transferred to linked State Bank of India account via IMPS.`
      );
      alert(`✅ Payout of ₹${payoutAmount.toLocaleString("en-IN")} successfully credited to ${BC_AGENT_PROFILE.linkedSettlementBank.bankName} (A/c ending ${BC_AGENT_PROFILE.linkedSettlementBank.accountNumber.slice(-4)}) via 24x7 IMPS.`);
    }, 1200);
  };

  // ---------------------------------------------------------------------------
  // 8. Internal Wallet Transfer: Move from AePS Trade Wallet to Main Wallet
  // ---------------------------------------------------------------------------
  const handleTransferToMainWallet = (amt: number) => {
    if (aepsWalletBalance < amt) {
      alert("Insufficient Trade Wallet balance.");
      return;
    }
    setAepsWalletBalance((prev) => prev - amt);
    setMainWalletBalance((prev) => prev + amt);
    announceSoundbox(`Rupees ${amt} transferred from Trade Wallet to Main Service Wallet.`);
  };

  // Passbook Filter State
  const [passbookFilter, setPassbookFilter] = useState<string>("ALL");
  const [passbookSearch, setPassbookSearch] = useState<string>("");

  const filteredTransactions = transactions.filter((t) => {
    const matchesFilter =
      passbookFilter === "ALL" ||
      (passbookFilter === "CREDIT" && t.serviceType === "credit_score_check") ||
      (passbookFilter === "AEPS" && t.serviceType.startsWith("aeps")) ||
      (passbookFilter === "MATM" && t.serviceType.startsWith("matm")) ||
      (passbookFilter === "DMT" && t.serviceType.startsWith("dmt")) ||
      (passbookFilter === "BBPS" && t.serviceType.startsWith("bbps")) ||
      (passbookFilter === "CMS" && t.serviceType.startsWith("cms")) ||
      (passbookFilter === "PAN" && t.serviceType.startsWith("pan"));

    const matchesSearch =
      t.txnId.toLowerCase().includes(passbookSearch.toLowerCase()) ||
      t.rrn.includes(passbookSearch) ||
      t.serviceName.toLowerCase().includes(passbookSearch.toLowerCase()) ||
      (t.customerName && t.customerName.toLowerCase().includes(passbookSearch.toLowerCase())) ||
      t.customerIdentifier.includes(passbookSearch);

    return matchesFilter && matchesSearch;
  });

  const totalCommissionToday = transactions.reduce((acc, t) => acc + (t.netEarning || 0), 0);
  const totalVolumeToday = transactions.reduce((acc, t) => acc + (t.amount || 0), 0);

  return (
    <div className="w-full">
      {/* --------------------------------------------------------------------------- */}
      {/* 1. Header & Dual Wallet Top Bar                                             */}
      {/* --------------------------------------------------------------------------- */}
      <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-[#232d5c]">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <EPOGLogo size="sm" showTagline={false} />
              <span className="text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Landmark size={14} /> ePOGpay CSP DESK
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                NPCI 24x7 Switch Live
              </span>
            </div>
            <h2 className="text-xl font-black text-white font-sans mt-0.5">
              ePOGpay • Digital Banking & Merchant Payment OS
            </h2>
            <p className="text-xs text-gray-400 font-sans mt-0.5">
              Business Correspondent Center • AePS 2.0 Biometric Cash Point, Micro-ATM, 24x7 DMT Remittance, BBPS Utilities, CMS & Instant e-PAN.
            </p>
          </div>

          {/* BC Terminal Info Pill */}
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-right shrink-0 font-mono text-xs">
            <div className="text-[10px] text-gray-400">ePOGpay BC CSP CODE:</div>
            <div className="text-cyan-300 font-bold">{BC_AGENT_PROFILE.cspCode}</div>
            <div className="text-[9.5px] text-emerald-400 flex items-center justify-end gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> RD Driver: Mantra MFS100
            </div>
          </div>
        </div>

        {/* Dual Wallet Balances Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
          {/* Main Service Wallet */}
          <div className="bg-[#111a3d] border border-cyan-500/30 rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                <span className="flex items-center gap-1.5 font-bold text-cyan-300 font-mono">
                  <Wallet size={14} /> MAIN SERVICE WALLET
                </span>
                <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded font-mono">
                  BBPS & DMT
                </span>
              </div>
              <div className="text-2xl font-black text-white font-mono">
                ₹{mainWalletBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[10.5px] text-gray-400 mt-1">
                Used for: Utility Bills, DMT Transfers, Recharges & PAN
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#232d5c]">
              <button
                onClick={() => setIsUpiGatewayOpen(true)}
                className="flex-1 py-1.5 px-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95"
              >
                <Plus size={13} />
                <span>Add Money (UPI)</span>
              </button>
            </div>
          </div>

          {/* Trade / AePS Wallet */}
          <div className="bg-[#111a3d] border border-amber-500/30 rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                <span className="flex items-center gap-1.5 font-bold text-amber-300 font-mono">
                  <Fingerprint size={14} /> AePS & MATM TRADE WALLET
                </span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-mono">
                  Settlement
                </span>
              </div>
              <div className="text-2xl font-black text-amber-300 font-mono">
                ₹{aepsWalletBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[10.5px] text-gray-400 mt-1">
                Accumulated from AePS & MATM Customer Cash Withdrawals
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#232d5c]">
              <button
                onClick={() => setIsMoveToBankOpen(true)}
                className="flex-1 py-1.5 px-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95 font-sans"
              >
                <ArrowUpRight size={13} />
                <span>Move to Bank (IMPS)</span>
              </button>

              <button
                onClick={() => handleTransferToMainWallet(2000)}
                className="py-1.5 px-2.5 rounded-xl bg-[#161f4a] hover:bg-[#1f2b66] text-amber-300 border border-[#232d5c] text-xs font-bold transition-all active:scale-95"
                title="Transfer ₹2,000 to Main Wallet (0% fee)"
              >
                → Main Wlt
              </button>
            </div>
          </div>

          {/* Today's Earning & Commission Summary */}
          <div className="bg-[#111a3d] border border-emerald-500/30 rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                <span className="flex items-center gap-1.5 font-bold text-emerald-300 font-mono">
                  <TrendingUp size={14} /> TODAY'S EARNING & STATS
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono">
                  Live
                </span>
              </div>
              <div className="text-2xl font-black text-emerald-400 font-mono">
                ₹{totalCommissionToday.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[10.5px] text-gray-400 mt-1 flex items-center justify-between">
                <span>Today's Total Volume:</span>
                <span className="text-white font-mono font-bold">₹{totalVolumeToday.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-gray-300 pt-2 border-t border-[#232d5c] font-mono">
              <span>Completed Txns: <b>{transactions.length}</b></span>
              <span className="text-emerald-400 font-bold">Success: 100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------------------------- */}
      {/* 2. Navigation Module Tabs                                                   */}
      {/* --------------------------------------------------------------------------- */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
        {[
          { key: "overview", label: "📊 Services Desk", icon: Sparkles },
          { key: "credit_score", label: "📈 Credit Score (CIBIL)", icon: TrendingUp, badge: "₹33 Comm" },
          { key: "aeps", label: "👆 AePS 2.0 Biometric", icon: Fingerprint, badge: "Max ₹10 Comm" },
          { key: "matm", label: "💳 Micro-ATM (mPOS)", icon: CreditCard },
          { key: "dmt", label: "💸 Money Remittance (DMT)", icon: Send, badge: "24x7 IMPS" },
          { key: "bbps", label: "⚡ BBPS Utilities & Bills", icon: Zap },
          { key: "cms", label: "📦 Cash Drop (CMS)", icon: Building2 },
          { key: "pan", label: "🪪 Instant e-PAN", icon: FileText },
          { key: "passbook", label: "📜 Day Book & Passbook", icon: Landmark },
          { key: "certificate", label: "🏆 BC Authorization Cert", icon: Award },
          { key: "pg_setup", label: "⚡ Gateway Setup (PG)", icon: QrCode, badge: "8 Gateways" },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all shadow-md active:scale-95 ${
                isActive
                  ? "bg-cyan-400 text-black shadow-cyan-500/20"
                  : "bg-[#0c1230] text-gray-400 hover:text-white border border-[#232d5c]"
              }`}
            >
              <tab.icon size={14} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                    isActive ? "bg-black/25 text-black font-black" : "bg-cyan-500/20 text-cyan-300"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: Overview (Service Grid)                                                */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "overview" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {/* AePS Card */}
            <div
              onClick={() => setActiveTab("aeps")}
              className="bg-[#0c1230] border border-[#232d5c] hover:border-cyan-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.99] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                    <Fingerprint size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Highest Commission
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  AePS 2.0 (Aadhaar Cash Point)
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Cash Withdrawal, Balance Enquiry & Mini Statement with Mantra / Morpho biometric RD service validation.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#232d5c] flex items-center justify-between text-xs">
                <span className="text-cyan-300 font-mono font-bold">Earn up to ₹10.00 / txn</span>
                <div className="w-6 h-6 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-400 group-hover:text-black transition-colors">
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>

            {/* Micro-ATM Card */}
            <div
              onClick={() => setActiveTab("matm")}
              className="bg-[#0c1230] border border-[#232d5c] hover:border-amber-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.99] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                    <CreditCard size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    RuPay / Visa / Master
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                  Micro-ATM (mPOS Terminal)
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Debit card swipe & PIN cash dispensing point. Connects via Bluetooth to counter mPOS terminal.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#232d5c] flex items-center justify-between text-xs">
                <span className="text-amber-300 font-mono font-bold">Instant Trade Wallet Credit</span>
                <div className="w-6 h-6 rounded-lg bg-amber-400/10 flex items-center justify-center text-amber-300 group-hover:bg-amber-400 group-hover:text-black transition-colors">
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>

            {/* DMT Remittance Card */}
            <div
              onClick={() => setActiveTab("dmt")}
              className="bg-[#0c1230] border border-[#232d5c] hover:border-emerald-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.99] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
                    <Send size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Penny Drop Verified
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Domestic Money Transfer (DMT)
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  24x7 instant IMPS money remittance to any bank account in India with name verification.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#232d5c] flex items-center justify-between text-xs">
                <span className="text-emerald-300 font-mono font-bold">Limit: ₹2,00,000 / month</span>
                <div className="w-6 h-6 rounded-lg bg-emerald-400/10 flex items-center justify-center text-emerald-300 group-hover:bg-emerald-400 group-hover:text-black transition-colors">
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>

            {/* BBPS Utilities Card */}
            <div
              onClick={() => setActiveTab("bbps")}
              className="bg-[#0c1230] border border-[#232d5c] hover:border-cyan-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.99] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                    <Zap size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    100+ Billers
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  BBPS Utility Bill Payment
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Electricity (GESCOM/BESCOM), FASTag, Gas Cylinders, Water, Loan EMI, Mobile & DTH recharge.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#232d5c] flex items-center justify-between text-xs">
                <span className="text-cyan-300 font-mono font-bold">Instant Fetch & Pay</span>
                <div className="w-6 h-6 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-400 group-hover:text-black transition-colors">
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>

            {/* Cash Drop (CMS) Card */}
            <div
              onClick={() => setActiveTab("cms")}
              className="bg-[#0c1230] border border-[#232d5c] hover:border-amber-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.99] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                    <Building2 size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Logistics & NBFC
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                  Cash Management (CMS Drop)
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Cash collection point for Swiggy, Zomato, Delhivery, Shadowfax, Flipkart & Microfinance agents.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#232d5c] flex items-center justify-between text-xs">
                <span className="text-amber-300 font-mono font-bold">Earn ₹15 - ₹35 / drop</span>
                <div className="w-6 h-6 rounded-lg bg-amber-400/10 flex items-center justify-center text-amber-300 group-hover:bg-amber-400 group-hover:text-black transition-colors">
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>

            {/* Instant e-PAN Card */}
            <div
              onClick={() => setActiveTab("pan")}
              className="bg-[#0c1230] border border-[#232d5c] hover:border-purple-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.99] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:scale-110 transition-transform">
                    <FileText size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    NSDL Paperless
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                  Instant e-PAN Card Desk
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Issue paperless PAN card in 2 hours via Biometric e-KYC or OTP. Instant physical dispatch slip.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#232d5c] flex items-center justify-between text-xs">
                <span className="text-purple-300 font-mono font-bold">Govt Fee: ₹107 • ₹8 Comm</span>
                <div className="w-6 h-6 rounded-lg bg-purple-400/10 flex items-center justify-center text-purple-300 group-hover:bg-purple-400 group-hover:text-black transition-colors">
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>

            {/* Bureau Credit Score & CIBIL Card */}
            <div
              onClick={() => setActiveTab("credit_score")}
              className="bg-[#0c1230] border border-[#232d5c] hover:border-cyan-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.99] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                    <TrendingUp size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                    CIBIL / Experian
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Bureau Credit Score & CIBIL Check
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Instant multi-bureau credit score inquiry, active loan liabilities, credit card utilization, and official printable A4/PVC reports.
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-[#232d5c] flex items-center justify-between text-xs">
                <span className="text-cyan-300 font-mono font-bold">Earn ₹33.25 Net / check</span>
                <div className="w-6 h-6 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-400 group-hover:text-black transition-colors">
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: Credit Score Check (CIBIL / Experian / CRIF / Equifax)                 */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "credit_score" && (
        <CreditScoreChecker
          onRecordTransaction={handleRecordCreditScoreTxn}
          onSpoolReportToPrinter={handleSpoolCreditReport}
          onAnnounceSoundbox={announceSoundbox}
        />
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: AePS 2.0 (Aadhaar Enabled Payment System)                             */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "aeps" && (
        <div className="max-w-2xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center">
                <Fingerprint size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-sans">AePS 2.0 Biometric Counter</h3>
                <p className="text-[11px] text-gray-400">UIDAI Certified Biometric Aadhaar Cash Terminal</p>
              </div>
            </div>

            <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1 font-mono">
              <ShieldCheck size={12} /> RD Service Active
            </span>
          </div>

          {/* AePS Sub-Service Mode Select */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { id: "CW", label: "Cash Withdrawal", short: "Cash Withdrawal" },
              { id: "BE", label: "Balance Enquiry", short: "Balance Check" },
              { id: "MS", label: "Mini Statement", short: "Mini Statement" },
              { id: "AP", label: "Aadhaar Pay", short: "Aadhaar Pay" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setAepsServiceMode(m.id as any)}
                className={`py-2 px-2 rounded-xl text-center transition-all ${
                  aepsServiceMode === m.id
                    ? "bg-cyan-400 text-black font-bold shadow-md"
                    : "bg-[#111a3d] text-gray-400 hover:text-white border border-[#232d5c]"
                }`}
              >
                <div className="text-[11px] font-bold">{m.short}</div>
              </button>
            ))}
          </div>

          {/* Bank Selection */}
          <div className="mb-4">
            <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1.5 font-mono">
              Select Customer Bank
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-2">
              {POPULAR_BANKS.slice(0, 8).map((bank) => (
                <button
                  key={bank.id}
                  onClick={() => setAepsSelectedBank(bank.id)}
                  className={`p-2 rounded-xl border text-center transition-all text-xs font-semibold flex flex-col items-center justify-center gap-0.5 ${
                    aepsSelectedBank === bank.id
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md"
                      : "bg-[#111a3d] border-[#232d5c] text-gray-300 hover:border-gray-500"
                  }`}
                >
                  <span className="font-bold text-[11px] truncate w-full">{bank.shortCode}</span>
                  <span className="text-[9px] text-gray-400 truncate w-full">{bank.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>

            <select
              value={aepsSelectedBank}
              onChange={(e) => setAepsSelectedBank(e.target.value)}
              className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
            >
              {POPULAR_BANKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} (IIN: {b.iin})
                </option>
              ))}
            </select>
          </div>

          {/* Aadhaar & Mobile Input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Citizen 12-Digit Aadhaar No. <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={aepsAadhaar}
                onChange={(e) => setAepsAadhaar(e.target.value)}
                placeholder="XXXX XXXX XXXX"
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Customer Mobile No. <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={aepsMobile}
                onChange={(e) => setAepsMobile(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Amount Selection (if CW or AP) */}
          {(aepsServiceMode === "CW" || aepsServiceMode === "AP") && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold text-gray-300 uppercase tracking-wider font-mono">
                  Withdrawal Amount (₹)
                </label>
                <span className="text-[11px] text-emerald-400 font-mono font-bold">
                  Earning: +₹{calculateAepsCommission(aepsAmount).net.toFixed(2)}
                </span>
              </div>

              <input
                type="number"
                value={aepsAmount}
                onChange={(e) => setAepsAmount(Number(e.target.value))}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-base font-black font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 mb-2"
              />

              <div className="grid grid-cols-6 gap-1.5">
                {[500, 1000, 2000, 3000, 5000, 10000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAepsAmount(amt)}
                    className={`py-1.5 rounded-lg text-xs font-mono font-bold ${
                      aepsAmount === amt
                        ? "bg-cyan-400 text-black"
                        : "bg-[#111a3d] text-gray-300 hover:bg-[#161f4a] border border-[#232d5c]"
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Consent Checkbox */}
          <div className="p-2.5 rounded-xl bg-[#111a3d] border border-[#232d5c] text-[10.5px] text-gray-300 mb-4 flex items-start gap-2">
            <input type="checkbox" defaultChecked className="mt-0.5 rounded text-cyan-400" />
            <span>
              Customer hereby gives consent to authenticate fingerprint via UIDAI RD Service for AePS banking transaction and ledger debit.
            </span>
          </div>

          {/* Execute Biometric Trigger Button */}
          <button
            onClick={handleExecuteAeps}
            disabled={aepsIsProcessing}
            className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            {aepsIsProcessing ? (
              <>
                <RefreshCw size={15} className="animate-spin" />
                <span>Processing NPCI Switch Auth...</span>
              </>
            ) : (
              <>
                <Fingerprint size={16} />
                <span>Capture Fingerprint & Authenticate (Mantra MFS100) →</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: Micro-ATM (mPOS)                                                       */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "matm" && (
        <div className="max-w-md mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                <CreditCard size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-sans">Bluetooth Micro-ATM Terminal</h3>
                <p className="text-[11px] text-gray-400">EMV Chip & PIN Card Cash Dispensing</p>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">
              mPOS Paired
            </span>
          </div>

          {/* Mode */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => setMatmMode("CW")}
              className={`py-2 rounded-xl text-xs font-bold ${
                matmMode === "CW" ? "bg-amber-400 text-black" : "bg-[#111a3d] text-gray-400 border border-[#232d5c]"
              }`}
            >
              Card Cash Withdrawal
            </button>
            <button
              onClick={() => setMatmMode("BE")}
              className={`py-2 rounded-xl text-xs font-bold ${
                matmMode === "BE" ? "bg-amber-400 text-black" : "bg-[#111a3d] text-gray-400 border border-[#232d5c]"
              }`}
            >
              Balance Enquiry
            </button>
          </div>

          {/* Card Simulation Visual */}
          <div className="rounded-2xl p-4 bg-gradient-to-tr from-[#161f4a] via-[#1a2559] to-[#0c1230] border border-cyan-500/30 shadow-xl mb-4 text-white font-mono relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div className="text-xs text-cyan-300 font-bold tracking-widest uppercase">STATE BANK OF INDIA</div>
              <span className="text-[11px] font-bold text-amber-300">RuPay DEBIT</span>
            </div>

            <div className="w-9 h-7 rounded-md bg-amber-400/80 border border-amber-300 flex items-center justify-center mb-3">
              <div className="w-5 h-4 border border-black/40 rounded-sm" />
            </div>

            <div className="text-sm font-black tracking-widest mb-2">{matmCardNumber}</div>

            <div className="flex justify-between text-[10px] text-gray-300">
              <span>VALID THRU: 08/29</span>
              <span>EMV CHIP ENABLED</span>
            </div>
          </div>

          {/* Amount */}
          {matmMode === "CW" && (
            <div className="mb-4">
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Withdrawal Amount (₹)
              </label>
              <input
                type="number"
                value={matmAmount}
                onChange={(e) => setMatmAmount(Number(e.target.value))}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-base font-black font-mono text-amber-300 focus:outline-none focus:border-amber-400 mb-2"
              />
            </div>
          )}

          {/* PIN Pad Simulation */}
          <div className="p-3 bg-[#111a3d] border border-[#232d5c] rounded-xl mb-4 text-center">
            <div className="text-[10px] text-gray-400 font-mono mb-1">ENTER 4-DIGIT PIN ON COUNTER PAD:</div>
            <div className="text-2xl font-black text-white font-mono tracking-widest mb-2">••••</div>
            <div className="grid grid-cols-3 gap-1 max-w-[180px] mx-auto text-xs font-bold font-mono">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, "C", 0, "OK"].map((k) => (
                <button
                  key={k}
                  type="button"
                  className="py-1.5 rounded bg-[#161f4a] text-gray-200 hover:bg-[#232d5c] active:scale-95"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleExecuteMatm}
            disabled={matmProcessing}
            className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg active:scale-95"
          >
            {matmProcessing ? (
              <>
                <RefreshCw size={15} className="animate-spin" />
                <span>Reading Chip & Authorizing...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={16} />
                <span>Swipe/Insert & Dispense Cash (₹{matmAmount}) →</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: DMT (Domestic Money Transfer)                                          */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "dmt" && (
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left: Transfer Form */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  <Send size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-sans">Money Remittance (IMPS)</h3>
                  <p className="text-[11px] text-gray-400">Direct Account Transfer • 24x7x365</p>
                </div>
              </div>
            </div>

            {/* Sender Details */}
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 mb-3 text-xs">
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-400">Sender: <b>{dmtSenderName}</b></span>
                <span className="text-emerald-400 font-mono font-bold">e-KYC Active</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-gray-400">Sender Mobile: {dmtSenderPhone}</span>
                <span className="text-cyan-300 font-mono">Limit: ₹2,00,000</span>
              </div>
            </div>

            {/* Select Beneficiary */}
            <div className="mb-3">
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Select Beneficiary Account
              </label>
              <select
                value={dmtSelectedBen}
                onChange={(e) => setDmtSelectedBen(e.target.value)}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
              >
                {dmtBeneficiaries.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.beneficiaryName} • {b.bankName} (A/c: {b.accountNumber})
                  </option>
                ))}
              </select>
            </div>

            {/* Amount & Mode */}
            <div className="mb-3">
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Transfer Amount (₹)
              </label>
              <input
                type="number"
                value={dmtAmount}
                onChange={(e) => setDmtAmount(Number(e.target.value))}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-base font-black font-mono text-emerald-400 focus:outline-none focus:border-emerald-400 mb-2"
              />

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDmtTransferMode("IMPS")}
                  className={`py-2 rounded-xl text-xs font-bold ${
                    dmtTransferMode === "IMPS"
                      ? "bg-emerald-400 text-black font-black"
                      : "bg-[#111a3d] text-gray-400 border border-[#232d5c]"
                  }`}
                >
                  ⚡ IMPS (Instant 24x7)
                </button>
                <button
                  type="button"
                  onClick={() => setDmtTransferMode("NEFT")}
                  className={`py-2 rounded-xl text-xs font-bold ${
                    dmtTransferMode === "NEFT"
                      ? "bg-emerald-400 text-black font-black"
                      : "bg-[#111a3d] text-gray-400 border border-[#232d5c]"
                  }`}
                >
                  🏛️ NEFT (Batch)
                </button>
              </div>
            </div>

            {/* Fee & Retailer Margin Breakdown */}
            <div className="p-3 rounded-xl bg-[#111a3d] border border-[#232d5c] text-xs space-y-1 mb-4">
              <div className="flex justify-between text-gray-400">
                <span>Transfer Amount:</span>
                <span className="font-mono text-white font-bold">₹{dmtAmount}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Surcharge (0.45%):</span>
                <span className="font-mono text-gray-200">₹{(dmtAmount * 0.0045).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Retailer Net Commission:</span>
                <span className="font-mono">+₹{(dmtAmount * 0.0045 * 0.95).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleExecuteDmtTransfer}
              disabled={dmtIsProcessing}
              className="w-full py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
            >
              {dmtIsProcessing ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  <span>Routing via NPCI IMPS Switch...</span>
                </>
              ) : (
                <>
                  <Send size={15} />
                  <span>Transfer ₹{dmtAmount} via IMPS →</span>
                </>
              )}
            </button>
          </div>

          {/* Right: Add New Beneficiary with Penny Drop Verification */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
              <h3 className="text-sm font-bold text-white font-sans flex items-center gap-1.5">
                <User size={16} className="text-cyan-400" /> Add Beneficiary (Penny Drop)
              </h3>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono">
                NPCI Name Verify
              </span>
            </div>

            <div className="space-y-3 mb-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  Bank Account Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={newBenAcc}
                  onChange={(e) => setNewBenAcc(e.target.value)}
                  placeholder="Enter 11 to 16 digit account number"
                  className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  Bank IFSC Code <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={newBenIfsc}
                  onChange={(e) => setNewBenIfsc(e.target.value.toUpperCase())}
                  placeholder="e.g. SBIN0000849"
                  className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400 uppercase"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  Select Bank Name
                </label>
                <select
                  value={newBenBank}
                  onChange={(e) => setNewBenBank(e.target.value)}
                  className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  {POPULAR_BANKS.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Penny Drop Verification Button */}
              <button
                type="button"
                onClick={handlePennyDropVerify}
                disabled={isPennyDropping || !newBenAcc}
                className="w-full py-2 px-3 rounded-xl bg-[#161f4a] hover:bg-[#1f2b66] border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95"
              >
                {isPennyDropping ? (
                  <>
                    <RefreshCw size={13} className="animate-spin" />
                    <span>Depositing ₹1 & Fetching Bank Name...</span>
                  </>
                ) : (
                  <>
                    <CheckCheck size={14} className="text-emerald-400" />
                    <span>Penny Drop Verify Bank Holder Name (₹1)</span>
                  </>
                )}
              </button>

              {pennyDropSuccessName && (
                <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 size={15} />
                  <span>
                    Verified Official Name: <b>{pennyDropSuccessName}</b>
                  </span>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  Beneficiary Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={newBenName}
                  onChange={(e) => setNewBenName(e.target.value)}
                  placeholder="Full name as per bank passbook"
                  className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <button
              onClick={handleAddBeneficiary}
              disabled={!newBenAcc || !newBenName}
              className="w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-xs flex items-center justify-center gap-1.5 shadow active:scale-95 disabled:opacity-50"
            >
              <Plus size={15} />
              <span>Save & Register Beneficiary</span>
            </button>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: BBPS (Bharat Bill Payment System)                                     */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "bbps" && (
        <div className="max-w-2xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center">
                <Zap size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-sans">Bharat Bill Payment System (BBPS)</h3>
                <p className="text-[11px] text-gray-400">Official NPCI Bill Fetch & Instant Collection Desk</p>
              </div>
            </div>
            <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono">
              BBPS Live
            </span>
          </div>

          {/* Category Tabs */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 mb-4">
            {[
              { id: "electricity", label: "Electricity" },
              { id: "fastag", label: "FASTag" },
              { id: "gas", label: "Gas / LPG" },
              { id: "water", label: "Water" },
              { id: "loan_emi", label: "Loan EMI" },
              { id: "mobile", label: "Mobile" },
              { id: "dth", label: "DTH" },
              { id: "insurance", label: "Insurance" },
              { id: "tax", label: "Muncpl Tax" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setBbpsCategory(cat.id as any);
                  setBbpsFetchedBill(null);
                }}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all ${
                  bbpsCategory === cat.id
                    ? "bg-cyan-400 text-black shadow"
                    : "bg-[#111a3d] text-gray-400 hover:text-white border border-[#232d5c]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Select Biller */}
          <div className="mb-3">
            <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
              Select Biller / Operator
            </label>
            <select
              value={bbpsSelectedBillerId}
              onChange={(e) => {
                setBbpsSelectedBillerId(e.target.value);
                setBbpsFetchedBill(null);
              }}
              className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
            >
              {filteredBillers.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.state})
                </option>
              ))}
            </select>
          </div>

          {/* Consumer ID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                {currentBiller.paramLabel} <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={bbpsConsumerId}
                onChange={(e) => setBbpsConsumerId(e.target.value)}
                placeholder={currentBiller.paramPlaceholder}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Customer Mobile No.
              </label>
              <input
                type="text"
                value={bbpsCustomerMobile}
                onChange={(e) => setBbpsCustomerMobile(e.target.value)}
                placeholder="10-digit mobile"
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Fetch Action or Fetched Bill Display */}
          {!bbpsFetchedBill ? (
            <button
              onClick={handleFetchBbpsBill}
              disabled={bbpsIsFetching || !bbpsConsumerId}
              className="w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs flex items-center justify-center gap-2 shadow active:scale-95 disabled:opacity-50"
            >
              {bbpsIsFetching ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Fetching Live Bill from {currentBiller.name}...</span>
                </>
              ) : (
                <>
                  <Search size={14} />
                  <span>Fetch Live Bill Details →</span>
                </>
              )}
            </button>
          ) : (
            <div className="space-y-3">
              {/* Bill Details Box */}
              <div className="p-4 rounded-xl bg-[#111a3d] border border-cyan-500/40 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Customer Name:</span>
                  <span className="font-bold text-white">{bbpsFetchedBill.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Bill Ref / Account:</span>
                  <span className="font-mono text-cyan-300 font-bold">{bbpsConsumerId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Bill Due Date:</span>
                  <span className="font-mono text-amber-300">{bbpsFetchedBill.dueDate}</span>
                </div>
                <div className="h-px bg-[#232d5c] my-1" />
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-white">Bill Payable Amount:</span>
                  <span className="text-lg font-black text-cyan-300 font-mono">
                    ₹{bbpsFetchedBill.amount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setBbpsFetchedBill(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#161f4a] text-gray-300 hover:text-white border border-[#232d5c] text-xs font-bold"
                >
                  Cancel
                </button>

                <button
                  onClick={handlePayBbpsBill}
                  disabled={bbpsIsPaying}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg active:scale-95"
                >
                  {bbpsIsPaying ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" />
                      <span>Processing Payment & Generating BBPS Receipt...</span>
                    </>
                  ) : (
                    <>
                      <Zap size={14} />
                      <span>Pay ₹{bbpsFetchedBill.amount} via Main Wallet →</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: CMS (Cash Management Services Drop)                                   */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "cms" && (
        <div className="max-w-2xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                <Building2 size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-sans">Cash Management (CMS Collection)</h3>
                <p className="text-[11px] text-gray-400">Logistics, Food Delivery & Microfinance Cash Point</p>
              </div>
            </div>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">
              Earn ₹15 - ₹35 / Txn
            </span>
          </div>

          {/* Select CMS Partner */}
          <div className="mb-4">
            <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
              Select Client / Partner Company
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2">
              {CMS_PARTNERS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setCmsPartnerId(p.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    cmsPartnerId === p.id
                      ? "bg-amber-500/20 border-amber-400 text-amber-300 shadow-md"
                      : "bg-[#111a3d] border-[#232d5c] text-gray-300 hover:border-gray-500"
                  }`}
                >
                  <div className="text-xs font-bold truncate">{p.companyName}</div>
                  <div className="text-[10px] text-gray-400">{p.category}</div>
                  <div className="text-[9.5px] text-emerald-400 font-mono mt-1">Comm: +₹{p.commissionPerTxn}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Agent ID & Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                {selectedCmsPartner.agentIdLabel} <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={cmsAgentId}
                onChange={(e) => setCmsAgentId(e.target.value)}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Cash Collection Amount (₹) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                value={cmsAmount}
                onChange={(e) => setCmsAmount(Number(e.target.value))}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-base font-black font-mono text-amber-300 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
              6-Digit Agent Confirmation OTP <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={cmsOtp}
              onChange={(e) => setCmsOtp(e.target.value)}
              className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
            />
            <span className="text-[10px] text-gray-400 mt-0.5 block">
              Dispatched to delivery partner / collection officer's registered mobile.
            </span>
          </div>

          <button
            onClick={handleExecuteCmsDrop}
            disabled={cmsIsProcessing}
            className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95"
          >
            {cmsIsProcessing ? (
              <>
                <RefreshCw size={15} className="animate-spin" />
                <span>Confirming CMS Deposit & Credit Ledger...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={16} />
                <span>Collect Cash (₹{cmsAmount}) & Issue Stamped Receipt →</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: Instant e-PAN Card Desk                                                */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "pan" && (
        <div className="max-w-2xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
                <FileText size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-sans">NSDL Paperless Instant e-PAN</h3>
                <p className="text-[11px] text-gray-400">Issue Valid PAN Card in 2 Hours • Biometric e-KYC</p>
              </div>
            </div>
            <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-mono">
              NSDL Authorized
            </span>
          </div>

          {/* Application Form */}
          <div className="space-y-3 mb-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Applicant Full Name (As per Aadhaar) <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={panApplicantName}
                onChange={(e) => setPanApplicantName(e.target.value)}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  Father's Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={panFatherName}
                  onChange={(e) => setPanFatherName(e.target.value)}
                  className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  Date of Birth (DD/MM/YYYY) <span className="text-red-400">*</span>
                </label>
                <input
                  type="date"
                  value={panDob}
                  onChange={(e) => setPanDob(e.target.value)}
                  className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                12-Digit Aadhaar Number <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={panAadhaar}
                onChange={(e) => setPanAadhaar(e.target.value)}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            {/* Live Camera Photo Capture Trigger */}
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-14 rounded-lg bg-[#070e24] border border-cyan-400/80 overflow-hidden shrink-0 shadow-md">
                  <img
                    src={panPhotoUrl}
                    alt={panApplicantName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    <Camera size={14} className="text-cyan-400" />
                    <span>Citizen Live Studio Portrait (35×45mm)</span>
                    <span className="bg-emerald-500/20 text-emerald-300 text-[9px] px-1.5 py-0.2 rounded font-mono">
                      ICAO 9303 READY
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400">Captured photo will be printed on physical PAN card with QR seal.</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCameraModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-cyan-400 text-black text-xs font-bold flex items-center gap-1 active:scale-95 shrink-0"
              >
                <Camera size={13} />
                <span>{panPhotoAttached ? "Retake Live Photo" : "Capture Live"}</span>
              </button>
            </div>
          </div>

          <div className="p-3 bg-[#111a3d] border border-[#232d5c] rounded-xl text-xs space-y-1 mb-4">
            <div className="flex justify-between text-gray-400">
              <span>Govt NSDL Processing Fee:</span>
              <span className="font-mono text-white">₹107.00</span>
            </div>
            <div className="flex justify-between text-purple-300 font-bold">
              <span>Retailer Commission:</span>
              <span className="font-mono">+₹7.60 Net</span>
            </div>
          </div>

          <button
            onClick={handleExecutePanApplication}
            disabled={panIsProcessing}
            className="w-full py-3 rounded-xl bg-purple-400 hover:bg-purple-300 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 active:scale-95"
          >
            {panIsProcessing ? (
              <>
                <RefreshCw size={15} className="animate-spin" />
                <span>Submitting to NSDL Income Tax Server...</span>
              </>
            ) : (
              <>
                <FileText size={15} />
                <span>Submit Instant Paperless e-PAN (₹107) →</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: Day Book & Passbook Ledger                                             */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "passbook" && (
        <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-[#232d5c]">
            <div>
              <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                <Landmark size={16} className="text-cyan-400" />
                <span>Merchant Day Book & Financial Passbook</span>
              </h3>
              <p className="text-xs text-gray-400">Detailed record of AePS, DMT, BBPS, MATM and CMS settlements</p>
            </div>

            {/* Filter Buttons */}
            <div className="flex bg-[#111a3d] p-1 rounded-xl border border-[#232d5c] text-xs shrink-0 overflow-x-auto">
              {["ALL", "CREDIT", "AEPS", "MATM", "DMT", "BBPS", "CMS", "PAN"].map((f) => (
                <button
                  key={f}
                  onClick={() => setPassbookFilter(f)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    passbookFilter === f ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={15} />
            <input
              type="text"
              placeholder="Search by Txn ID, RRN, Customer Name, Account or Phone..."
              value={passbookSearch}
              onChange={(e) => setPassbookSearch(e.target.value)}
              className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Transactions Table */}
          <div className="rounded-xl overflow-hidden border border-[#232d5c] text-xs overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#161f4a] text-gray-400 font-mono text-[10.5px]">
                <tr>
                  <th className="text-left p-2.5">Txn ID / Time</th>
                  <th className="text-left p-2.5">Service</th>
                  <th className="text-left p-2.5">Customer / Identifier</th>
                  <th className="text-right p-2.5">Amount</th>
                  <th className="text-right p-2.5">Comm (Net)</th>
                  <th className="text-center p-2.5">Status</th>
                  <th className="text-right p-2.5">Receipt Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#232d5c]">
                {filteredTransactions.map((t) => (
                  <tr key={t.id} className="bg-[#0c1230] hover:bg-[#111a3d] transition-colors">
                    <td className="p-2.5 font-mono">
                      <div className="font-bold text-cyan-300">{t.txnId}</div>
                      <div className="text-[10px] text-gray-400">{t.timestamp}</div>
                    </td>
                    <td className="p-2.5">
                      <div className="font-bold text-white">{t.serviceName}</div>
                      <div className="text-[10px] text-gray-400 font-mono">RRN: {t.rrn}</div>
                    </td>
                    <td className="p-2.5">
                      <div className="text-gray-200">{t.customerName || "Customer"}</div>
                      <div className="text-[10.5px] text-gray-400 font-mono">{t.customerIdentifier}</div>
                    </td>
                    <td className="p-2.5 text-right font-mono font-bold text-white">
                      ₹{t.amount.toFixed(2)}
                    </td>
                    <td className="p-2.5 text-right font-mono font-bold text-emerald-400">
                      +{t.netEarning.toFixed(2)}
                    </td>
                    <td className="p-2.5 text-center">
                      <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                        {t.status}
                      </span>
                    </td>
                    <td className="p-2.5 text-right">
                      <button
                        onClick={() => {
                          setSelectedReceiptTxn(t);
                          setIsReceiptModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#161f4a] hover:bg-[#1f2b66] text-cyan-300 border border-[#232d5c] text-[11px] font-bold inline-flex items-center gap-1 transition-all active:scale-95"
                      >
                        <Printer size={12} />
                        <span>Print Slip</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Tab: Business Correspondent (BC) Authorization Certificate                */}
      {/* --------------------------------------------------------------------------- */}
      {activeTab === "certificate" && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-[#fffdf0] text-gray-900 border-4 border-amber-600 rounded-3xl p-6 sm:p-8 shadow-2xl relative font-serif">
            {/* Corner Decorative Stamps */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-700" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-700" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-700" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-700" />

            <div className="text-center pb-4 border-b-2 border-amber-600">
              <div className="inline-block px-3 py-1 bg-amber-100 text-amber-900 border border-amber-400 rounded-full text-[10px] font-sans font-bold uppercase tracking-widest mb-2">
                NATIONAL BUSINESS CORRESPONDENT NETWORK
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-amber-950 uppercase tracking-tight">
                CERTIFICATE OF AUTHORIZATION
              </h2>
              <p className="text-xs text-gray-600 font-sans mt-0.5">
                Business Correspondent (BC) Agent & Customer Service Point (CSP)
              </p>
            </div>

            <div className="py-6 text-center space-y-3">
              <p className="text-xs text-gray-700 font-sans">
                This is to officially certify that the business establishment named below has been authorized as a certified Business Correspondent (BC) Customer Service Point (CSP) for digital banking, AePS cash operations, DMT remittances, and BBPS services:
              </p>

              <div className="py-2">
                <div className="text-lg font-black text-black tracking-tight">
                  {BC_AGENT_PROFILE.bcAgentName}
                </div>
                <div className="text-xs text-gray-700 font-sans mt-0.5">
                  Operator: <b>{BC_AGENT_PROFILE.operatorName}</b>
                </div>
                <div className="text-[11px] text-gray-600 font-sans mt-0.5">
                  {BC_AGENT_PROFILE.outletAddress}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto text-left text-xs font-sans bg-amber-50 p-3 rounded-xl border border-amber-200">
                <div>
                  <span className="text-gray-500 block text-[10px]">CSP AGENT CODE:</span>
                  <span className="font-bold font-mono text-black">{BC_AGENT_PROFILE.cspCode}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">TERMINAL ID:</span>
                  <span className="font-bold font-mono text-black">{BC_AGENT_PROFILE.terminalId}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">SPONSOR BANK / SWITCH:</span>
                  <span className="font-bold text-black">{BC_AGENT_PROFILE.sponsorBank}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">CERTIFICATE VALIDITY:</span>
                  <span className="font-bold text-emerald-800">{BC_AGENT_PROFILE.validUpto}</span>
                </div>
              </div>
            </div>

            {/* Bottom Seals & Signatures */}
            <div className="pt-4 border-t border-amber-300 flex items-center justify-between text-xs font-sans">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-amber-800 p-1 flex items-center justify-center mx-auto mb-1">
                  <QrCode size={38} className="text-gray-800" />
                </div>
                <span className="text-[9px] text-gray-500 font-mono">Verify NPCI QR</span>
              </div>

              <div className="text-center">
                <div className="w-20 h-10 border-b border-gray-500 flex items-center justify-center italic text-blue-900 font-mono text-xs font-bold">
                  Digital Sig OK
                </div>
                <span className="text-[9px] text-gray-600 block mt-0.5">Authorized Signatory</span>
                <span className="text-[8px] text-gray-400">National Banking Switch</span>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs inline-flex items-center gap-1.5 shadow-lg active:scale-95"
            >
              <Printer size={15} />
              <span>Print Framed Counter Certificate (A4 Color)</span>
            </button>
          </div>
        </div>
      )}

      {/* 11. Payment Gateway Integration & Setup Tab */}
      {activeTab === "pg_setup" && (
        <div className="animate-fadeIn">
          <PaymentGatewayIntegrationSuite
            onSpoolReceipt={onSpoolJobToPrinter}
          />
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Modal: Move to Bank (Instant Payout)                                        */}
      {/* --------------------------------------------------------------------------- */}
      {isMoveToBankOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-3xl p-5 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
              <div className="flex items-center gap-2">
                <ArrowUpRight size={18} className="text-amber-400" />
                <h3 className="text-sm font-bold text-white font-sans">Move to Bank (Instant Payout)</h3>
              </div>
              <button
                onClick={() => setIsMoveToBankOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3.5 mb-4 text-xs space-y-1.5">
              <div className="flex justify-between text-gray-400">
                <span>Linked Bank:</span>
                <span className="font-bold text-white">{BC_AGENT_PROFILE.linkedSettlementBank.bankName}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Account Number:</span>
                <span className="font-mono text-cyan-300 font-bold">{BC_AGENT_PROFILE.linkedSettlementBank.accountNumber}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>IFSC Code:</span>
                <span className="font-mono text-gray-200">{BC_AGENT_PROFILE.linkedSettlementBank.ifscCode}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Available Settlement Balance:</span>
                <span className="font-mono text-amber-300 font-bold">₹{aepsWalletBalance.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                Payout Amount (₹)
              </label>
              <input
                type="number"
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(Number(e.target.value))}
                className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-base font-black font-mono text-amber-300 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMoveToBankOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-[#161f4a] text-gray-300 hover:text-white text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleExecutePayout}
                disabled={payoutIsProcessing}
                className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black flex items-center justify-center gap-1.5 shadow-lg active:scale-95"
              >
                {payoutIsProcessing ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Settling via 24x7 IMPS...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={15} />
                    <span>Settle ₹{payoutAmount} to Bank A/c →</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------- */}
      {/* Global Embedded Modals                                                      */}
      {/* --------------------------------------------------------------------------- */}
      {/* 1. Biometric RD Service Modal */}
      <BiometricAuthModal
        isOpen={isBiometricModalOpen}
        onClose={() => setIsBiometricModalOpen(false)}
        onSuccess={handleAepsBiometricSuccess}
        citizenName="Citizen Customer"
        aadhaarNumber={aepsAadhaar}
        purpose="aeps_cash_withdrawal"
      />

      {/* 2. Live Camera Modal */}
      <CameraCaptureModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onCapture={(imgUrl) => {
          setIsCameraModalOpen(false);
          setPanPhotoAttached(true);
          if (imgUrl) setPanPhotoUrl(imgUrl);
        }}
        defaultMode="passport_photo"
        title="Citizen Live Passport Photo (35×45mm)"
      />

      {/* 3. 58mm/80mm Thermal Receipt Modal */}
      <DigiPayThermalReceiptModal
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        transaction={selectedReceiptTxn}
        onSpoolToPrinter={(txn) => {
          if (onSpoolJobToPrinter) {
            onSpoolJobToPrinter({
              id: `DP-${Math.floor(100 + Math.random() * 900)}`,
              source: "ePOGpay CSP",
              file: `${txn.serviceName.replace(/\s+/g, "_")}_${txn.txnId}.pdf`,
              pages: 1,
              copies: 1,
              color: "B/W",
              type: "58mm ESC/POS Thermal Slip",
              status: "Queued",
              time: "Just now",
              isKyc: true,
            });
            alert("✅ Thermal receipt slip successfully spooled to Windows PC Print Agent!");
          }
        }}
      />

      {/* 4. Add Money to Main Wallet UPI Gateway */}
      <UPIPaymentGatewayModal
        isOpen={isUpiGatewayOpen}
        onClose={() => setIsUpiGatewayOpen(false)}
        onPaymentSuccess={(res) => {
          setIsUpiGatewayOpen(false);
          setMainWalletBalance((prev) => prev + res.amount);
          announceSoundbox(
            `Main Service Wallet topped up with rupees ${res.amount} via UPI. New balance is rupees ${(mainWalletBalance + res.amount).toLocaleString("en-IN")}.`
          );
        }}
        amount={1000}
        orderDescription="Top-up Main Service Wallet (BBPS & DMT)"
        customerName={BC_AGENT_PROFILE.operatorName}
      />
    </div>
  );
};
