export interface ComplianceAuditRule {
  id: string;
  label: string;
  description: string;
  passed: boolean;
  auditorRemarks: string;
  auditStandard: string;
}

export interface SchemeApplicationRecord {
  id: string;
  applicationNumber: string;
  schemeId: string;
  schemeName: string;
  schemeCode: string;
  stateId: string;
  stateName: string;
  applicantName: string;
  gender: string;
  age: number;
  category: "General" | "OBC" | "SC" | "ST" | "EWS";
  annualIncome: number;
  landHoldingAcres: number;
  phone: string;
  aadhaarNumber: string; // Masked e.g. XXXX-XXXX-8472
  bankAccountNumber: string;
  bankIfsc: string;
  bankName: string;
  dbtSeeded: boolean;
  biometricScore: number; // 0 - 100
  photoUrl: string;
  submissionDate: string;
  status: "pending_review" | "field_verification" | "compliance_approved" | "sanction_issued" | "dbt_disbursed" | "rejected";
  sanctionOrderNumber?: string;
  sanctionAmount: number;
  dbtUtrNumber?: string;
  auditRules: ComplianceAuditRule[];
  nodalOfficerName?: string;
  nodalOfficerDesignation?: string;
  dscTokenSerial?: string;
  approvalDate?: string;
  fieldOfficerRemarks?: string;
  attachedDocuments: {
    name: string;
    type: string;
    verified: boolean;
  }[];
}

