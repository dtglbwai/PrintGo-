import { BankItem, BBPSBiller, CMSPartner, DigiPayCommissionSlab, DigiPayTransaction } from "../types";

// ---------------------------------------------------------------------------
// Supported Banks for AePS, Micro-ATM & DMT
// ---------------------------------------------------------------------------
export const POPULAR_BANKS: BankItem[] = [
  { id: "sbi", name: "State Bank of India", iin: "607094", shortCode: "SBI", logoColor: "#280071", aepsEnabled: true },
  { id: "canara", name: "Canara Bank", iin: "607153", shortCode: "CNRB", logoColor: "#0076a8", aepsEnabled: true },
  { id: "hdfc", name: "HDFC Bank", iin: "607152", shortCode: "HDFC", logoColor: "#004c8f", aepsEnabled: true },
  { id: "icici", name: "ICICI Bank", iin: "508534", shortCode: "ICICI", logoColor: "#b82619", aepsEnabled: true },
  { id: "pnb", name: "Punjab National Bank", iin: "607027", shortCode: "PNB", logoColor: "#a20a3a", aepsEnabled: true },
  { id: "bob", name: "Bank of Baroda", iin: "606985", shortCode: "BOB", logoColor: "#f26522", aepsEnabled: true },
  { id: "union", name: "Union Bank of India", iin: "607161", shortCode: "UBI", logoColor: "#005a9c", aepsEnabled: true },
  { id: "axis", name: "Axis Bank", iin: "607153", shortCode: "AXIS", logoColor: "#97144d", aepsEnabled: true },
  { id: "karnataka", name: "Karnataka Bank", iin: "607189", shortCode: "KTK", logoColor: "#1d3a8a", aepsEnabled: true },
  { id: "kotak", name: "Kotak Mahindra Bank", iin: "607374", shortCode: "KOTAK", logoColor: "#ed1c24", aepsEnabled: true },
  { id: "ippb", name: "India Post Payments Bank", iin: "608032", shortCode: "IPPB", logoColor: "#d91e18", aepsEnabled: true },
  { id: "airtel_pb", name: "Airtel Payments Bank", iin: "608117", shortCode: "AIRTEL", logoColor: "#e60000", aepsEnabled: true },
  { id: "paytm_pb", name: "Paytm Payments Bank", iin: "608001", shortCode: "PAYTM", logoColor: "#00b9f5", aepsEnabled: true },
  { id: "boi", name: "Bank of India", iin: "508505", shortCode: "BOI", logoColor: "#f58220", aepsEnabled: true },
];

