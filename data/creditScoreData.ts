import { CreditBureau, CreditScoreReport } from "../types";

export interface BureauInfo {
  id: CreditBureau;
  name: string;
  fullName: string;
  badge: string;
  scoreRange: string;
  accentColor: string;
  logoSvgColor: string;
  description: string;
}

export const CREDIT_BUREAUS: BureauInfo[] = [
  {
    id: "CIBIL",
    name: "TransUnion CIBIL",
    fullName: "Credit Information Bureau (India) Limited",
    badge: "Official Bank Standard",
    scoreRange: "300 - 900",
    accentColor: "#0284c7", // Sky/Blue
    logoSvgColor: "#0284c7",
    description: "Primary score used by SBI, HDFC, ICICI and 90%+ PSU & Private Banks for home and personal loan sanctions.",
  },
  {
    id: "Experian",
    name: "Experian India",
    fullName: "Experian Credit Information Services Pvt Ltd",
    badge: "Fast FinTech Switch",
    scoreRange: "300 - 900",
    accentColor: "#7c3aed", // Violet
    logoSvgColor: "#8b5cf6",
    description: "Preferred by digital NBFCs, FinTech credit cards, and instant online loan apps for real-time risk checks.",
  },
  {
    id: "CRIF High Mark",
    name: "CRIF High Mark",
    fullName: "CRIF High Mark Credit Information Services",
    badge: "Microfinance & Retail",
    scoreRange: "300 - 900",
    accentColor: "#059669", // Emerald
    logoSvgColor: "#10b981",
    description: "Extensive coverage of microfinance institutions (MFI), rural lending, two-wheeler and MSME business loans.",
  },
  {
    id: "Equifax",
    name: "Equifax India",
    fullName: "Equifax Credit Information Services Private Limited",
    badge: "Commercial & Consumer",
    scoreRange: "300 - 900",
    accentColor: "#dc2626", // Red/Crimson
    logoSvgColor: "#ef4444",
    description: "Comprehensive consumer and commercial credit repository with detailed trade line aging metrics.",
  },
];

export const CREDIT_CHECK_PRICING = {
  customerFee: 50.0,
  portalApiCharge: 15.0,
  retailerGrossCommission: 35.0,
  tdsRate: 0.05, // 5% TDS
  retailerNetCommission: 33.25, // 35 - 5% TDS
};

