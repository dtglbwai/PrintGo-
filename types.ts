export type KYCAuthority = "central" | "state";

export type OutputFormat = "pvc_smart_card" | "a4_certificate" | "official_affidavit" | "laminated_card" | "slip_receipt";

export type LaminationType =
  | "none"
  | "id_80_micron"
  | "a4_125_glossy"
  | "a4_150_matte"
  | "a3_250_rigid"
  | "pvc_heat_fusion";

export interface LaminationOption {
  id: LaminationType;
  name: string;
  thickness: string;
  finish: "Glossy" | "Matte" | "Rigid" | "Heat Seal";
  price: number;
  description: string;
  recommendedFor: string;
}

export interface KYCServiceItem {
  id: string;
  name: string;
  code: string;
  authority: KYCAuthority;
  department: string;
  state?: string; // e.g. "Karnataka", "Maharashtra", "Pan-India"
  description: string;
  govtPortal: string;
  outputFormat: OutputFormat;
  govtFee: number;
  serviceCharge: number;
  printPrice: number; // e.g., PVC card printing or color lamination
  processingTime: string;
  requiredDocuments: string[];
  fields: {
    key: string;
    label: string;
    type: "text" | "number" | "date" | "select" | "file";
    placeholder?: string;
    options?: string[];
    required: boolean;
  }[];
  badge?: string;
  color: string;
}

export interface KYCFulfillmentApplication {
  id: string;
  serviceId: string;
  serviceName: string;
  authority: KYCAuthority;
  applicantName: string;
  identifierNumber: string; // e.g. Aadhaar / PAN / EPIC / Ration No
  phone: string;
  state?: string;
  status: "verified" | "processing" | "ready_to_print" | "printed" | "dispatched";
  createdAt: string;
  outputFormat: OutputFormat;
  amountPaid: number;
  fulfillmentType: "counter_pickup" | "doorstep_delivery";
  generatedData?: {
    holderName: string;
    idNumber: string;
    dob: string;
    gender: string;
    address: string;
    fatherName?: string;
    issueDate: string;
    qrData: string;
    photoUrl?: string;
    digitalSignVerifyTime: string;
    securitySealNumber: string;
    metaInfo?: Record<string, string>;
  };
}

export interface PrintOrderItem {
  id: number;
  category: {
    id: string;
    name: string;
    unit: string;
    price: number;
    color: string;
    icon?: any;
  };
  qty: number;
  colorMode: "bw" | "color";
  sides: "single" | "double";
  paperType?: string;
  binding?: string;
  lamination?: string;
  filesCount: number;
  total: number;
  notes?: string;
  kycService?: KYCServiceItem;
}

export interface LivePrintJob {
  id: string;
  source: "QR Scan" | "WhatsApp" | "Delivery App" | "KYC Desk";
  file: string;
  pages: number;
  copies: number;
  color: "B/W" | "Color";
  type: string;
  lamination?: string;
  status: "Queued" | "Printing" | "Done";
  time: string;
  format?: OutputFormat;
  isKyc?: boolean;
}

export interface DTPStore {
  id: number;
  name: string;
  rating: number;
  eta: string;
  distance: string;
  tags: string[];
  address: string;
  phone?: string;
  ownerName?: string;
}

// ---------------------------------------------------------------------------
// DigiPay Merchant Banking & Fintech Types
// ---------------------------------------------------------------------------
export type DigiPayServiceType =
  | "aeps_cash_withdrawal"
  | "aeps_balance_enquiry"
  | "aeps_mini_statement"
  | "aeps_aadhaar_pay"
  | "matm_cash_withdrawal"
  | "matm_balance_enquiry"
  | "dmt_remittance"
  | "bbps_electricity"
  | "bbps_water"
  | "bbps_gas"
  | "bbps_fastag"
  | "bbps_mobile"
  | "bbps_dth"
  | "bbps_loan_emi"
  | "bbps_insurance"
  | "cms_cash_drop"
  | "pan_card_service"
  | "credit_score_check";

export type CreditBureau = "CIBIL" | "Experian" | "CRIF High Mark" | "Equifax";

export interface CreditScoreAccount {
  id: string;
  bankName: string;
  accountType: "Home Loan" | "Personal Loan" | "Two-Wheeler Loan" | "Auto Loan" | "Credit Card" | "Consumer Durable" | "Gold Loan";
  accountNumber: string;
  sanctionedAmount: number;
  currentBalance: number;
  monthlyEmi: number;
  openedDate: string;
  status: "ACTIVE" | "CLOSED" | "STANDARD";
  repaymentScore: number; // 0-100%
  overdueAmount: number;
  paymentHistoryMonths: { month: string; status: "ON_TIME" | "LATE" | "MISSED" }[];
}

export interface CreditScoreReport {
  reportId: string;
  bureau: CreditBureau;
  score: number; // 300 to 900
  scoreRating: "Excellent" | "Good" | "Fair" | "Poor";
  scoreRatingColor: string;
  checkedAt: string;
  citizenName: string;
  panNumber: string;
  mobileNumber: string;
  dob: string;
  gender: string;
  address: string;
  creditAgeYears: number;
  totalAccountsCount: number;
  activeAccountsCount: number;
  closedAccountsCount: number;
  totalCreditLimit: number;
  totalBalance: number;
  totalMonthlyEmi: number;
  creditUtilizationPercentage: number;
  onTimePaymentPercentage: number;
  hardEnquiriesCount: number;
  recent30DaysEnquiries: number;
  accounts: CreditScoreAccount[];
  recommendations: string[];
  loanApprovalChances: {
    personalLoan: "Very High" | "High" | "Moderate" | "Low";
    homeLoan: "Very High" | "High" | "Moderate" | "Low";
    creditCard: "Instant Approval" | "High" | "Moderate" | "Low";
  };
}

export interface DigiPayTransaction {
  id: string;
  txnId: string;
  rrn: string;
  serviceType: DigiPayServiceType;
  serviceName: string;
  amount: number;
  commission: number;
  tds: number;
  netEarning: number;
  status: "SUCCESS" | "FAILED" | "PENDING";
  timestamp: string;
  customerIdentifier: string; // e.g. Aadhaar masked, Mobile, Account No, Consumer No
  customerName?: string;
  bankName?: string;
  walletDebitedOrCredited: "main" | "aeps" | "bank";
  openingBalance: number;
  closingBalance: number;
  operatorRef?: string;
  narration: string;
  meta?: Record<string, any>;
}

export interface BankItem {
  id: string;
  name: string;
  iin: string;
  shortCode: string;
  logoColor: string;
  aepsEnabled: boolean;
}

export interface BeneficiaryAccount {
  id: string;
  senderPhone: string;
  beneficiaryName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  isVerified: boolean; // Penny Drop verified
  createdAt: string;
}

export interface BBPSBiller {
  id: string;
  category: "electricity" | "water" | "gas" | "fastag" | "mobile" | "dth" | "loan_emi" | "insurance" | "tax";
  categoryName: string;
  name: string;
  state?: string;
  paramLabel: string;
  paramPlaceholder: string;
  regex?: string;
}

export interface CMSPartner {
  id: string;
  companyName: string;
  category: "Logistics" | "Microfinance" | "Food Tech" | "Ecommerce" | "Fintech";
  logoColor: string;
  agentIdLabel: string;
  commissionPerTxn: number;
}

export interface DigiPayCommissionSlab {
  minAmount: number;
  maxAmount: number;
  commission: number; // e.g. flat in INR or %
  type: "flat" | "percentage";
  tdsRate: number; // e.g. 5% TDS under 194H
}