// ---------------------------------------------------------------------------
// BBPS Billers by Category
// ---------------------------------------------------------------------------
export const BBPS_BILLERS: BBPSBiller[] = [
  // Electricity
  { id: "gescom", category: "electricity", categoryName: "Electricity", name: "GESCOM - Gulbarga Electricity Supply", state: "Karnataka", paramLabel: "Account ID / Connection No", paramPlaceholder: "10-digit Account ID (e.g. 5810294821)" },
  { id: "bescom", category: "electricity", categoryName: "Electricity", name: "BESCOM - Bangalore Electricity Supply", state: "Karnataka", paramLabel: "Consumer Account ID", paramPlaceholder: "10-digit Account ID" },
  { id: "hescom", category: "electricity", categoryName: "Electricity", name: "HESCOM - Hubli Electricity Supply", state: "Karnataka", paramLabel: "Account ID", paramPlaceholder: "10-digit Account ID" },
  { id: "mahavitaran", category: "electricity", categoryName: "Electricity", name: "MSEDCL Mahavitaran", state: "Maharashtra", paramLabel: "Consumer Number (12 digit)", paramPlaceholder: "12-digit Consumer Number" },
  { id: "tata_power", category: "electricity", categoryName: "Electricity", name: "Tata Power - Mumbai & Delhi", state: "All India", paramLabel: "Consumer No", paramPlaceholder: "10-digit Consumer Number" },
  { id: "uppcl", category: "electricity", categoryName: "Electricity", name: "UPPCL (Urban / Rural)", state: "Uttar Pradesh", paramLabel: "Account No", paramPlaceholder: "10-digit UPPCL Account ID" },
  { id: "adani_elec", category: "electricity", categoryName: "Electricity", name: "Adani Electricity Mumbai Ltd", state: "Maharashtra", paramLabel: "Consumer Number", paramPlaceholder: "9-digit Consumer ID" },

  // FASTag
  { id: "nhai_fastag", category: "fastag", categoryName: "FASTag", name: "NETC FASTag (Universal Recharge)", state: "Pan-India", paramLabel: "Vehicle VRN / Registration No", paramPlaceholder: "e.g. KA32MB8492 or MH12AB1234" },
  { id: "icici_fastag", category: "fastag", categoryName: "FASTag", name: "ICICI Bank FASTag", state: "Pan-India", paramLabel: "Vehicle Number", paramPlaceholder: "e.g. KA32EA9912" },
  { id: "paytm_fastag", category: "fastag", categoryName: "FASTag", name: "Paytm Payments Bank FASTag", state: "Pan-India", paramLabel: "Vehicle Number / Tag ID", paramPlaceholder: "e.g. KA01MN4512" },
  { id: "sbi_fastag", category: "fastag", categoryName: "FASTag", name: "State Bank of India FASTag", state: "Pan-India", paramLabel: "Vehicle Registration Number", paramPlaceholder: "e.g. KA32Z1049" },

  // Gas & LPG Cylinder
  { id: "indane_lpg", category: "gas", categoryName: "LPG Cylinder & Gas", name: "Indane Gas (Indian Oil)", state: "Pan-India", paramLabel: "Registered Contact / Consumer ID", paramPlaceholder: "10-digit Mobile or 16-digit LPG ID" },
  { id: "bharat_gas", category: "gas", categoryName: "LPG Cylinder & Gas", name: "Bharat Gas (BPCL)", state: "Pan-India", paramLabel: "Registered Mobile Number", paramPlaceholder: "10-digit Mobile Number" },
  { id: "hp_gas", category: "gas", categoryName: "LPG Cylinder & Gas", name: "HP Gas (HPCL)", state: "Pan-India", paramLabel: "Consumer Number & Distributor Code", paramPlaceholder: "e.g. 6-digit Consumer No" },
  { id: "igl_piped", category: "gas", categoryName: "LPG Cylinder & Gas", name: "Indraprastha Gas Limited (Piped)", state: "Delhi NCR", paramLabel: "Business Partner Number (BP No)", paramPlaceholder: "10-digit BP Number" },
  { id: "mgl_piped", category: "gas", categoryName: "LPG Cylinder & Gas", name: "Mahanagar Gas Limited", state: "Maharashtra", paramLabel: "Consumer Number", paramPlaceholder: "12-digit CA Number" },

  // Water
  { id: "kugb_water", category: "water", categoryName: "Water Supply", name: "Kalaburagi City Corp Water Board", state: "Karnataka", paramLabel: "Water Tap Connection / RR No", paramPlaceholder: "e.g. RR-948201" },
  { id: "bwssb_water", category: "water", categoryName: "Water Supply", name: "BWSSB Bangalore Water Supply", state: "Karnataka", paramLabel: "Consumer RR Number", paramPlaceholder: "e.g. W-102948" },
  { id: "djb_water", category: "water", categoryName: "Water Supply", name: "Delhi Jal Board", state: "Delhi", paramLabel: "K No / Consumer Identification", paramPlaceholder: "10-digit K Number" },

  // Loan EMI & Microfinance
  { id: "bajaj_emi", category: "loan_emi", categoryName: "Loan EMI", name: "Bajaj Finance Limited", state: "Pan-India", paramLabel: "Loan Account Number (LAN)", paramPlaceholder: "e.g. L2W482910492" },
  { id: "lt_finance", category: "loan_emi", categoryName: "Loan EMI", name: "L&T Financial Services", state: "Pan-India", paramLabel: "Loan Contract Number", paramPlaceholder: "e.g. LTF00948291" },
  { id: "muthoot", category: "loan_emi", categoryName: "Loan EMI", name: "Muthoot Finance Gold Loan EMI", state: "Pan-India", paramLabel: "Loan Account Number", paramPlaceholder: "14-digit Loan No" },
  { id: "hero_fincorp", category: "loan_emi", categoryName: "Loan EMI", name: "Hero Fincorp Two-Wheeler / Personal", state: "Pan-India", paramLabel: "Application / Agreement ID", paramPlaceholder: "e.g. HFC49201948" },
  { id: "spandana", category: "loan_emi", categoryName: "Loan EMI", name: "Spandana Sphoorty Financial Ltd", state: "Pan-India", paramLabel: "Member Loan ID", paramPlaceholder: "e.g. SPND-49201" },

  // Mobile Postpaid & Prepaid
  { id: "jio_mobile", category: "mobile", categoryName: "Mobile Recharge/Bill", name: "Reliance Jio Infocomm", state: "Pan-India", paramLabel: "10-digit Jio Mobile Number", paramPlaceholder: "e.g. 9845211201" },
  { id: "airtel_mobile", category: "mobile", categoryName: "Mobile Recharge/Bill", name: "Bharti Airtel", state: "Pan-India", paramLabel: "10-digit Airtel Mobile Number", paramPlaceholder: "e.g. 9448144520" },
  { id: "vi_mobile", category: "mobile", categoryName: "Mobile Recharge/Bill", name: "Vodafone Idea (Vi)", state: "Pan-India", paramLabel: "10-digit Vi Mobile Number", paramPlaceholder: "e.g. 9880123456" },
  { id: "bsnl_mobile", category: "mobile", categoryName: "Mobile Recharge/Bill", name: "BSNL Mobile (Prepaid/Postpaid)", state: "Pan-India", paramLabel: "10-digit BSNL Number", paramPlaceholder: "e.g. 9480112233" },

  // DTH
  { id: "tataplay", category: "dth", categoryName: "DTH Recharge", name: "Tata Play (Tata Sky)", state: "Pan-India", paramLabel: "Subscriber ID / Registered Mobile", paramPlaceholder: "10-digit Subscriber ID" },
  { id: "airteldth", category: "dth", categoryName: "DTH Recharge", name: "Airtel Digital TV", state: "Pan-India", paramLabel: "Customer ID", paramPlaceholder: "10-digit Customer ID" },
  { id: "dishtv", category: "dth", categoryName: "DTH Recharge", name: "Dish TV", state: "Pan-India", paramLabel: "Viewing Card (VC) Number", paramPlaceholder: "11-digit VC Number" },
  { id: "sundirect", category: "dth", categoryName: "DTH Recharge", name: "Sun Direct DTH", state: "Pan-India", paramLabel: "Smart Card / CDSN Number", paramPlaceholder: "11-digit Smart Card No" },

  // Insurance Premium
  { id: "lic_india", category: "insurance", categoryName: "Insurance Premium", name: "Life Insurance Corporation of India (LIC)", state: "Pan-India", paramLabel: "Policy Number", paramPlaceholder: "9-digit LIC Policy Number" },
  { id: "hdfc_life", category: "insurance", categoryName: "Insurance Premium", name: "HDFC Life Insurance", state: "Pan-India", paramLabel: "Policy Number & DOB", paramPlaceholder: "8-digit Policy Number" },
  { id: "sbi_life", category: "insurance", categoryName: "Insurance Premium", name: "SBI Life Insurance Co.", state: "Pan-India", paramLabel: "Policy Number", paramPlaceholder: "e.g. 2K0019284" },

  // Municipal Property Tax
  { id: "kalaburagi_muncorp", category: "tax", categoryName: "Municipal Tax", name: "Kalaburagi Mahanagara Palike (Property Tax)", state: "Karnataka", paramLabel: "Property PID Number / SAS No", paramPlaceholder: "e.g. PID-585102-491" },
  { id: "bbmp_tax", category: "tax", categoryName: "Municipal Tax", name: "BBMP Property Tax SAS (Bengaluru)", state: "Karnataka", paramLabel: "10-digit Application PID Number", paramPlaceholder: "e.g. PID10294820" },
];