export const INITIAL_SCHEME_APPLICATIONS: SchemeApplicationRecord[] = [
  {
    id: "app-101",
    applicationNumber: "APP/KA/2026/0928421",
    schemeId: "ka-gruha-lakshmi",
    schemeName: "Gruha Lakshmi Scheme",
    schemeCode: "KA-GR-LAKSHMI",
    stateId: "KA",
    stateName: "Karnataka",
    applicantName: "Sunita Ramesh Patil",
    gender: "Female",
    age: 38,
    category: "OBC",
    annualIncome: 95000,
    landHoldingAcres: 1.2,
    phone: "+91 98451 90123",
    aadhaarNumber: "XXXX-XXXX-9482",
    bankAccountNumber: "3082910294821",
    bankIfsc: "SBIN0004921",
    bankName: "State Bank of India (Sedam Branch)",
    dbtSeeded: true,
    biometricScore: 96,
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=500&q=80",
    submissionDate: "2026-10-06 14:32",
    status: "compliance_approved",
    sanctionOrderNumber: "SO/WCD/KA/2026/884920",
    sanctionAmount: 24000,
    dbtUtrNumber: "RBI/PFMS/20261006/894210",
    nodalOfficerName: "K. S. Manjunath (KAS)",
    nodalOfficerDesignation: "Deputy Director, Women & Child Development, Kalaburagi",
    dscTokenSerial: "DSC-EMUDHRA-CLASS3-884920-KA",
    approvalDate: "2026-10-07 10:15",
    auditRules: [
      { id: "uidai_ekyc", label: "UIDAI Aadhaar Biometric e-KYC", description: "Fingerprint & Iris match confidence score >= 85%", passed: true, auditorRemarks: "Biometric score 96% matched against UIDAI Central Identity Repository (CIDR).", auditStandard: "UIDAI Authentication Standard v2.5" },
      { id: "income_cap", label: "Income & IT Return Non-Assessment", description: "Family annual income below ₹2.5 Lakh threshold; non-taxpayer", passed: true, auditorRemarks: "Verified against State Commercial Taxes & Income Tax PAN gateway.", auditStandard: "GoK Finance Dept Circular 14/2023" },
      { id: "domicile_rule", label: "Karnataka Domicile & Ahara Ration Card", description: "Permanent resident female head of family on BPL/AAY card", passed: true, auditorRemarks: "Ahara ration card RC0928421 active with beneficiary listed as female head.", auditStandard: "Nadakacheri AJSK Gazette Rule" },
      { id: "pfms_dbt", label: "NPCI / PFMS Bank Account Seeding", description: "Aadhaar active linked account for DBT credit", passed: true, auditorRemarks: "Aadhaar Payment Bridge (APB) active mapped to State Bank of India.", auditStandard: "PFMS / NPCI Mapper Directive" },
      { id: "dod_privacy", label: "DoD 5220.22-M Data Shredding Compliance", description: "Sensitive PII and raw biometric samples purged from node cache", passed: true, auditorRemarks: "Cryptographic hash stored; raw scan wiped per DoD standard.", auditStandard: "DoD 5220.22-M & IT Act 2000" },
      { id: "stqc_dsc", label: "STQC Digital Signature Token Sign", description: "Approval signed with Class-3 Government Officer Cryptographic Token", passed: true, auditorRemarks: "Digitally signed with hardware DSC Token #884920-KA.", auditStandard: "CCA Guidelines / IT Act Sec 35" },
    ],
    attachedDocuments: [
      { name: "Ahara_BPL_Ration_Card.pdf", type: "Ration Card", verified: true },
      { name: "Aadhaar_eKYC_XML.xml", type: "Aadhaar e-KYC", verified: true },
      { name: "SBI_Passbook_Aadhaar_Seeded.pdf", type: "Bank Passbook", verified: true },
      { name: "Nadakacheri_Income_Certificate.pdf", type: "Income Record", verified: true },
    ],
  },
  {
    id: "app-102",
    applicationNumber: "APP/MH/2026/0481902",
    schemeId: "mh-ladki-bahin",
    schemeName: "Mukhyamantri Majhi Ladki Bahin Yojana",
    schemeCode: "MH-LADKI-BAHIN",
    stateId: "MH",
    stateName: "Maharashtra",
    applicantName: "Pooja Santosh Deshmukh",
    gender: "Female",
    age: 29,
    category: "General",
    annualIncome: 140000,
    landHoldingAcres: 0.8,
    phone: "+91 98220 33411",
    aadhaarNumber: "XXXX-XXXX-4819",
    bankAccountNumber: "5010049281029",
    bankIfsc: "HDFC0000182",
    bankName: "HDFC Bank (Kolhapur Branch)",
    dbtSeeded: true,
    biometricScore: 92,
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80",
    submissionDate: "2026-10-07 09:12",
    status: "pending_review",
    sanctionAmount: 18000,
    auditRules: [
      { id: "uidai_ekyc", label: "UIDAI Aadhaar Biometric e-KYC", description: "Fingerprint & Iris match confidence score >= 85%", passed: true, auditorRemarks: "Live selfie & Aadhaar OTP verified; 92% confidence.", auditStandard: "UIDAI Authentication Standard v2.5" },
      { id: "income_cap", label: "Income & IT Return Non-Assessment", description: "Family annual income below ₹2.5 Lakh threshold; non-taxpayer", passed: true, auditorRemarks: "Aaple Sarkar Tahsil income certificate ₹1.40 Lakh attached.", auditStandard: "MahaGov GR WCD-2024/CR-102" },
      { id: "domicile_rule", label: "Maharashtra Domicile & Ration Card", description: "Permanent resident female citizen holding domicile", passed: true, auditorRemarks: "Kolhapur District Tahsil Domicile Certificate attached.", auditStandard: "MahaOnline Citizen Rule" },
      { id: "pfms_dbt", label: "NPCI / PFMS Bank Account Seeding", description: "Aadhaar active linked account for DBT credit", passed: true, auditorRemarks: "HDFC account NPCI active.", auditStandard: "PFMS / NPCI Mapper Directive" },
      { id: "dod_privacy", label: "DoD 5220.22-M Data Shredding Compliance", description: "Sensitive PII and raw biometric samples purged from node cache", passed: true, auditorRemarks: "Transient KYC session memory sanitized.", auditStandard: "DoD 5220.22-M & IT Act 2000" },
      { id: "stqc_dsc", label: "STQC Digital Signature Token Sign", description: "Approval signed with Class-3 Government Officer Cryptographic Token", passed: false, auditorRemarks: "Awaiting Nodal Tehsildar DSC token PIN entry.", auditStandard: "CCA Guidelines / IT Act Sec 35" },
    ],
    attachedDocuments: [
      { name: "AapleSarkar_Domicile_Cert.pdf", type: "Domicile", verified: true },
      { name: "Kolhapur_Tahsil_Income.pdf", type: "Income", verified: true },
      { name: "Aadhaar_Card_Front_Back.pdf", type: "Identity", verified: true },
    ],
  },
  {
    id: "app-103",
    applicationNumber: "APP/OD/2026/0772183",
    schemeId: "od-subhadra",
    schemeName: "Subhadra Yojana",
    schemeCode: "OD-SUBHADRA",
    stateId: "OD",
    stateName: "Odisha",
    applicantName: "Rashmita Priyadarshini Mohanty",
    gender: "Female",
    age: 34,
    category: "General",
    annualIncome: 110000,
    landHoldingAcres: 0.5,
    phone: "+91 94370 12894",
    aadhaarNumber: "XXXX-XXXX-7721",
    bankAccountNumber: "2019482019284",
    bankIfsc: "UBIN0532184",
    bankName: "Union Bank of India (Cuttack)",
    dbtSeeded: true,
    biometricScore: 98,
    photoUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&h=500&q=80",
    submissionDate: "2026-10-06 18:40",
    status: "sanction_issued",
    sanctionOrderNumber: "SO/SUBHADRA/OD/2026/90214",
    sanctionAmount: 50000,
    dbtUtrNumber: "UBI/PFMS/20261007/004928",
    nodalOfficerName: "Dr. B. K. Jena (OAS)",
    nodalOfficerDesignation: "Additional District Magistrate, Cuttack",
    dscTokenSerial: "DSC-PROXKEY-CLASS3-OD-90214",
    approvalDate: "2026-10-07 11:30",
    auditRules: [
      { id: "uidai_ekyc", label: "UIDAI Aadhaar Biometric e-KYC", description: "Fingerprint & Iris match confidence score >= 85%", passed: true, auditorRemarks: "98% biometric match across UIDAI RD service.", auditStandard: "UIDAI Authentication Standard v2.5" },
      { id: "income_cap", label: "Income & IT Return Non-Assessment", description: "Family annual income below ₹2.5 Lakh threshold; non-taxpayer", passed: true, auditorRemarks: "NFSA/SFSS ration card verified against Odisha Food portal.", auditStandard: "Odisha Gazette Subhadra Guidelines" },
      { id: "domicile_rule", label: "Odisha Domicile & NFSA Ration Card", description: "Permanent resident female citizen of Odisha", passed: true, auditorRemarks: "e-District Odisha Resident Certificate verified.", auditStandard: "Odisha One 5T Framework" },
      { id: "pfms_dbt", label: "NPCI / PFMS Bank Account Seeding", description: "Aadhaar active linked account for DBT credit", passed: true, auditorRemarks: "DBT successfully credited via PFMS APB transfer.", auditStandard: "PFMS / NPCI Mapper Directive" },
      { id: "dod_privacy", label: "DoD 5220.22-M Data Shredding Compliance", description: "Sensitive PII and raw biometric samples purged from node cache", passed: true, auditorRemarks: "Compliant with DoD 5220.22-M shredding standards.", auditStandard: "DoD 5220.22-M & IT Act 2000" },
      { id: "stqc_dsc", label: "STQC Digital Signature Token Sign", description: "Approval signed with Class-3 Government Officer Cryptographic Token", passed: true, auditorRemarks: "Signed with OAS Class-3 DSC Token.", auditStandard: "CCA Guidelines / IT Act Sec 35" },
    ],
    attachedDocuments: [
      { name: "Odisha_NFSA_Ration_Card.pdf", type: "Ration Card", verified: true },
      { name: "Aadhaar_Biometric_Consent.pdf", type: "e-KYC", verified: true },
      { name: "UBI_Bank_Passbook.pdf", type: "Bank Account", verified: true },
    ],
  },
  {
    id: "app-104",
    applicationNumber: "APP/TG/2026/0331904",
    schemeId: "tg-rythu-bharosa",
    schemeName: "Rythu Bharosa Investment Support",
    schemeCode: "TG-RYTHU-BHAROSA",
    stateId: "TG",
    stateName: "Telangana",
    applicantName: "G. V. Malleshwar Rao",
    gender: "Male",
    age: 52,
    category: "OBC",
    annualIncome: 180000,
    landHoldingAcres: 4.5,
    phone: "+91 99801 88712",
    aadhaarNumber: "XXXX-XXXX-3319",
    bankAccountNumber: "6210492810928",
    bankIfsc: "SBIN0020194",
    bankName: "State Bank of India (Warangal Rural)",
    dbtSeeded: true,
    biometricScore: 89,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=500&q=80",
    submissionDate: "2026-10-07 08:30",
    status: "field_verification",
    sanctionAmount: 30000,
    auditRules: [
      { id: "uidai_ekyc", label: "UIDAI Aadhaar Biometric e-KYC", description: "Fingerprint & Iris match confidence score >= 85%", passed: true, auditorRemarks: "Biometric verification successful (89%).", auditStandard: "UIDAI Authentication Standard v2.5" },
      { id: "income_cap", label: "Dharani Land Records Title Verification", description: "Pattadar passbook active and matching survey numbers", passed: true, auditorRemarks: "Dharani Land Survey Gata #142/A verified (4.5 Acres).", auditStandard: "Dharani Portal Act 2020" },
      { id: "domicile_rule", label: "Telangana Resident & Cultivator Check", description: "Active agricultural land cultivating status", passed: false, auditorRemarks: "Field inspection pending by Village Revenue Officer (VRO) to confirm standing crop.", auditStandard: "Agriculture Dept Protocol" },
      { id: "pfms_dbt", label: "NPCI / PFMS Bank Account Seeding", description: "Aadhaar active linked account for DBT credit", passed: true, auditorRemarks: "SBI account ready for DBT transfer.", auditStandard: "PFMS / NPCI Mapper Directive" },
      { id: "dod_privacy", label: "DoD 5220.22-M Data Shredding Compliance", description: "Sensitive PII and raw biometric samples purged from node cache", passed: true, auditorRemarks: "Transient files encrypted and purged.", auditStandard: "DoD 5220.22-M & IT Act 2000" },
      { id: "stqc_dsc", label: "STQC Digital Signature Token Sign", description: "Approval signed with Class-3 Government Officer Cryptographic Token", passed: false, auditorRemarks: "Pending post-field inspection approval.", auditStandard: "CCA Guidelines / IT Act Sec 35" },
    ],
    attachedDocuments: [
      { name: "Dharani_Pattadar_Passbook_142A.pdf", type: "Land Title", verified: true },
      { name: "Aadhaar_Copy.pdf", type: "Identity", verified: true },
    ],
  },
  {
    id: "app-105",
    applicationNumber: "APP/MP/2026/0612984",
    schemeId: "mp-ladli-behna",
    schemeName: "Mukhyamantri Ladli Behna Yojana",
    schemeCode: "MP-LADLI-BEHNA",
    stateId: "MP",
    stateName: "Madhya Pradesh",
    applicantName: "Mamta Kamlesh Verma",
    gender: "Female",
    age: 32,
    category: "SC",
    annualIncome: 80000,
    landHoldingAcres: 0.0,
    phone: "+91 94250 88219",
    aadhaarNumber: "XXXX-XXXX-6129",
    bankAccountNumber: "1049281092810",
    bankIfsc: "PUNB0182900",
    bankName: "Punjab National Bank (Bhopal MP Nagar)",
    dbtSeeded: true,
    biometricScore: 94,
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=500&q=80",
    submissionDate: "2026-10-06 11:20",
    status: "dbt_disbursed",
    sanctionOrderNumber: "SO/LADLI/MP/2026/19402",
    sanctionAmount: 15000,
    dbtUtrNumber: "PNB/PFMS/20261006/994201",
    nodalOfficerName: "Shailendra Tiwari (IAS)",
    nodalOfficerDesignation: "District Collector & Magistrate, Bhopal",
    dscTokenSerial: "DSC-SAFESIGN-CLASS3-MP-19402",
    approvalDate: "2026-10-06 17:45",
    auditRules: [
      { id: "uidai_ekyc", label: "UIDAI Aadhaar Biometric e-KYC", description: "Fingerprint & Iris match confidence score >= 85%", passed: true, auditorRemarks: "94% score matched.", auditStandard: "UIDAI Authentication Standard v2.5" },
      { id: "income_cap", label: "Samagra ID & Non-Taxpayer Compliance", description: "Family annual income below ₹2.5 Lakh; No 4-wheeler vehicle", passed: true, auditorRemarks: "Samagra portal e-KYC completed. No 4-wheeler registered in RTO database.", auditStandard: "Samagra Governance Protocol" },
      { id: "domicile_rule", label: "Madhya Pradesh Domicile & Resident Status", description: "Permanent resident woman holding valid Samagra family ID", passed: true, auditorRemarks: "Permanent resident verified.", auditStandard: "MP Lok Seva Gazette" },
      { id: "pfms_dbt", label: "NPCI / PFMS Bank Account Seeding", description: "Aadhaar active linked account for DBT credit", passed: true, auditorRemarks: "₹1,250 monthly DBT transferred into PNB account.", auditStandard: "PFMS / NPCI Mapper Directive" },
      { id: "dod_privacy", label: "DoD 5220.22-M Data Shredding Compliance", description: "Sensitive PII and raw biometric samples purged from node cache", passed: true, auditorRemarks: "DoD 5220.22-M wiping validated.", auditStandard: "DoD 5220.22-M & IT Act 2000" },
      { id: "stqc_dsc", label: "STQC Digital Signature Token Sign", description: "Approval signed with Class-3 Government Officer Cryptographic Token", passed: true, auditorRemarks: "Signed with Collector Class-3 DSC Token.", auditStandard: "CCA Guidelines / IT Act Sec 35" },
    ],
    attachedDocuments: [
      { name: "Samagra_Family_Card.pdf", type: "Samagra ID", verified: true },
      { name: "PNB_Aadhaar_Passbook.pdf", type: "Bank Account", verified: true },
    ],
  },
];