export const SAMPLE_CREDIT_REPORTS: Record<string, CreditScoreReport> = {
  excellent: {
    reportId: "CIBIL-2026-8942019",
    bureau: "CIBIL",
    score: 786,
    scoreRating: "Excellent",
    scoreRatingColor: "#10b981",
    checkedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) + " " + new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    citizenName: "Rahul Suresh Patil",
    panNumber: "ABCDE1234F",
    mobileNumber: "+91 94820 19284",
    dob: "1994-08-15",
    gender: "Male",
    address: "H.No 4-128, Main Road, SVP Nagar, Kalaburagi - 585102, Karnataka",
    creditAgeYears: 6.2,
    totalAccountsCount: 5,
    activeAccountsCount: 3,
    closedAccountsCount: 2,
    totalCreditLimit: 650000,
    totalBalance: 118450,
    totalMonthlyEmi: 14200,
    creditUtilizationPercentage: 18.2,
    onTimePaymentPercentage: 99.4,
    hardEnquiriesCount: 1,
    recent30DaysEnquiries: 0,
    accounts: [
      {
        id: "acc_1",
        bankName: "State Bank of India",
        accountType: "Home Loan",
        accountNumber: "SBIN****8492",
        sanctionedAmount: 2200000,
        currentBalance: 1640000,
        monthlyEmi: 18500,
        openedDate: "14-Feb-2021",
        status: "ACTIVE",
        repaymentScore: 100,
        overdueAmount: 0,
        paymentHistoryMonths: [
          { month: "Jan 26", status: "ON_TIME" },
          { month: "Dec 25", status: "ON_TIME" },
          { month: "Nov 25", status: "ON_TIME" },
          { month: "Oct 25", status: "ON_TIME" },
          { month: "Sep 25", status: "ON_TIME" },
          { month: "Aug 25", status: "ON_TIME" },
        ],
      },
      {
        id: "acc_2",
        bankName: "HDFC Bank",
        accountType: "Credit Card",
        accountNumber: "HDFC****3019",
        sanctionedAmount: 150000,
        currentBalance: 24350,
        monthlyEmi: 2435,
        openedDate: "10-Nov-2019",
        status: "ACTIVE",
        repaymentScore: 100,
        overdueAmount: 0,
        paymentHistoryMonths: [
          { month: "Jan 26", status: "ON_TIME" },
          { month: "Dec 25", status: "ON_TIME" },
          { month: "Nov 25", status: "ON_TIME" },
          { month: "Oct 25", status: "ON_TIME" },
          { month: "Sep 25", status: "ON_TIME" },
          { month: "Aug 25", status: "ON_TIME" },
        ],
      },
      {
        id: "acc_3",
        bankName: "ICICI Bank",
        accountType: "Two-Wheeler Loan",
        accountNumber: "ICIC****9041",
        sanctionedAmount: 85000,
        currentBalance: 12400,
        monthlyEmi: 3200,
        openedDate: "05-Jun-2023",
        status: "ACTIVE",
        repaymentScore: 98,
        overdueAmount: 0,
        paymentHistoryMonths: [
          { month: "Jan 26", status: "ON_TIME" },
          { month: "Dec 25", status: "ON_TIME" },
          { month: "Nov 25", status: "ON_TIME" },
          { month: "Oct 25", status: "ON_TIME" },
          { month: "Sep 25", status: "ON_TIME" },
          { month: "Aug 25", status: "ON_TIME" },
        ],
      },
      {
        id: "acc_4",
        bankName: "Bajaj Finance",
        accountType: "Consumer Durable",
        accountNumber: "BAJA****4820",
        sanctionedAmount: 45000,
        currentBalance: 0,
        monthlyEmi: 0,
        openedDate: "12-Sep-2022",
        status: "CLOSED",
        repaymentScore: 100,
        overdueAmount: 0,
        paymentHistoryMonths: [
          { month: "Mar 23", status: "ON_TIME" },
          { month: "Feb 23", status: "ON_TIME" },
          { month: "Jan 23", status: "ON_TIME" },
        ],
      },
    ],
    recommendations: [
      "Keep credit card balance below 30% of total limit (currently at a healthy 18%).",
      "Do not close your oldest active credit card (HDFC), as it maintains your high 6.2 year credit age.",
      "Maintain automatic mandate for SBI Home Loan EMI to preserve 99.4% flawless repayment track record.",
    ],
    loanApprovalChances: {
      personalLoan: "Very High",
      homeLoan: "Very High",
      creditCard: "Instant Approval",
    },
  },
};