// ---------------------------------------------------------------------------
// CMS Partners (Cash Management Drop Points)
// ---------------------------------------------------------------------------
export const CMS_PARTNERS: CMSPartner[] = [
  { id: "swiggy", companyName: "Swiggy Delivery Fleet Cash Drop", category: "Food Tech", logoColor: "#fc8019", agentIdLabel: "Swiggy Delivery Partner ID (DE-ID)", commissionPerTxn: 15 },
  { id: "zomato", companyName: "Zomato Rider Cash Deposit", category: "Food Tech", logoColor: "#e23744", agentIdLabel: "Rider ID / Registered Mobile", commissionPerTxn: 15 },
  { id: "delhivery", companyName: "Delhivery Logistics COD Collection", category: "Logistics", logoColor: "#1d1d1d", agentIdLabel: "Field Executive (FE) Employee Code", commissionPerTxn: 25 },
  { id: "shadowfax", companyName: "Shadowfax Technologies", category: "Logistics", logoColor: "#00a5cf", agentIdLabel: "Rider Partner Phone Number", commissionPerTxn: 20 },
  { id: "flipkart", companyName: "Flipkart / Ekart Logistics COD", category: "Ecommerce", logoColor: "#2874f0", agentIdLabel: "Wishmaster FE ID", commissionPerTxn: 25 },
  { id: "ecom_exp", companyName: "Ecom Express Field Collection", category: "Logistics", logoColor: "#800080", agentIdLabel: "Courier Field Executive Code", commissionPerTxn: 20 },
  { id: "creditaccess", companyName: "CreditAccess Grameen (Microfinance)", category: "Microfinance", logoColor: "#00552b", agentIdLabel: "Kendra Loan Officer / Center Code", commissionPerTxn: 35 },
  { id: "spandana_cms", companyName: "Spandana Sphoorty Cash Drop", category: "Microfinance", logoColor: "#e67e22", agentIdLabel: "Field Credit Officer (FCO) Code", commissionPerTxn: 30 },
  { id: "bajaj_cms", companyName: "Bajaj Auto Finance Agency Drop", category: "Fintech", logoColor: "#004080", agentIdLabel: "Collection Agency Officer ID", commissionPerTxn: 30 },
];

// ---------------------------------------------------------------------------
// Commission Slabs (Real Retail Merchant Payout Structure)
// ---------------------------------------------------------------------------
export const AEPS_COMMISSION_SLABS: DigiPayCommissionSlab[] = [
  { minAmount: 100, maxAmount: 499, commission: 0.50, type: "flat", tdsRate: 0.05 },
  { minAmount: 500, maxAmount: 999, commission: 1.50, type: "flat", tdsRate: 0.05 },
  { minAmount: 1000, maxAmount: 1499, commission: 3.00, type: "flat", tdsRate: 0.05 },
  { minAmount: 1500, maxAmount: 1999, commission: 4.50, type: "flat", tdsRate: 0.05 },
  { minAmount: 2000, maxAmount: 2999, commission: 6.00, type: "flat", tdsRate: 0.05 },
  { minAmount: 3000, maxAmount: 10000, commission: 10.00, type: "flat", tdsRate: 0.05 },
];

export const DMT_CHARGES = {
  slab: "0.45% surcharge (Retailer earning 0.15% margin)",
  maxMonthlyLimitPerSender: 25000,
  maxMonthlyLimitKycSender: 200000,
  pennyDropVerificationFee: 2.00, // ₹1 deposited to beneficiary + ₹1 service fee
};

export const BBPS_COMMISSIONS = {
  electricity: 2.00, // flat INR per bill
  water: 1.50,
  gas: 2.50,
  fastag: 0.15, // 0.15%
  loan_emi: 5.00, // flat per EMI collection
  mobile_postpaid: 1.00,
  dth: 1.50,
  insurance: 10.00,
  tax: 5.00,
};