export function generateCreditScoreReport(params: {
  citizenName: string;
  panNumber: string;
  mobileNumber: string;
  dob?: string;
  bureau?: CreditBureau;
  monthlyIncome?: number;
}): CreditScoreReport {
  const bureau = params.bureau || "CIBIL";
  const pan = (params.panNumber || "ABCDE1234F").toUpperCase();
  const name = params.citizenName || "Rahul Suresh Patil";
  const mobile = params.mobileNumber || "+91 94820 19284";
  const dob = params.dob || "1994-08-15";

  // Pseudo-deterministic score generation from PAN
  let hash = 0;
  for (let i = 0; i < pan.length; i++) {
    hash = (hash << 5) - hash + pan.charCodeAt(i);
    hash |= 0;
  }
  const scoreBase = 720 + (Math.abs(hash) % 130); // 720 to 850
  const score = Math.min(880, Math.max(640, scoreBase));

  let scoreRating: "Excellent" | "Good" | "Fair" | "Poor" = "Good";
  let scoreRatingColor = "#0284c7";

  if (score >= 770) {
    scoreRating = "Excellent";
    scoreRatingColor = "#10b981"; // Emerald
  } else if (score >= 710) {
    scoreRating = "Good";
    scoreRatingColor = "#0284c7"; // Blue
  } else if (score >= 650) {
    scoreRating = "Fair";
    scoreRatingColor = "#f59e0b"; // Amber
  } else {
    scoreRating = "Poor";
    scoreRatingColor = "#ef4444"; // Red
  }

  const now = new Date();
  const timestamp = `${now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} ${now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;

  return {
    reportId: `${bureau.toUpperCase().replace(/\s+/g, "")}-${now.getFullYear()}-${Math.floor(1000000 + Math.random() * 9000000)}`,
    bureau,
    score,
    scoreRating,
    scoreRatingColor,
    checkedAt: timestamp,
    citizenName: name,
    panNumber: pan,
    mobileNumber: mobile,
    dob,
    gender: "Male",
    address: "Station Road & Sedam Road Complex, Kalaburagi - 585102, Karnataka",
    creditAgeYears: 5.4,
    totalAccountsCount: 4,
    activeAccountsCount: 3,
    closedAccountsCount: 1,
    totalCreditLimit: 500000,
    totalBalance: 74200,
    totalMonthlyEmi: 12500,
    creditUtilizationPercentage: 14.8,
    onTimePaymentPercentage: score >= 750 ? 99.2 : 93.5,
    hardEnquiriesCount: score >= 750 ? 1 : 3,
    recent30DaysEnquiries: 0,
    accounts: [
      {
        id: "acc_1",
        bankName: "State Bank of India",
        accountType: "Personal Loan",
        accountNumber: "SBIN****6421",
        sanctionedAmount: 250000,
        currentBalance: 61800,
        monthlyEmi: 7200,
        openedDate: "18-Jan-2022",
        status: "ACTIVE",
        repaymentScore: 100,
        overdueAmount: 0,
        paymentHistoryMonths: [
          { month: "Jan 26", status: "ON_TIME" },
          { month: "Dec 25", status: "ON_TIME" },
          { month: "Nov 25", status: "ON_TIME" },
          { month: "Oct 25", status: "ON_TIME" },
          { month: "Sep 25", status: "ON_TIME" },
          { month: "Aug 25", status: "ON_TIME" },
        ],
      },
      {
        id: "acc_2",
        bankName: "HDFC Bank",
        accountType: "Credit Card",
        accountNumber: "HDFC****9023",
        sanctionedAmount: 120000,
        currentBalance: 12400,
        monthlyEmi: 1240,
        openedDate: "04-Aug-2021",
        status: "ACTIVE",
        repaymentScore: 100,
        overdueAmount: 0,
        paymentHistoryMonths: [
          { month: "Jan 26", status: "ON_TIME" },
          { month: "Dec 25", status: "ON_TIME" },
          { month: "Nov 25", status: "ON_TIME" },
          { month: "Oct 25", status: "ON_TIME" },
          { month: "Sep 25", status: "ON_TIME" },
          { month: "Aug 25", status: "ON_TIME" },
        ],
      },
      {
        id: "acc_3",
        bankName: "Canara Bank",
        accountType: "Two-Wheeler Loan",
        accountNumber: "CNRB****1982",
        sanctionedAmount: 78000,
        currentBalance: 0,
        monthlyEmi: 0,
        openedDate: "10-Oct-2020",
        status: "CLOSED",
        repaymentScore: 100,
        overdueAmount: 0,
        paymentHistoryMonths: [
          { month: "May 22", status: "ON_TIME" },
          { month: "Apr 22", status: "ON_TIME" },
          { month: "Mar 22", status: "ON_TIME" },
        ],
      },
    ],
    recommendations: [
      `Your score of ${score} places you in the top tier of loan applicants in India.`,
      "Maintain your current on-time payment track record to cross the 800+ super-prime threshold.",
      "Avoid opening more than 2 new credit cards or loan inquiries within the next 6 months.",
    ],
    loanApprovalChances: {
      personalLoan: score >= 750 ? "Very High" : "High",
      homeLoan: score >= 750 ? "Very High" : "Moderate",
      creditCard: score >= 750 ? "Instant Approval" : "High",
    },
  };
}