// ---------------------------------------------------------------------------
// Initial Seed Transactions for Merchant Passbook & Day Book
// ---------------------------------------------------------------------------
export const INITIAL_DIGIPAY_TRANSACTIONS: DigiPayTransaction[] = [
  {
    id: "TXN-849201",
    txnId: "DP202608170849201",
    rrn: "623019842019",
    serviceType: "aeps_cash_withdrawal",
    serviceName: "AePS Cash Withdrawal",
    amount: 3000,
    commission: 10.00,
    tds: 0.50,
    netEarning: 9.50,
    status: "SUCCESS",
    timestamp: "10:24 AM, Today",
    customerIdentifier: "XXXX-XXXX-8472",
    customerName: "Rahul S. Patil",
    bankName: "State Bank of India",
    walletDebitedOrCredited: "aeps",
    openingBalance: 12450.00,
    closingBalance: 15459.50,
    operatorRef: "UIDAI-AUTH-OK-94821",
    narration: "Aadhaar Bio-CW SBI • Fingerprint Validated",
    meta: {
      authMode: "Mantra MFS100 RD",
      terminalId: "CSP-KA-585102-01",
      balanceRemaining: "₹18,420.00",
    },
  },
  {
    id: "TXN-849195",
    txnId: "DP202608170849195",
    rrn: "623019841890",
    serviceType: "bbps_electricity",
    serviceName: "GESCOM Electricity Bill",
    amount: 840,
    commission: 2.00,
    tds: 0.10,
    netEarning: 1.90,
    status: "SUCCESS",
    timestamp: "09:50 AM, Today",
    customerIdentifier: "5810294821",
    customerName: "Smt. Shobha K.",
    walletDebitedOrCredited: "main",
    openingBalance: 8500.00,
    closingBalance: 7661.90,
    operatorRef: "GES-BILL-9104820",
    narration: "BBPS GESCOM Bill Payment • Receipt Dispatched",
  },
  {
    id: "TXN-849182",
    txnId: "DP202608170849182",
    rrn: "623019841445",
    serviceType: "dmt_remittance",
    serviceName: "IMPS Money Remittance",
    amount: 5000,
    commission: 7.50,
    tds: 0.38,
    netEarning: 7.12,
    status: "SUCCESS",
    timestamp: "09:15 AM, Today",
    customerIdentifier: "9845211201 (Sender)",
    customerName: "Basavaraj Patil",
    bankName: "Canara Bank",
    walletDebitedOrCredited: "main",
    openingBalance: 13500.00,
    closingBalance: 8507.12,
    operatorRef: "IMPS-UTR-202608179482",
    narration: "IMPS to A/c 019284729182 CNRB • Penny Drop OK",
    meta: {
      beneficiaryName: "Mallikarjun Patil",
      accountMasked: "XXXX-XXXX-9182",
      ifsc: "CNRB0001092",
    },
  },
  {
    id: "TXN-849170",
    txnId: "DP202608170849170",
    rrn: "623019841102",
    serviceType: "cms_cash_drop",
    serviceName: "Swiggy Fleet Cash Collection",
    amount: 2400,
    commission: 15.00,
    tds: 0.75,
    netEarning: 14.25,
    status: "SUCCESS",
    timestamp: "08:42 AM, Today",
    customerIdentifier: "SWIGGY-DE-84920",
    customerName: "Vinod Rathod",
    walletDebitedOrCredited: "main",
    openingBalance: 11085.75,
    closingBalance: 13500.00,
    operatorRef: "SWG-CMS-492019",
    narration: "Swiggy Delivery Partner COD Cash Drop",
  },
];

// ---------------------------------------------------------------------------
// Business Correspondent (BC) Agent Details
// ---------------------------------------------------------------------------
export const BC_AGENT_PROFILE = {
  bcAgentName: "Sri Balaji DTP & Digital Seva Kendra",
  operatorName: "Rahul S. Patil (Certified BC Agent)",
  cspCode: "CSP-KA-585102-0941",
  terminalId: "TERM-MFS-9841",
  sponsorBank: "State Bank of India / Yes Bank NPCI Switch",
  outletAddress: "Shop No. 4, Anand Complex, Near SVP Circle, Station Road, Kalaburagi - 585102",
  pincode: "585102",
  district: "Kalaburagi",
  state: "Karnataka",
  mobile: "+91 90338 94119",
  email: "balajidtp.csc@gmail.com",
  certNo: "BC-NPCI-2024-948201",
  authorizationDate: "14 January 2024",
  validUpto: "31 March 2028",
  linkedSettlementBank: {
    bankName: "State Bank of India",
    accountNumber: "309284729104",
    accountHolder: "Sri Balaji DTP & Cyber Center",
    ifscCode: "SBIN0000849",
    branch: "Station Road Branch, Kalaburagi",
    verified: true,
  },
};
