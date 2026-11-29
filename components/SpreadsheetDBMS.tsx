import React, { useState, useMemo, useRef } from "react";
import {
  Table, Database, Shield, Lock, Unlock, UserCheck, Key, User,
  Plus, Trash2, Edit3, Download, Upload, Search, Filter, ArrowUpDown,
  Check, X, FileText, IndianRupee, Calendar, Hash, Phone, Mail,
  Paperclip, CheckCircle2, AlertTriangle, Sparkles, RefreshCw, Eye,
  Copy, Layers, ArrowRight, ShieldCheck, ChevronDown, Save, ExternalLink,
  FileSpreadsheet, CheckSquare, Square, Undo2, SlidersHorizontal, Settings,
  ArrowRightLeft, FileUp, MoreHorizontal
} from "lucide-react";
import confetti from "canvas-confetti";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

export type DataType =
  | "text"
  | "number"
  | "currency"
  | "date"
  | "select"
  | "boolean"
  | "file"
  | "phone"
  | "email";

export interface ColumnDef {
  key: string;
  label: string;
  type: DataType;
  options?: string[]; // for select
  readOnly?: boolean;
  required?: boolean;
  isCustom?: boolean;
}

export interface SaaSUserRole {
  id: string;
  name: string;
  email: string;
  roleKey: "super_admin" | "tenant_owner" | "operator" | "cashier" | "auditor";
  roleTitle: string;
  avatarBg: string;
  badgeColor: string;
  token: string;
  ip: string;
  permissions: {
    canRead: boolean;
    canWrite: boolean;
    canDelete: boolean;
    canAddColumn: boolean;
    canExport: boolean;
    canManageRoles: boolean;
  };
}

export const SAAS_ROLES: SaaSUserRole[] = [
  {
    id: "usr_01",
    name: "Vikram Singhania (Super Admin)",
    email: "admin@trueprintongo.in",
    roleKey: "super_admin",
    roleTitle: "Platform Super Admin & Owner",
    avatarBg: "from-cyan-500 to-blue-600",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
    token: "tpgo_live_sec_994a2b919fe0c",
    ip: "103.21.144.18 (HQ Gateway)",
    permissions: {
      canRead: true,
      canWrite: true,
      canDelete: true,
      canAddColumn: true,
      canExport: true,
      canManageRoles: true,
    },
  },
  {
    id: "usr_02",
    name: "Rajesh Sharma (Store Owner)",
    email: "sharma.xerox@trueprintongo.in",
    roleKey: "tenant_owner",
    roleTitle: "Tenant Store Owner / Franchise",
    avatarBg: "from-emerald-500 to-teal-600",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    token: "tpgo_tnt_balaji_7782ac",
    ip: "192.168.1.104 (Counter Main)",
    permissions: {
      canRead: true,
      canWrite: true,
      canDelete: true,
      canAddColumn: true,
      canExport: true,
      canManageRoles: false,
    },
  },
  {
    id: "usr_03",
    name: "Rahul Verma (DTP Operator)",
    email: "operator.rahul@trueprintongo.in",
    roleKey: "operator",
    roleTitle: "Counter Operator / DTP Specialist",
    avatarBg: "from-amber-500 to-orange-600",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    token: "tpgo_opr_shift1_3321bf",
    ip: "192.168.1.108 (Spooler Node 2)",
    permissions: {
      canRead: true,
      canWrite: true,
      canDelete: false,
      canAddColumn: false,
      canExport: false,
      canManageRoles: false,
    },
  },
  {
    id: "usr_04",
    name: "Priya Nair (Cashier & Billing)",
    email: "cashier.priya@trueprintongo.in",
    roleKey: "cashier",
    roleTitle: "Accounts & Cashier Desk",
    avatarBg: "from-purple-500 to-pink-600",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    token: "tpgo_csh_desk_5510ef",
    ip: "192.168.1.112 (BharatQR POS)",
    permissions: {
      canRead: true,
      canWrite: true,
      canDelete: false,
      canAddColumn: false,
      canExport: true,
      canManageRoles: false,
    },
  },
  {
    id: "usr_05",
    name: "Inspector STQC (Auditor)",
    email: "auditor.stqc@gov.in",
    roleKey: "auditor",
    roleTitle: "STQC Compliance & DoD Auditor",
    avatarBg: "from-rose-500 to-red-600",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/40",
    token: "tpgo_aud_gov_8820ac",
    ip: "164.100.24.5 (NIC Govt Subnet)",
    permissions: {
      canRead: true,
      canWrite: false,
      canDelete: false,
      canAddColumn: false,
      canExport: true,
      canManageRoles: false,
    },
  },
];

export interface SheetData {
  name: string;
  icon: string;
  columns: ColumnDef[];
  rows: any[];
}

// Initial Collections / Sheets
const INITIAL_SHEETS: Record<string, SheetData> = {
  print_jobs: {
    name: "Print_Jobs_Ledger",
    icon: "🖨️",
    columns: [
      { key: "id", label: "Job ID", type: "text", readOnly: true, required: true },
      { key: "customerName", label: "Customer Name", type: "text", required: true },
      { key: "phone", label: "Contact Phone", type: "phone" },
      { key: "file", label: "Attachment File", type: "file" },
      { key: "specs", label: "Format Specs", type: "text" },
      { key: "pages", label: "Pages", type: "number" },
      { key: "copies", label: "Copies", type: "number" },
      { key: "rate", label: "Unit Rate (₹)", type: "currency" },
      { key: "total", label: "Total Amount (₹)", type: "currency" },
      { key: "paymentMode", label: "Payment Mode", type: "select", options: ["UPI BharatQR", "Cash Drawer", "ePOGpay Micro-ATM", "Pending"] },
      { key: "status", label: "Job Status", type: "select", options: ["Printing", "Queued", "Completed", "Delivered", "Cancelled"] },
      { key: "shredded", label: "DoD Shredded?", type: "boolean" },
      { key: "timestamp", label: "Timestamp", type: "date" },
    ],
    rows: [
      {
        id: "JOB-401",
        customerName: "Siddharth Verma",
        phone: "+91 98451 90123",
        file: "Project_Thesis_Final_v3.pdf",
        specs: "A4 Color 100 GSM Bond",
        pages: 48,
        copies: 2,
        rate: 8,
        total: 768,
        paymentMode: "UPI BharatQR",
        status: "Completed",
        shredded: true,
        timestamp: "2026-10-07 09:30",
      },
      {
        id: "JOB-402",
        customerName: "Kavita Hegde",
        phone: "+91 94481 22345",
        file: "Aadhaar_PVC_Print.pdf",
        specs: "CR-80 PVC Smart Card UV",
        pages: 1,
        copies: 1,
        rate: 50,
        total: 50,
        paymentMode: "UPI BharatQR",
        status: "Printing",
        shredded: false,
        timestamp: "2026-10-07 10:15",
      },
      {
        id: "JOB-403",
        customerName: "Abdul Rahman",
        phone: "+91 99801 88712",
        file: "Court_Affidavit_Stamp.docx",
        specs: "Legal Green Paper B&W",
        pages: 4,
        copies: 5,
        rate: 3,
        total: 60,
        paymentMode: "Cash Drawer",
        status: "Queued",
        shredded: false,
        timestamp: "2026-10-07 10:45",
      },
      {
        id: "JOB-404",
        customerName: "Ananya Deshmukh",
        phone: "+91 98220 33411",
        file: "Architectural_BluePrint_A1.dwg",
        specs: "A1 Plotter Blueprint 80GSM",
        pages: 3,
        copies: 1,
        rate: 120,
        total: 360,
        paymentMode: "UPI BharatQR",
        status: "Delivered",
        shredded: true,
        timestamp: "2026-10-07 11:20",
      },
      {
        id: "JOB-405",
        customerName: "Mohan Kumar (CA)",
        phone: "+91 98440 77123",
        file: "Audit_Report_Spiral_Bind.pdf",
        specs: "A4 B&W Duplex Spiral Binding",
        pages: 120,
        copies: 3,
        rate: 2,
        total: 720,
        paymentMode: "ePOGpay Micro-ATM",
        status: "Completed",
        shredded: true,
        timestamp: "2026-10-07 12:05",
      },
    ],
  },
  inventory: {
    name: "Paper_&_Toner_Stock",
    icon: "📦",
    columns: [
      { key: "sku", label: "Stock SKU", type: "text", readOnly: true },
      { key: "item", label: "Item Description", type: "text" },
      { key: "category", label: "Category", type: "select", options: ["Paper Reams", "Toner Cartridges", "Spiral Coils", "Lamination Film", "PVC Cards"] },
      { key: "stockQty", label: "Stock Qty", type: "number" },
      { key: "unit", label: "Unit", type: "text" },
      { key: "reorderLevel", label: "Reorder Alert", type: "number" },
      { key: "costPrice", label: "Unit Cost (₹)", type: "currency" },
      { key: "status", label: "Stock Health", type: "select", options: ["In Stock", "Low Alert", "Critical Reorder"] },
      { key: "supplier", label: "Vendor / Supplier", type: "text" },
    ],
    rows: [
      {
        sku: "PAP-A4-75",
        item: "JK Copier A4 Paper 75 GSM (Ream of 500)",
        category: "Paper Reams",
        stockQty: 48,
        unit: "Reams",
        reorderLevel: 15,
        costPrice: 285,
        status: "In Stock",
        supplier: "Ballarpur Paper Agency, Hubli",
      },
      {
        sku: "PAP-LGL-80",
        item: "Century Green Legal Paper 80 GSM",
        category: "Paper Reams",
        stockQty: 8,
        unit: "Reams",
        reorderLevel: 10,
        costPrice: 340,
        status: "Low Alert",
        supplier: "Shree Venkateshwara Traders",
      },
      {
        sku: "TNR-HP-12A",
        item: "HP LaserJet 12A / 1020 Toner High-Yield",
        category: "Toner Cartridges",
        stockQty: 12,
        unit: "Cartridges",
        reorderLevel: 4,
        costPrice: 750,
        status: "In Stock",
        supplier: "ProDot National Dist.",
      },
      {
        sku: "PVC-CR80",
        item: "CR-80 Inkjet Blank PVC Cards (Box of 250)",
        category: "PVC Cards",
        stockQty: 2,
        unit: "Boxes",
        reorderLevel: 3,
        costPrice: 1250,
        status: "Critical Reorder",
        supplier: "SmartTech ID Systems Bengaluru",
      },
    ],
  },
  tenant_stores: {
    name: "Franchise_Tenants",
    icon: "🏪",
    columns: [
      { key: "tenantId", label: "Tenant ID", type: "text", readOnly: true },
      { key: "storeName", label: "Store Name", type: "text" },
      { key: "city", label: "City & Region", type: "text" },
      { key: "plan", label: "SaaS Plan", type: "select", options: ["Micro Store (Free)", "Retail Pro (₹799/mo)", "Enterprise Multi-Counter (₹2499/mo)"] },
      { key: "machines", label: "Active Printers", type: "number" },
      { key: "monthlyPrints", label: "Monthly Volume", type: "number" },
      { key: "licenseStatus", label: "License Status", type: "select", options: ["Active Live", "Trial Expiring", "Renewal Overdue"] },
      { key: "ownerContact", label: "Owner WhatsApp", type: "phone" },
    ],
    rows: [
      {
        tenantId: "TNT-BLR-01",
        storeName: "Sri Balaji DTP, Xerox & Cyber Center",
        city: "Bengaluru, Karnataka",
        plan: "Retail Pro (₹799/mo)",
        machines: 5,
        monthlyPrints: 14200,
        licenseStatus: "Active Live",
        ownerContact: "+91 98451 11223",
      },
      {
        tenantId: "TNT-MUM-02",
        storeName: "Venkateshwara High-Speed Jumbo Xerox",
        city: "Mumbai, Maharashtra",
        plan: "Enterprise Multi-Counter (₹2499/mo)",
        machines: 11,
        monthlyPrints: 48500,
        licenseStatus: "Active Live",
        ownerContact: "+91 98200 44556",
      },
      {
        tenantId: "TNT-DEL-03",
        storeName: "Rajdhani Court Documentation & Color Xerox",
        city: "Tis Hazari, Delhi",
        plan: "Retail Pro (₹799/mo)",
        machines: 4,
        monthlyPrints: 9800,
        licenseStatus: "Trial Expiring",
        ownerContact: "+91 98110 99887",
      },
    ],
  },
  transactions: {
    name: "UPI_&_Cash_Settlements",
    icon: "💳",
    columns: [
      { key: "txnId", label: "Txn ID", type: "text", readOnly: true },
      { key: "jobRef", label: "Job Ref", type: "text" },
      { key: "amount", label: "Base Amount (₹)", type: "currency" },
      { key: "gst", label: "GST 18% (₹)", type: "currency" },
      { key: "grandTotal", label: "Grand Total (₹)", type: "currency" },
      { key: "mode", label: "Mode", type: "select", options: ["UPI BharatQR", "Cash Counter", "ePOGpay Micro-ATM"] },
      { key: "settled", label: "Settlement Status", type: "select", options: ["Settled", "Pending Bank Nodal", "Drawer Cash"] },
      { key: "operator", label: "Operator", type: "text" },
    ],
    rows: [
      {
        txnId: "TXN-9021",
        jobRef: "JOB-401",
        amount: 650.84,
        gst: 117.16,
        grandTotal: 768.0,
        mode: "UPI BharatQR",
        settled: "Settled",
        operator: "Priya Nair",
      },
      {
        txnId: "TXN-9022",
        jobRef: "JOB-402",
        amount: 42.37,
        gst: 7.63,
        grandTotal: 50.0,
        mode: "UPI BharatQR",
        settled: "Settled",
        operator: "Rahul Verma",
      },
      {
        txnId: "TXN-9023",
        jobRef: "JOB-403",
        amount: 50.85,
        gst: 9.15,
        grandTotal: 60.0,
        mode: "Cash Counter",
        settled: "Drawer Cash",
        operator: "Rajesh Sharma",
      },
    ],
  },
};

interface Props {
  currentLang?: string;
}

export const SpreadsheetDBMS: React.FC<Props> = ({ currentLang = "en" }) => {
  const [sheets, setSheets] = useState<Record<string, SheetData>>(INITIAL_SHEETS);
  const [activeSheetKey, setActiveSheetKey] = useState<string>("print_jobs");
  const [currentUser, setCurrentUser] = useState<SaaSUserRole>(SAAS_ROLES[0]);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);

  // Multi-row selection for batch operations
  const [selectedRowIndices, setSelectedRowIndices] = useState<number[]>([]);

  // Editing single cell state
  const [editingCell, setEditingCell] = useState<{ rowIndex: number; colKey: string } | null>(null);
  const [cellEditValue, setCellEditValue] = useState<any>("");

  // Download / Export Modal States
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<"excel" | "csv" | "tsv" | "json" | "backup" | "template">("excel");
  const [exportScope, setExportScope] = useState<"all" | "filtered" | "selected">("all");
  const [customExportFilename, setCustomExportFilename] = useState("");

  // Upload / Import Modal States
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadTab, setUploadTab] = useState<"file" | "paste">("file");
  const [uploadRawText, setUploadRawText] = useState("");
  const [uploadFileName, setUploadFileName] = useState("");
  const [uploadParsedHeaders, setUploadParsedHeaders] = useState<string[]>([]);
  const [uploadParsedRows, setUploadParsedRows] = useState<any[]>([]);
  const [uploadMode, setUploadMode] = useState<"append" | "replace" | "new_sheet">("append");
  const [newSheetName, setNewSheetName] = useState("");
  const [uploadColumnMapping, setUploadColumnMapping] = useState<Record<string, string>>({});
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Full Row Edit Modal
  const [isRowEditModalOpen, setIsRowEditModalOpen] = useState(false);
  const [editingRowIndexInSheet, setEditingRowIndexInSheet] = useState<number | null>(null);
  const [rowEditFormData, setRowEditFormData] = useState<any>({});

  // Bulk Edit Modal
  const [isBulkEditModalOpen, setIsBulkEditModalOpen] = useState(false);
  const [bulkEditColKey, setBulkEditColKey] = useState<string>("");
  const [bulkEditVal, setBulkEditVal] = useState<any>("");

  // Find and Replace Modal
  const [isFindReplaceModalOpen, setIsFindReplaceModalOpen] = useState(false);
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [findColKey, setFindColKey] = useState<string>("all");
  const [findMatchCase, setFindMatchCase] = useState(false);

  // Add Column Modal State
  const [isAddColModalOpen, setIsAddColModalOpen] = useState(false);
  const [newColKey, setNewColKey] = useState("");
  const [newColLabel, setNewColLabel] = useState("");
  const [newColType, setNewColType] = useState<DataType>("text");
  const [newColDefault, setNewColDefault] = useState("");

  // Manage Columns Modal State
  const [isManageColsModalOpen, setIsManageColsModalOpen] = useState(false);
  const [renamingColKey, setRenamingColKey] = useState<string | null>(null);
  const [renamedLabel, setRenamedLabel] = useState("");

  const currentSheet = sheets[activeSheetKey] || sheets.print_jobs;

  // Filtered & Sorted Rows
  const processedRows = useMemo(() => {
    let result = [...currentSheet.rows];

    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter((row) =>
        Object.values(row).some((val) =>
          String(val).toLowerCase().includes(q)
        )
      );
    }

    // Sort
    if (sortColumn) {
      result.sort((a, b) => {
        const valA = a[sortColumn];
        const valB = b[sortColumn];
        if (valA === valB) return 0;
        if (valA == null) return 1;
        if (valB == null) return -1;
        if (typeof valA === "number" && typeof valB === "number") {
          return sortDirection === "asc" ? valA - valB : valB - valA;
        }
        return sortDirection === "asc"
          ? String(valA).localeCompare(String(valB))
          : String(valB).localeCompare(String(valA));
      });
    }

    return result;
  }, [currentSheet.rows, searchTerm, sortColumn, sortDirection]);

  // Aggregate Calculations
  const aggregates = useMemo(() => {
    const numericCols = currentSheet.columns.filter(
      (c) => c.type === "number" || c.type === "currency"
    );
    const aggs: Record<string, { sum: number; avg: number }> = {};
    numericCols.forEach((c) => {
      let sum = 0;
      let count = 0;
      currentSheet.rows.forEach((r) => {
        const val = Number(r[c.key]);
        if (!isNaN(val)) {
          sum += val;
          count++;
        }
      });
      aggs[c.key] = {
        sum,
        avg: count > 0 ? sum / count : 0,
      };
    });
    return aggs;
  }, [currentSheet]);

  // Checkbox multi-selection handlers
  const isAllSelected = processedRows.length > 0 && selectedRowIndices.length === processedRows.length;

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedRowIndices([]);
    } else {
      setSelectedRowIndices(processedRows.map((_, i) => i));
    }
  };

  const handleToggleRowSelect = (index: number) => {
    setSelectedRowIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  // Inline Cell Editing
  const handleStartEdit = (rowIndex: number, colKey: string, currentValue: any) => {
    if (!currentUser.permissions.canWrite) {
      playIndianLanguageVoiceAnnouncement("Permission denied. Read-only user cannot modify database records.", currentLang);
      return;
    }
    const colDef = currentSheet.columns.find((c) => c.key === colKey);
    if (colDef?.readOnly) return;

    setEditingCell({ rowIndex, colKey });
    setCellEditValue(currentValue ?? "");
  };

  const handleSaveCell = () => {
    if (!editingCell) return;
    const { rowIndex, colKey } = editingCell;
    const colDef = currentSheet.columns.find((c) => c.key === colKey);

    let parsedVal: any = cellEditValue;
    if (colDef?.type === "number" || colDef?.type === "currency") {
      parsedVal = Number(cellEditValue) || 0;
    } else if (colDef?.type === "boolean") {
      parsedVal = Boolean(cellEditValue);
    }

    setSheets((prev) => {
      const updatedRows = [...prev[activeSheetKey].rows];
      const targetRow = { ...updatedRows[rowIndex] };
      targetRow[colKey] = parsedVal;

      // Auto formula re-calculation for print jobs
      if (activeSheetKey === "print_jobs" && (colKey === "pages" || colKey === "copies" || colKey === "rate")) {
        const p = Number(colKey === "pages" ? parsedVal : targetRow.pages) || 1;
        const c = Number(colKey === "copies" ? parsedVal : targetRow.copies) || 1;
        const r = Number(colKey === "rate" ? parsedVal : targetRow.rate) || 2;
        targetRow.total = p * c * r;
      }

      updatedRows[rowIndex] = targetRow;
      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          rows: updatedRows,
        },
      };
    });

    setEditingCell(null);
  };

  // Row Manipulation Handlers
  const handleAddRow = () => {
    if (!currentUser.permissions.canWrite) {
      alert("Permission denied: You do not have write permissions for this tenant.");
      return;
    }

    const newId = `REC-${Math.floor(100 + Math.random() * 900)}`;
    const newRow: any = { id: newId, custId: newId, sku: newId, txnId: newId };

    currentSheet.columns.forEach((col) => {
      if (newRow[col.key] !== undefined) return;
      if (col.type === "number" || col.type === "currency") newRow[col.key] = 0;
      else if (col.type === "boolean") newRow[col.key] = false;
      else if (col.type === "select") newRow[col.key] = col.options?.[0] || "";
      else newRow[col.key] = "";
    });

    setSheets((prev) => ({
      ...prev,
      [activeSheetKey]: {
        ...prev[activeSheetKey],
        rows: [newRow, ...prev[activeSheetKey].rows],
      },
    }));

    try {
      confetti({ particleCount: 30, spread: 40, origin: { y: 0.6 } });
    } catch {}
  };

  const handleDeleteRow = (rowIndex: number) => {
    if (!currentUser.permissions.canDelete) {
      alert(`Role ${currentUser.roleTitle} is not authorized to delete records. Requires Super Admin or Store Owner.`);
      return;
    }
    setSheets((prev) => ({
      ...prev,
      [activeSheetKey]: {
        ...prev[activeSheetKey],
        rows: prev[activeSheetKey].rows.filter((_, idx) => idx !== rowIndex),
      },
    }));
    setSelectedRowIndices((prev) => prev.filter((i) => i !== rowIndex));
  };

  // Full Row Edit Modal Handlers
  const handleOpenRowEditModal = (rowIndex: number) => {
    if (!currentUser.permissions.canWrite) {
      alert("Permission denied: Read-only accounts cannot modify database records.");
      return;
    }
    const row = currentSheet.rows[rowIndex];
    setEditingRowIndexInSheet(rowIndex);
    setRowEditFormData({ ...row });
    setIsRowEditModalOpen(true);
  };

  const handleSaveRowEditModal = () => {
    if (editingRowIndexInSheet === null) return;
    const updated = { ...rowEditFormData };

    // Print job formula recalculation
    if (activeSheetKey === "print_jobs") {
      const p = Number(updated.pages) || 1;
      const c = Number(updated.copies) || 1;
      const r = Number(updated.rate) || 2;
      updated.total = p * c * r;
    }

    setSheets((prev) => {
      const updatedRows = [...prev[activeSheetKey].rows];
      updatedRows[editingRowIndexInSheet] = updated;
      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          rows: updatedRows,
        },
      };
    });

    setIsRowEditModalOpen(false);
    playIndianLanguageVoiceAnnouncement("Record updated successfully", currentLang);
  };

  // Bulk Operations Handlers
  const handleBulkDeleteSelected = () => {
    if (!currentUser.permissions.canDelete) {
      alert("Permission denied: You need Super Admin or Store Owner role to bulk delete.");
      return;
    }
    if (selectedRowIndices.length === 0) return;
    if (!confirm(`Are you sure you want to delete ${selectedRowIndices.length} selected records?`)) return;

    setSheets((prev) => ({
      ...prev,
      [activeSheetKey]: {
        ...prev[activeSheetKey],
        rows: prev[activeSheetKey].rows.filter((_, idx) => !selectedRowIndices.includes(idx)),
      },
    }));

    setSelectedRowIndices([]);
    playIndianLanguageVoiceAnnouncement(`Deleted ${selectedRowIndices.length} records`, currentLang);
  };

  const handleBulkDuplicateSelected = () => {
    if (!currentUser.permissions.canWrite) {
      alert("Permission denied: Write permissions required.");
      return;
    }
    const cloned = selectedRowIndices.map((idx) => {
      const original = currentSheet.rows[idx];
      const newId = `REC-${Math.floor(100 + Math.random() * 900)}`;
      return {
        ...original,
        id: newId,
        custId: newId,
        sku: newId,
        txnId: newId,
      };
    });

    setSheets((prev) => ({
      ...prev,
      [activeSheetKey]: {
        ...prev[activeSheetKey],
        rows: [...cloned, ...prev[activeSheetKey].rows],
      },
    }));

    setSelectedRowIndices([]);
    playIndianLanguageVoiceAnnouncement(`Duplicated ${cloned.length} records`, currentLang);
  };

  const handleApplyBulkEdit = () => {
    if (!currentUser.permissions.canWrite) {
      alert("Permission denied: Write permissions required.");
      return;
    }
    if (!bulkEditColKey) return;

    const colDef = currentSheet.columns.find((c) => c.key === bulkEditColKey);
    let valToApply: any = bulkEditVal;
    if (colDef?.type === "number" || colDef?.type === "currency") {
      valToApply = Number(bulkEditVal) || 0;
    } else if (colDef?.type === "boolean") {
      valToApply = Boolean(bulkEditVal);
    }

    setSheets((prev) => {
      const updatedRows = [...prev[activeSheetKey].rows];
      selectedRowIndices.forEach((idx) => {
        if (updatedRows[idx]) {
          const updatedRow = { ...updatedRows[idx], [bulkEditColKey]: valToApply };
          if (activeSheetKey === "print_jobs" && (bulkEditColKey === "pages" || bulkEditColKey === "copies" || bulkEditColKey === "rate")) {
            const p = Number(updatedRow.pages) || 1;
            const c = Number(updatedRow.copies) || 1;
            const r = Number(updatedRow.rate) || 2;
            updatedRow.total = p * c * r;
          }
          updatedRows[idx] = updatedRow;
        }
      });
      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          rows: updatedRows,
        },
      };
    });

    setIsBulkEditModalOpen(false);
    setSelectedRowIndices([]);
    playIndianLanguageVoiceAnnouncement(`Updated ${selectedRowIndices.length} rows for ${colDef?.label}`, currentLang);
  };

  // Find & Replace Handler
  const handleApplyFindReplace = () => {
    if (!currentUser.permissions.canWrite) {
      alert("Permission denied: Write permissions required.");
      return;
    }
    if (!findText) return;

    let replaceCount = 0;
    setSheets((prev) => {
      const updatedRows = prev[activeSheetKey].rows.map((row) => {
        const newRow = { ...row };
        const colsToCheck = findColKey === "all" ? currentSheet.columns : currentSheet.columns.filter((c) => c.key === findColKey);

        colsToCheck.forEach((c) => {
          const currentVal = String(newRow[c.key] ?? "");
          const match = findMatchCase ? currentVal.includes(findText) : currentVal.toLowerCase().includes(findText.toLowerCase());
          if (match) {
            replaceCount++;
            if (findMatchCase) {
              newRow[c.key] = currentVal.split(findText).join(replaceText);
            } else {
              const regex = new RegExp(findText.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"), "gi");
              newRow[c.key] = currentVal.replace(regex, replaceText);
            }
          }
        });
        return newRow;
      });

      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          rows: updatedRows,
        },
      };
    });

    setIsFindReplaceModalOpen(false);
    alert(`Find & Replace Complete: Replaced ${replaceCount} occurrences.`);
    playIndianLanguageVoiceAnnouncement(`Replaced ${replaceCount} cell values`, currentLang);
  };

  // Column Schema Handlers
  const handleAddColumn = () => {
    if (!currentUser.permissions.canAddColumn) {
      alert("Role restricted: Adding database schema columns is restricted to Super Admin.");
      return;
    }
    if (!newColLabel.trim()) return;

    const key = newColKey.trim() || newColLabel.toLowerCase().replace(/[^a-z0-9]/g, "_");
    const newCol: ColumnDef = {
      key,
      label: newColLabel.trim(),
      type: newColType,
      isCustom: true,
    };

    setSheets((prev) => {
      const updatedCols = [...prev[activeSheetKey].columns, newCol];
      const updatedRows = prev[activeSheetKey].rows.map((r) => ({
        ...r,
        [key]: newColType === "number" || newColType === "currency" ? Number(newColDefault) || 0 : newColDefault,
      }));
      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          columns: updatedCols,
          rows: updatedRows,
        },
      };
    });

    setIsAddColModalOpen(false);
    setNewColLabel("");
    setNewColKey("");
    setNewColDefault("");
    playIndianLanguageVoiceAnnouncement(`Added new column ${newCol.label}`, currentLang);
  };

  const handleRenameColumn = (key: string) => {
    if (!renamedLabel.trim()) return;
    setSheets((prev) => {
      const updatedCols = prev[activeSheetKey].columns.map((c) =>
        c.key === key ? { ...c, label: renamedLabel.trim() } : c
      );
      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          columns: updatedCols,
        },
      };
    });
    setRenamingColKey(null);
    setRenamedLabel("");
  };

  const handleDeleteColumn = (key: string) => {
    if (!currentUser.permissions.canAddColumn) {
      alert("Role restricted: Modifying database schema is restricted to Super Admin.");
      return;
    }
    if (!confirm("Are you sure you want to remove this column?")) return;

    setSheets((prev) => {
      const updatedCols = prev[activeSheetKey].columns.filter((c) => c.key !== key);
      const updatedRows = prev[activeSheetKey].rows.map((r) => {
        const copy = { ...r };
        delete copy[key];
        return copy;
      });
      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          columns: updatedCols,
          rows: updatedRows,
        },
      };
    });
  };

  // Factory Seed Reset
  const handleResetToFactoryData = () => {
    if (!currentUser.permissions.canWrite) {
      alert("Permission denied.");
      return;
    }
    if (!confirm(`Reset sheet "${currentSheet.name}" back to original factory seed records?`)) return;
    setSheets((prev) => ({
      ...prev,
      [activeSheetKey]: INITIAL_SHEETS[activeSheetKey] || prev[activeSheetKey],
    }));
    setSelectedRowIndices([]);
    playIndianLanguageVoiceAnnouncement(`Reset sheet to factory default records`, currentLang);
  };

  // =========================================================================
  // SPREADSHEET FORMAT DOWNLOAD ENGINE (CSV, Excel .xls, TSV, JSON, Backup)
  // =========================================================================
  const triggerFileDownload = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExecuteExport = () => {
    if (!currentUser.permissions.canExport) {
      alert("Role restricted: Exporting database records is disabled for this role.");
      return;
    }

    // Determine target rows based on scope
    let targetRows: any[] = [];
    if (exportScope === "selected" && selectedRowIndices.length > 0) {
      targetRows = selectedRowIndices.map((i) => processedRows[i]).filter(Boolean);
    } else if (exportScope === "filtered") {
      targetRows = processedRows;
    } else {
      targetRows = currentSheet.rows;
    }

    const baseName = customExportFilename.trim() || `${currentSheet.name}_${new Date().toISOString().slice(0, 10)}`;

    if (exportFormat === "excel") {
      // Formatted Microsoft Excel HTML/XML Spreadsheet with styles & currency
      const headerCells = currentSheet.columns
        .map(
          (c) =>
            `<th style="background-color:#0f172a;color:#38bdf8;font-weight:bold;border:1px solid #334155;padding:10px;text-align:left;">${c.label} (${c.type})</th>`
        )
        .join("");

      const bodyRows = targetRows
        .map((r, rowIdx) => {
          const bg = rowIdx % 2 === 0 ? "#ffffff" : "#f8fafc";
          const cells = currentSheet.columns
            .map((c) => {
              const val = r[c.key] ?? "";
              const formatted = c.type === "currency" ? `₹${Number(val || 0).toFixed(2)}` : String(val);
              return `<td style="border:1px solid #cbd5e1;padding:8px;background-color:${bg};">${formatted}</td>`;
            })
            .join("");
          return `<tr>${cells}</tr>`;
        })
        .join("");

      const excelHTML = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
          <head>
            <meta http-equiv="content-type" content="text/html; charset=UTF-8"/>
            <!--[if gte mso 9]>
            <xml>
              <x:ExcelWorkbook>
                <x:ExcelWorksheets>
                  <x:ExcelWorksheet>
                    <x:Name>${currentSheet.name}</x:Name>
                    <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
                  </x:ExcelWorksheet>
                </x:ExcelWorksheets>
              </x:ExcelWorkbook>
            </xml>
            <![endif]-->
          </head>
          <body>
            <h2 style="font-family:sans-serif;color:#0369a1;">ePOG Commercial Ledger • ${currentSheet.name}</h2>
            <table border="1" style="font-family:sans-serif;border-collapse:collapse;">
              <thead><tr>${headerCells}</tr></thead>
              <tbody>${bodyRows}</tbody>
            </table>
          </body>
        </html>
      `.trim();

      triggerFileDownload(excelHTML, `${baseName}.xls`, "application/vnd.ms-excel;charset=utf-8;");
      playIndianLanguageVoiceAnnouncement(`Downloaded Excel spreadsheet for ${currentSheet.name}`, currentLang);
    } else if (exportFormat === "csv") {
      // Standard CSV with UTF-8 BOM so Indian currency symbols and unicode characters remain intact
      const headers = currentSheet.columns.map((c) => `"${c.label.replace(/"/g, '""')}"`).join(",");
      const dataRows = targetRows.map((r) =>
        currentSheet.columns
          .map((c) => {
            const val = r[c.key];
            if (val === null || val === undefined) return '""';
            return `"${String(val).replace(/"/g, '""')}"`;
          })
          .join(",")
      );
      const csvString = "\uFEFF" + [headers, ...dataRows].join("\r\n");
      triggerFileDownload(csvString, `${baseName}.csv`, "text/csv;charset=utf-8;");
      playIndianLanguageVoiceAnnouncement(`Downloaded CSV spreadsheet for ${currentSheet.name}`, currentLang);
    } else if (exportFormat === "tsv") {
      // Tab-Separated Values
      const headers = currentSheet.columns.map((c) => c.label.replace(/\t/g, " ")).join("\t");
      const dataRows = targetRows.map((r) =>
        currentSheet.columns.map((c) => String(r[c.key] ?? "").replace(/\t/g, " ")).join("\t")
      );
      const tsvString = [headers, ...dataRows].join("\r\n");
      triggerFileDownload(tsvString, `${baseName}.tsv`, "text/tab-separated-values;charset=utf-8;");
      playIndianLanguageVoiceAnnouncement(`Downloaded TSV spreadsheet`, currentLang);
    } else if (exportFormat === "json") {
      // Clean JSON array
      const jsonString = JSON.stringify(targetRows, null, 2);
      triggerFileDownload(jsonString, `${baseName}.json`, "application/json;charset=utf-8;");
      playIndianLanguageVoiceAnnouncement(`Downloaded JSON database export`, currentLang);
    } else if (exportFormat === "backup") {
      // Complete multi-sheet backup
      const backupPackage = {
        app: "ePOG",
        exportedAt: new Date().toISOString(),
        exportedBy: currentUser.name,
        sheets: sheets,
      };
      const jsonString = JSON.stringify(backupPackage, null, 2);
      triggerFileDownload(jsonString, `ePOG_FullDBMS_Backup_${Date.now()}.json`, "application/json;charset=utf-8;");
      playIndianLanguageVoiceAnnouncement("Downloaded complete ePOG DBMS system backup", currentLang);
    } else if (exportFormat === "template") {
      // Blank CSV Template for offline data entry
      const headers = currentSheet.columns.map((c) => `"${c.label}"`).join(",");
      const sampleRow = currentSheet.columns
        .map((c) => {
          if (c.type === "number") return "1";
          if (c.type === "currency") return "10";
          if (c.type === "boolean") return "false";
          if (c.type === "phone") return '"+91 9800000000"';
          if (c.type === "email") return '"client@example.com"';
          if (c.type === "select") return `"${c.options?.[0] || ""}"`;
          return '"Sample"';
        })
        .join(",");
      const templateContent = "\uFEFF" + [headers, sampleRow].join("\r\n");
      triggerFileDownload(templateContent, `${currentSheet.name}_Blank_Template.csv`, "text/csv;charset=utf-8;");
      playIndianLanguageVoiceAnnouncement(`Downloaded spreadsheet template for ${currentSheet.name}`, currentLang);
    }

    setIsExportModalOpen(false);
  };

  // =========================================================================
  // SPREADSHEET UPLOADING & INGESTION ENGINE (CSV, TSV, JSON, Excel text)
  // =========================================================================
  const parseSpreadsheetText = (text: string) => {
    setUploadError(null);
    setUploadSuccessMsg(null);

    const trimmed = text.trim();
    if (!trimmed) {
      setUploadError("The uploaded file or pasted text is empty.");
      return;
    }

    // Try JSON first
    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const headers = Array.from(new Set(parsed.flatMap((item) => Object.keys(item))));
          setUploadParsedHeaders(headers);
          setUploadParsedRows(parsed);

          // Initial mapping
          const initialMap: Record<string, string> = {};
          headers.forEach((h) => {
            const match = currentSheet.columns.find(
              (c) => c.key.toLowerCase() === h.toLowerCase() || c.label.toLowerCase() === h.toLowerCase()
            );
            if (match) initialMap[h] = match.key;
          });
          setUploadColumnMapping(initialMap);
          return;
        } else if (parsed.sheets && typeof parsed.sheets === "object") {
          // Backup package
          setUploadError("Detected full ePOG DBMS backup package. Use 'Restore Backup' or pick a sheet.");
          // Extract first sheet for convenience
          const firstSheetKey = Object.keys(parsed.sheets)[0];
          if (firstSheetKey && parsed.sheets[firstSheetKey].rows) {
            const sheet = parsed.sheets[firstSheetKey];
            setUploadParsedHeaders(sheet.columns.map((c: any) => c.key));
            setUploadParsedRows(sheet.rows);
            return;
          }
        }
      } catch (err: any) {
        // Not valid JSON, proceed to CSV/TSV
      }
    }

    // Delimited parsing (CSV / TSV)
    const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length < 2) {
      setUploadError("Spreadsheet data must have at least a header row and 1 data row.");
      return;
    }

    // Detect delimiter
    const firstLine = lines[0];
    let delimiter = ",";
    if (firstLine.includes("\t")) delimiter = "\t";
    else if (firstLine.includes(";") && !firstLine.includes(",")) delimiter = ";";

    const parseLine = (line: string): string[] => {
      const result: string[] = [];
      let current = "";
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"' || char === "'") {
          if (inQuotes && line[i + 1] === char) {
            current += char;
            i++;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (char === delimiter && !inQuotes) {
          result.push(current.trim());
          current = "";
        } else {
          current += char;
        }
      }
      result.push(current.trim());
      return result;
    };

    const headers = parseLine(lines[0]);
    const rows: any[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = parseLine(lines[i]);
      const rowObj: any = {};
      headers.forEach((h, idx) => {
        rowObj[h] = values[idx] !== undefined ? values[idx] : "";
      });
      rows.push(rowObj);
    }

    setUploadParsedHeaders(headers);
    setUploadParsedRows(rows);

    // Auto-map matching columns
    const initialMap: Record<string, string> = {};
    headers.forEach((h) => {
      const cleanH = h.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
      const match = currentSheet.columns.find((c) => {
        const cleanKey = c.key.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
        const cleanLabel = c.label.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
        return cleanKey === cleanH || cleanLabel === cleanH;
      });
      if (match) initialMap[h] = match.key;
    });
    setUploadColumnMapping(initialMap);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setUploadRawText(content);
      parseSpreadsheetText(content);
    };
    reader.readAsText(file);
  };

  const handleCommitUpload = () => {
    if (!currentUser.permissions.canWrite) {
      alert("Permission denied: You do not have write permissions for this tenant.");
      return;
    }
    if (uploadParsedRows.length === 0) {
      setUploadError("No parsed records to import.");
      return;
    }

    if (uploadMode === "new_sheet") {
      const sheetNameClean = (newSheetName.trim() || uploadFileName.replace(/\.[^/.]+$/, "") || "Imported_Sheet").replace(/[^a-zA-Z0-9_]/g, "_");
      const generatedCols: ColumnDef[] = uploadParsedHeaders.map((h) => ({
        key: h.toLowerCase().replace(/[^a-z0-9]/g, "_") || "col",
        label: h,
        type: "text",
        isCustom: true,
      }));

      const mappedRows = uploadParsedRows.map((r, idx) => {
        const row: any = { id: `REC-${100 + idx}` };
        uploadParsedHeaders.forEach((h) => {
          const colKey = h.toLowerCase().replace(/[^a-z0-9]/g, "_") || "col";
          row[colKey] = r[h];
        });
        return row;
      });

      setSheets((prev) => ({
        ...prev,
        [sheetNameClean]: {
          name: sheetNameClean,
          icon: "📑",
          columns: generatedCols,
          rows: mappedRows,
        },
      }));

      setActiveSheetKey(sheetNameClean);
      setIsUploadModalOpen(false);
      try {
        confetti({ particleCount: 50, spread: 60 });
      } catch {}
      playIndianLanguageVoiceAnnouncement(`Created new sheet ${sheetNameClean} with ${mappedRows.length} uploaded records`, currentLang);
      return;
    }

    // Append or Replace in current sheet
    const mappedRows = uploadParsedRows.map((rawRow, idx) => {
      const targetRow: any = { id: `IMP-${Math.floor(1000 + Math.random() * 9000)}` };

      currentSheet.columns.forEach((col) => {
        // Find mapped incoming header
        const incomingHeader = Object.keys(uploadColumnMapping).find(
          (h) => uploadColumnMapping[h] === col.key
        );

        let val = incomingHeader ? rawRow[incomingHeader] : rawRow[col.key] ?? rawRow[col.label];

        if (val === undefined || val === null || val === "") {
          if (col.type === "number" || col.type === "currency") val = 0;
          else if (col.type === "boolean") val = false;
          else val = "";
        } else {
          if (col.type === "number" || col.type === "currency") {
            val = Number(String(val).replace(/[^0-9.-]/g, "")) || 0;
          } else if (col.type === "boolean") {
            val = String(val).toLowerCase() === "true" || String(val) === "1";
          }
        }
        targetRow[col.key] = val;
      });

      // Recalculate print job totals
      if (activeSheetKey === "print_jobs") {
        const p = Number(targetRow.pages) || 1;
        const c = Number(targetRow.copies) || 1;
        const r = Number(targetRow.rate) || 2;
        targetRow.total = p * c * r;
      }

      return targetRow;
    });

    setSheets((prev) => {
      const finalRows = uploadMode === "append" ? [...prev[activeSheetKey].rows, ...mappedRows] : mappedRows;
      return {
        ...prev,
        [activeSheetKey]: {
          ...prev[activeSheetKey],
          rows: finalRows,
        },
      };
    });

    setIsUploadModalOpen(false);
    try {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    } catch {}
    playIndianLanguageVoiceAnnouncement(
      `Successfully imported ${mappedRows.length} records into ${currentSheet.name}`,
      currentLang
    );
  };

  return (
    <div className="w-full bg-[#080b1a] text-slate-100 rounded-3xl border border-[#232d5c] shadow-2xl overflow-hidden font-sans">
      {/* ========================================================================= */}
      {/* TOP BAR: SPREADSHEET DBMS & ACTIVE ROLE CREDENTIALS BANNER                 */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-[#0c1230] via-[#111a3d] to-[#0c1230] border-b border-[#232d5c] px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/30 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shadow-lg shadow-emerald-500/10">
            <Database size={26} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white">
                Spreadsheet Database Management System (DBMS)
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                MULTI-FORMAT DOWNLOAD • EDIT • UPLOAD
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Enterprise spreadsheet OS: Excel (.xls), CSV, TSV & JSON download, batch multi-row edit, formula recalculation & smart upload ingestion.
            </p>
          </div>
        </div>

        {/* Current Role Identity Card & Switcher Button */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => setIsRoleModalOpen(true)}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#0a0f28] border border-[#263469] hover:border-cyan-400/60 cursor-pointer transition-all shadow-md active:scale-95 group"
          >
            <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${currentUser.avatarBg} flex items-center justify-center text-white font-bold text-xs shadow-md`}>
              <User size={15} />
            </div>

            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {currentUser.name}
                </span>
                <ChevronDown size={13} className="text-gray-400 group-hover:text-white" />
              </div>
              <div className="text-[10px] text-gray-400 font-mono">
                {currentUser.roleTitle}
              </div>
            </div>

            <div className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold border ml-1 ${currentUser.badgeColor}`}>
              {currentUser.roleKey.toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SPREADSHEET TOOLBAR: TABS, SEARCH, ACTIONS, DOWNLOAD & UPLOAD CONTROLS     */}
      {/* ========================================================================= */}
      <div className="bg-[#0b1028] px-5 py-3 border-b border-[#232d5c] flex flex-wrap items-center justify-between gap-3">
        {/* Sheet Switcher Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {(Object.entries(sheets) as [string, SheetData][]).map(([key, sheet]) => {
            const isActive = activeSheetKey === key;
            return (
              <button
                key={key}
                onClick={() => {
                  setActiveSheetKey(key);
                  setSortColumn(null);
                  setSelectedRowIndex(null);
                  setSelectedRowIndices([]);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/30 text-cyan-300 border border-cyan-400/50 shadow-md"
                    : "bg-[#101738] text-gray-400 hover:text-gray-200 border border-[#1e2752]"
                }`}
              >
                <span>{sheet.icon}</span>
                <span>{sheet.name}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-[#080d24] text-gray-400 font-mono">
                  {sheet.rows.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search, Modification Tools & Download/Upload Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search table records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 w-44 transition-all"
            />
          </div>

          {/* Add Row Button */}
          <button
            onClick={handleAddRow}
            disabled={!currentUser.permissions.canWrite}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
              currentUser.permissions.canWrite
                ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md active:scale-95"
                : "bg-gray-700/50 text-gray-400 cursor-not-allowed border border-gray-700"
            }`}
          >
            <Plus size={14} />
            <span>Add Row</span>
          </button>

          {/* Find & Replace Modal Button */}
          <button
            onClick={() => setIsFindReplaceModalOpen(true)}
            disabled={!currentUser.permissions.canWrite}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
              currentUser.permissions.canWrite
                ? "bg-[#12193b] hover:bg-[#1a2350] text-amber-300 border border-amber-500/40 shadow-md active:scale-95"
                : "bg-gray-700/30 text-gray-500 cursor-not-allowed border border-gray-800"
            }`}
            title="Find & Replace Values"
          >
            <ArrowRightLeft size={13} />
            <span>Find & Replace</span>
          </button>

          {/* Schema & Column Options */}
          <button
            onClick={() => setIsManageColsModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs bg-[#12193b] hover:bg-[#1a2350] text-cyan-300 border border-cyan-500/40 shadow-md active:scale-95"
          >
            <Layers size={13} />
            <span>Columns</span>
          </button>

          {/* UPLOAD / IMPORT SPREADSHEET BUTTON */}
          <button
            onClick={() => {
              setUploadRawText("");
              setUploadFileName("");
              setUploadParsedHeaders([]);
              setUploadParsedRows([]);
              setUploadError(null);
              setIsUploadModalOpen(true);
            }}
            disabled={!currentUser.permissions.canWrite}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
              currentUser.permissions.canWrite
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md active:scale-95 border border-blue-400/50"
                : "bg-gray-700/30 text-gray-500 cursor-not-allowed border border-gray-800"
            }`}
          >
            <Upload size={14} />
            <span>Upload Spreadsheet</span>
          </button>

          {/* DOWNLOAD / EXPORT SPREADSHEET BUTTON */}
          <button
            onClick={() => {
              setCustomExportFilename(`${currentSheet.name}_${new Date().toISOString().slice(0, 10)}`);
              setIsExportModalOpen(true);
            }}
            disabled={!currentUser.permissions.canExport}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
              currentUser.permissions.canExport
                ? "bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 shadow-md active:scale-95 font-extrabold"
                : "bg-gray-700/30 text-gray-500 cursor-not-allowed border border-gray-800"
            }`}
          >
            <Download size={14} />
            <span>Download Spreadsheet</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FLOATING BATCH MODIFICATION ACTION BAR (Appears when rows selected)        */}
      {/* ========================================================================= */}
      {selectedRowIndices.length > 0 && (
        <div className="bg-gradient-to-r from-cyan-950 via-[#0f1b40] to-cyan-950 border-b border-cyan-400/50 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-bold text-xs font-mono">
              <CheckSquare size={13} />
              <span>{selectedRowIndices.length} {selectedRowIndices.length === 1 ? "Row" : "Rows"} Selected</span>
            </span>
            <span className="text-xs text-gray-300">
              Bulk modification actions ready for selected database records:
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => {
                setBulkEditColKey(currentSheet.columns[1]?.key || "");
                setBulkEditVal("");
                setIsBulkEditModalOpen(true);
              }}
              disabled={!currentUser.permissions.canWrite}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all"
            >
              <Edit3 size={12} />
              <span>Bulk Edit Field</span>
            </button>

            <button
              onClick={handleBulkDuplicateSelected}
              disabled={!currentUser.permissions.canWrite}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#14204b] hover:bg-[#1d2d69] text-gray-200 border border-[#2b3a75] font-bold text-xs transition-all"
            >
              <Copy size={12} />
              <span>Duplicate Selected</span>
            </button>

            <button
              onClick={() => {
                setExportScope("selected");
                setIsExportModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#14204b] hover:bg-[#1d2d69] text-emerald-300 border border-emerald-500/40 font-bold text-xs transition-all"
            >
              <Download size={12} />
              <span>Export Selected</span>
            </button>

            <button
              onClick={handleBulkDeleteSelected}
              disabled={!currentUser.permissions.canDelete}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-bold text-xs transition-all"
            >
              <Trash2 size={12} />
              <span>Delete Selected</span>
            </button>

            <button
              onClick={() => setSelectedRowIndices([])}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/50"
              title="Clear Selection"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SPREADSHEET TABLE GRID CANVAS                                             */}
      {/* ========================================================================= */}
      <div className="overflow-x-auto min-h-[460px] max-h-[620px] overflow-y-auto bg-[#070a1a]" style={{ scrollbarWidth: "thin" }}>
        <table className="w-full text-left border-collapse font-sans text-xs">
          {/* Table Header Row */}
          <thead>
            <tr className="bg-[#0e1436] border-b border-[#232d5c] sticky top-0 z-10 shadow-md">
              {/* Checkbox Select All */}
              <th className="py-2.5 px-3 w-10 text-center border-r border-[#1b234d] select-none">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleToggleSelectAll}
                  className="w-4 h-4 rounded text-cyan-500 bg-[#12193b] border-gray-600 cursor-pointer"
                  title="Select All Rows"
                />
              </th>

              {/* Row Index */}
              <th className="py-2.5 px-2 w-12 text-center text-[10px] font-mono text-gray-400 border-r border-[#1b234d]">
                #
              </th>

              {currentSheet.columns.map((col) => (
                <th
                  key={col.key}
                  className="py-2.5 px-3 text-xs font-bold text-gray-300 border-r border-[#1b234d] hover:bg-[#162052] transition-colors select-none"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      onClick={() => {
                        if (sortColumn === col.key) {
                          setSortDirection(sortDirection === "asc" ? "desc" : "asc");
                        } else {
                          setSortColumn(col.key);
                          setSortDirection("asc");
                        }
                      }}
                      className="cursor-pointer flex items-center gap-1.5 truncate"
                    >
                      <span className="truncate">{col.label}</span>
                      {sortColumn === col.key && (
                        <span className="text-cyan-400 font-mono text-[10px]">
                          {sortDirection === "asc" ? "▲" : "▼"}
                        </span>
                      )}
                    </span>

                    {/* Data Type Tag */}
                    <span className="px-1.5 py-0.2 rounded bg-[#090d24] text-[9px] font-mono text-cyan-400/80 border border-cyan-500/20 shrink-0">
                      {col.type}
                    </span>
                  </div>
                </th>
              ))}

              <th className="py-2.5 px-3 w-28 text-center text-xs font-bold text-gray-400">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body Rows */}
          <tbody>
            {processedRows.length === 0 ? (
              <tr>
                <td
                  colSpan={currentSheet.columns.length + 3}
                  className="py-16 text-center text-gray-500 space-y-3"
                >
                  <FileSpreadsheet size={36} className="mx-auto text-gray-600 opacity-60" />
                  <p className="text-sm font-semibold">No records found matching current criteria.</p>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={handleAddRow}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                    >
                      + Add New Row
                    </button>
                    <button
                      onClick={() => setIsUploadModalOpen(true)}
                      className="px-3 py-1.5 rounded-xl bg-[#12193b] text-cyan-300 border border-cyan-500/40 text-xs"
                    >
                      Upload Spreadsheet Data
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              processedRows.map((row, rowIndex) => {
                const isSelected = selectedRowIndices.includes(rowIndex);
                const isCurrentActive = selectedRowIndex === rowIndex;

                return (
                  <tr
                    key={rowIndex}
                    onClick={() => setSelectedRowIndex(rowIndex)}
                    className={`border-b border-[#161d40] transition-colors ${
                      isSelected
                        ? "bg-cyan-950/40"
                        : isCurrentActive
                        ? "bg-[#0e163b]"
                        : "hover:bg-[#0c1230]"
                    }`}
                  >
                    {/* Row Select Checkbox */}
                    <td className="py-2 px-3 text-center border-r border-[#161d40] bg-[#090d24]/40">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          e.stopPropagation();
                          handleToggleRowSelect(rowIndex);
                        }}
                        className="w-4 h-4 rounded text-cyan-500 bg-[#12193b] border-gray-600 cursor-pointer"
                      />
                    </td>

                    {/* Row Index */}
                    <td className="py-2 px-2 text-center font-mono text-[11px] text-gray-400 border-r border-[#161d40] bg-[#090d24]/50">
                      {rowIndex + 1}
                    </td>

                    {/* Cell Values with Inline Edit Support */}
                    {currentSheet.columns.map((col) => {
                      const value = row[col.key];
                      const isCellEditing =
                        editingCell?.rowIndex === rowIndex && editingCell?.colKey === col.key;

                      return (
                        <td
                          key={col.key}
                          onDoubleClick={() => handleStartEdit(rowIndex, col.key, value)}
                          className="py-2 px-3 border-r border-[#161d40] relative group cursor-pointer"
                        >
                          {isCellEditing ? (
                            <div className="flex items-center gap-1">
                              {col.type === "select" ? (
                                <select
                                  autoFocus
                                  value={cellEditValue}
                                  onChange={(e) => setCellEditValue(e.target.value)}
                                  onBlur={handleSaveCell}
                                  className="bg-[#12193b] border border-cyan-400 text-white rounded px-2 py-1 text-xs focus:outline-none w-full"
                                >
                                  {col.options?.map((opt) => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              ) : col.type === "boolean" ? (
                                <input
                                  autoFocus
                                  type="checkbox"
                                  checked={Boolean(cellEditValue)}
                                  onChange={(e) => setCellEditValue(e.target.checked)}
                                  onBlur={handleSaveCell}
                                  className="w-4 h-4 rounded text-cyan-500"
                                />
                              ) : (
                                <input
                                  autoFocus
                                  type={col.type === "number" || col.type === "currency" ? "number" : "text"}
                                  value={cellEditValue}
                                  onChange={(e) => setCellEditValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") handleSaveCell();
                                    if (e.key === "Escape") setEditingCell(null);
                                  }}
                                  onBlur={handleSaveCell}
                                  className="bg-[#12193b] border border-cyan-400 text-white rounded px-2 py-1 text-xs focus:outline-none w-full font-mono"
                                />
                              )}
                              <button
                                onClick={handleSaveCell}
                                className="p-1 rounded bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                              >
                                <Check size={12} />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-1.5">
                              {/* Rendered Type Visual */}
                              {col.type === "currency" ? (
                                <span className="font-mono font-bold text-emerald-400">
                                  ₹{Number(value || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </span>
                              ) : col.type === "number" ? (
                                <span className="font-mono text-cyan-300 font-bold">
                                  {Number(value || 0)}
                                </span>
                              ) : col.type === "boolean" ? (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!currentUser.permissions.canWrite) return;
                                    setSheets((prev) => {
                                      const updatedRows = [...prev[activeSheetKey].rows];
                                      updatedRows[rowIndex] = {
                                        ...updatedRows[rowIndex],
                                        [col.key]: !value,
                                      };
                                      return {
                                        ...prev,
                                        [activeSheetKey]: {
                                          ...prev[activeSheetKey],
                                          rows: updatedRows,
                                        },
                                      };
                                    });
                                  }}
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                                    value
                                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                                      : "bg-gray-800 text-gray-400 border border-gray-700"
                                  }`}
                                >
                                  {value ? <CheckCircle2 size={11} /> : <X size={11} />}
                                  <span>{value ? "TRUE" : "FALSE"}</span>
                                </button>
                              ) : col.type === "select" ? (
                                <span
                                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                                    String(value).toLowerCase().includes("completed") ||
                                    String(value).toLowerCase().includes("settled") ||
                                    String(value).toLowerCase().includes("stock")
                                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                                      : String(value).toLowerCase().includes("printing") ||
                                        String(value).toLowerCase().includes("upi") ||
                                        String(value).toLowerCase().includes("low")
                                      ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                                      : String(value).toLowerCase().includes("cancelled") ||
                                        String(value).toLowerCase().includes("critical")
                                      ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
                                      : "bg-cyan-500/15 text-cyan-300 border-cyan-500/30"
                                  }`}
                                >
                                  {value || "—"}
                                </span>
                              ) : col.type === "file" ? (
                                <div className="flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200">
                                  <Paperclip size={12} className="shrink-0 text-cyan-400" />
                                  <span className="truncate max-w-[140px] font-mono text-[11px] underline">
                                    {value || "No file"}
                                  </span>
                                </div>
                              ) : col.type === "phone" ? (
                                <a
                                  href={`https://wa.me/${String(value).replace(/[^0-9]/g, "")}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-mono text-[11px]"
                                >
                                  <Phone size={11} />
                                  <span>{value || "—"}</span>
                                </a>
                              ) : (
                                <span className="text-gray-200 truncate max-w-[200px]">
                                  {value !== undefined && value !== null ? String(value) : "—"}
                                </span>
                              )}

                              {/* Quick Edit Icon on Hover */}
                              {currentUser.permissions.canWrite && !col.readOnly && (
                                <Edit3
                                  size={11}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStartEdit(rowIndex, col.key, value);
                                  }}
                                  className="opacity-0 group-hover:opacity-60 hover:!opacity-100 text-cyan-400 shrink-0 ml-1"
                                />
                              )}
                            </div>
                          )}
                        </td>
                      );
                    })}

                    {/* Actions Column */}
                    <td className="py-2 px-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenRowEditModal(rowIndex);
                          }}
                          className="p-1 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors"
                          title="Full Record Inspector & Edit"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteRow(rowIndex);
                          }}
                          disabled={!currentUser.permissions.canDelete}
                          className={`p-1 rounded-lg transition-colors ${
                            currentUser.permissions.canDelete
                              ? "text-gray-500 hover:text-rose-400 hover:bg-rose-500/10"
                              : "text-gray-700 cursor-not-allowed"
                          }`}
                          title={currentUser.permissions.canDelete ? "Delete Row" : "Restricted: Need Admin"}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ========================================================================= */}
      {/* SPREADSHEET FOOTER: AGGREGATE SUMMARY CALCULATIONS                         */}
      {/* ========================================================================= */}
      <div className="bg-[#0b1028] px-5 py-3 border-t border-[#232d5c] flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <span className="text-gray-400 font-mono">
            Total Records: <strong className="text-white">{currentSheet.rows.length}</strong>
          </span>
          <span className="text-gray-600">•</span>
          <span className="text-gray-400 font-mono">
            Filtered: <strong className="text-cyan-300">{processedRows.length}</strong>
          </span>
          {selectedRowIndices.length > 0 && (
            <>
              <span className="text-gray-600">•</span>
              <span className="text-cyan-400 font-mono font-bold">
                Selected: {selectedRowIndices.length}
              </span>
            </>
          )}
          <span className="text-gray-600">•</span>
          <span className="text-gray-400 font-mono">
            Active Sheet: <strong className="text-white">{currentSheet.name}</strong>
          </span>
        </div>

        {/* Aggregates Display */}
        <div className="flex items-center gap-3 flex-wrap">
          {(Object.entries(aggregates) as [string, { sum: number; avg: number }][]).slice(0, 3).map(([key, agg]) => {
            const col = currentSheet.columns.find((c) => c.key === key);
            return (
              <div key={key} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#12193b] border border-[#1f2854] font-mono text-[11px]">
                <span className="text-gray-400">{col?.label} SUM:</span>
                <span className="text-emerald-400 font-bold">
                  {col?.type === "currency" ? `₹${agg.sum.toLocaleString("en-IN")}` : agg.sum}
                </span>
              </div>
            );
          })}

          <button
            onClick={handleResetToFactoryData}
            className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-amber-400 transition-colors ml-2"
            title="Reset sheet records to default factory values"
          >
            <Undo2 size={12} />
            <span>Reset Factory Data</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 📥 MODAL 1: SPREADSHEET FORMAT DOWNLOAD (Excel, CSV, TSV, JSON, Backup)    */}
      {/* ========================================================================= */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl max-w-xl w-full p-6 text-slate-100 shadow-2xl space-y-5 animate-scaleUp">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#232d5c]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300">
                  <Download size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Download Spreadsheet Data
                  </h3>
                  <p className="text-xs text-gray-400">
                    Export ledger in industry-standard formats ready for Excel, Google Sheets, or ERP integration.
                  </p>
                </div>
              </div>
              <button onClick={() => setIsExportModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Choose Format Grid */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-300 block">Select Spreadsheet Format:</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    key: "excel",
                    title: "Microsoft Excel",
                    ext: ".xls",
                    desc: "Styled XML table with colors & ₹ format",
                    icon: "📊",
                    border: "border-emerald-500/50 hover:bg-emerald-950/20",
                  },
                  {
                    key: "csv",
                    title: "Standard CSV",
                    ext: ".csv",
                    desc: "Comma-separated with UTF-8 BOM",
                    icon: "📄",
                    border: "border-cyan-500/50 hover:bg-cyan-950/20",
                  },
                  {
                    key: "tsv",
                    title: "Tab-Separated",
                    ext: ".tsv",
                    desc: "Tab-delimited for Google Sheets clipboard",
                    icon: "📑",
                    border: "border-blue-500/50 hover:bg-blue-950/20",
                  },
                  {
                    key: "json",
                    title: "JSON Dataset",
                    ext: ".json",
                    desc: "Structured key-value object array",
                    icon: "⚡",
                    border: "border-purple-500/50 hover:bg-purple-950/20",
                  },
                  {
                    key: "backup",
                    title: "Full DBMS Backup",
                    ext: ".json",
                    desc: "All 4 sheets + schemas + roles",
                    icon: "💾",
                    border: "border-amber-500/50 hover:bg-amber-950/20",
                  },
                  {
                    key: "template",
                    title: "Blank Template",
                    ext: ".csv",
                    desc: "Columns & headers for offline data entry",
                    icon: "📝",
                    border: "border-rose-500/50 hover:bg-rose-950/20",
                  },
                ].map((fmt) => {
                  const isSelected = exportFormat === fmt.key;
                  return (
                    <div
                      key={fmt.key}
                      onClick={() => setExportFormat(fmt.key as any)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-cyan-950/40 border-cyan-400 shadow-md ring-1 ring-cyan-400"
                          : `bg-[#0f1738] border-[#222e5a] ${fmt.border}`
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xl">{fmt.icon}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-cyan-300">
                          {fmt.ext}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white mt-1.5">{fmt.title}</div>
                      <div className="text-[10px] text-gray-400 leading-tight mt-0.5">{fmt.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Scope Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-300 block">Export Scope:</label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {[
                  { key: "all", label: `All Records (${currentSheet.rows.length})` },
                  { key: "filtered", label: `Filtered (${processedRows.length})` },
                  {
                    key: "selected",
                    label: `Selected Rows (${selectedRowIndices.length})`,
                    disabled: selectedRowIndices.length === 0,
                  },
                ].map((sc) => (
                  <button
                    key={sc.key}
                    disabled={sc.disabled}
                    onClick={() => setExportScope(sc.key as any)}
                    className={`py-2 px-3 rounded-xl border font-bold text-center transition-all ${
                      exportScope === sc.key
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                        : sc.disabled
                        ? "bg-gray-800/40 border-gray-800 text-gray-600 cursor-not-allowed"
                        : "bg-[#101738] border-[#232d5c] text-gray-400 hover:text-white"
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Filename */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Custom File Name (Optional):</label>
              <div className="flex items-center bg-[#12193b] border border-[#232d5c] rounded-xl px-3 py-2 text-xs">
                <input
                  type="text"
                  placeholder="e.g. Balaji_Print_Ledger_October"
                  value={customExportFilename}
                  onChange={(e) => setCustomExportFilename(e.target.value)}
                  className="w-full bg-transparent text-white focus:outline-none"
                />
                <span className="text-gray-400 font-mono text-[11px] ml-2">
                  .{exportFormat === "excel" ? "xls" : exportFormat === "template" ? "csv" : exportFormat}
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#1b2552]">
              <button
                onClick={() => setIsExportModalOpen(false)}
                className="px-4 py-2 rounded-xl text-gray-400 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteExport}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20"
              >
                <Download size={14} />
                <span>Download Now</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 📤 MODAL 2: SPREADSHEET UPLOADING & INGESTION PIPELINE                      */}
      {/* ========================================================================= */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-blue-500/40 rounded-3xl max-w-2xl w-full p-6 text-slate-100 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#232d5c]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-400/50 flex items-center justify-center text-blue-300">
                  <Upload size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Upload & Ingest Spreadsheet
                  </h3>
                  <p className="text-xs text-gray-400">
                    Import files (.csv, .tsv, .json, .xls) or paste table cells directly from Excel / Google Sheets.
                  </p>
                </div>
              </div>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Input Method Switcher */}
            <div className="flex items-center gap-2 p-1 bg-[#090d24] rounded-xl border border-[#1b2552]">
              <button
                onClick={() => setUploadTab("file")}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  uploadTab === "file"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                📁 Upload Spreadsheet File
              </button>
              <button
                onClick={() => setUploadTab("paste")}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  uploadTab === "paste"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                📋 Paste from Clipboard (Excel / Google Sheets)
              </button>
            </div>

            {uploadTab === "file" ? (
              /* Drag & Drop File Zone */
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#293770] hover:border-cyan-400/80 rounded-2xl p-6 text-center cursor-pointer bg-[#090f2b] transition-all hover:bg-[#0c1438] space-y-2 group"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".csv,.tsv,.txt,.json,.xls"
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-cyan-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <FileUp size={26} />
                </div>
                <div className="text-sm font-bold text-white">
                  {uploadFileName ? uploadFileName : "Click to browse or drop spreadsheet file here"}
                </div>
                <p className="text-xs text-gray-400">
                  Supports Comma-Separated (.csv), Tab-Separated (.tsv), Plain Text (.txt), and JSON Database Exports (.json).
                </p>
              </div>
            ) : (
              /* Paste from Clipboard */
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300 block">
                  Paste rows directly (copied with Ctrl+C from Excel or Google Sheets):
                </label>
                <textarea
                  rows={5}
                  value={uploadRawText}
                  onChange={(e) => {
                    setUploadRawText(e.target.value);
                    parseSpreadsheetText(e.target.value);
                  }}
                  placeholder="Paste table contents with headers here...&#10;Job ID&#9;Customer Name&#9;Pages&#9;Copies&#9;Rate&#10;JOB-101&#9;Mahesh Rao&#9;25&#9;2&#9;5"
                  className="w-full bg-[#090f2b] border border-[#232d5c] rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>
            )}

            {/* Error Message */}
            {uploadError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertTriangle size={16} className="shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            {/* Parsed Preview & Ingestion Options */}
            {uploadParsedRows.length > 0 && (
              <div className="space-y-4 pt-2 border-t border-[#1e2752] animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 size={15} />
                    <span>Parsed {uploadParsedRows.length} Rows & {uploadParsedHeaders.length} Columns</span>
                  </div>
                </div>

                {/* Ingestion Mode Choice */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-300 block">Choose Ingestion Target:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {[
                      { key: "append", title: `Append to "${currentSheet.name}"`, desc: "Preserves existing, adds new rows" },
                      { key: "replace", title: `Overwrite "${currentSheet.name}"`, desc: "Clears current sheet, sets new rows" },
                      { key: "new_sheet", title: "Create Brand New Sheet Tab", desc: "Creates isolated new collection tab" },
                    ].map((m) => (
                      <div
                        key={m.key}
                        onClick={() => setUploadMode(m.key as any)}
                        className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                          uploadMode === m.key
                            ? "bg-blue-950/40 border-blue-400 shadow-md ring-1 ring-blue-400"
                            : "bg-[#0d1436] border-[#1f2a58] hover:border-gray-500"
                        }`}
                      >
                        <div className="font-bold text-white">{m.title}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5">{m.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {uploadMode === "new_sheet" && (
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">New Sheet Name:</label>
                    <input
                      type="text"
                      placeholder="e.g. October_Bulk_Job_Orders"
                      value={newSheetName}
                      onChange={(e) => setNewSheetName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 font-mono"
                    />
                  </div>
                )}

                {/* Column Mapping Preview */}
                {uploadMode !== "new_sheet" && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-300 block">
                      Auto Column Mapping (Match Incoming Columns to Current Sheet):
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-36 overflow-y-auto pr-1">
                      {uploadParsedHeaders.map((h) => (
                        <div key={h} className="p-2 rounded-xl bg-[#090d24] border border-[#1e2752] text-[11px]">
                          <div className="text-gray-400 truncate font-mono">{h} ➔</div>
                          <select
                            value={uploadColumnMapping[h] || ""}
                            onChange={(e) =>
                              setUploadColumnMapping((prev) => ({
                                ...prev,
                                [h]: e.target.value,
                              }))
                            }
                            className="w-full bg-[#12193b] text-cyan-300 border border-[#232d5c] rounded px-1.5 py-1 text-[11px] mt-1 focus:outline-none"
                          >
                            <option value="">(Ignore / Skip)</option>
                            {currentSheet.columns.map((c) => (
                              <option key={c.key} value={c.key}>
                                {c.label} ({c.key})
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preview sample parsed data table */}
                <div className="space-y-1">
                  <div className="text-[11px] text-gray-400 font-bold">Sample Preview (First 3 Rows):</div>
                  <div className="overflow-x-auto rounded-xl border border-[#1b2552] bg-[#070a1a]">
                    <table className="w-full text-left text-[11px]">
                      <thead>
                        <tr className="bg-[#11183d] text-gray-300">
                          {uploadParsedHeaders.slice(0, 5).map((h) => (
                            <th key={h} className="p-2 border-r border-[#1e2752]">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {uploadParsedRows.slice(0, 3).map((r, i) => (
                          <tr key={i} className="border-t border-[#161d40]">
                            {uploadParsedHeaders.slice(0, 5).map((h) => (
                              <td key={h} className="p-2 border-r border-[#161d40] text-gray-300 font-mono">
                                {String(r[h] ?? "")}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#1b2552]">
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="px-4 py-2 rounded-xl text-gray-400 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleCommitUpload}
                disabled={uploadParsedRows.length === 0}
                className={`px-5 py-2.5 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all ${
                  uploadParsedRows.length > 0
                    ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 active:scale-95"
                    : "bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700"
                }`}
              >
                <Check size={14} />
                <span>Import {uploadParsedRows.length} Rows</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ✏️ MODAL 3: FULL RECORD INSPECTOR & MODIFICATION EDITOR                     */}
      {/* ========================================================================= */}
      {isRowEditModalOpen && editingRowIndexInSheet !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl max-w-xl w-full p-6 text-slate-100 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-scaleUp">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#232d5c]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300">
                  <Edit3 size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Edit Record #{editingRowIndexInSheet + 1}
                  </h3>
                  <p className="text-xs text-gray-400">
                    Comprehensive multi-field editor with live formula computation for {currentSheet.name}.
                  </p>
                </div>
              </div>
              <button onClick={() => setIsRowEditModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Field Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {currentSheet.columns.map((col) => {
                const val = rowEditFormData[col.key];

                return (
                  <div key={col.key} className={col.type === "text" && col.key.includes("specs") ? "sm:col-span-2" : ""}>
                    <label className="block text-gray-300 font-bold mb-1 flex items-center justify-between">
                      <span>{col.label}</span>
                      <span className="text-[10px] font-mono text-cyan-400">{col.type}</span>
                    </label>

                    {col.readOnly ? (
                      <input
                        type="text"
                        disabled
                        value={val ?? ""}
                        className="w-full px-3 py-2 bg-[#090d24] border border-[#1f2854] rounded-xl text-gray-400 cursor-not-allowed font-mono text-xs"
                      />
                    ) : col.type === "select" ? (
                      <select
                        value={val ?? ""}
                        onChange={(e) =>
                          setRowEditFormData((prev: any) => ({
                            ...prev,
                            [col.key]: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400"
                      >
                        {col.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : col.type === "boolean" ? (
                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setRowEditFormData((prev: any) => ({
                              ...prev,
                              [col.key]: !val,
                            }))
                          }
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 border transition-all ${
                            val
                              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                              : "bg-gray-800 text-gray-400 border-gray-700"
                          }`}
                        >
                          {val ? <CheckCircle2 size={13} /> : <X size={13} />}
                          <span>{val ? "TRUE (Enabled)" : "FALSE (Disabled)"}</span>
                        </button>
                      </div>
                    ) : (
                      <input
                        type={col.type === "number" || col.type === "currency" ? "number" : "text"}
                        value={val ?? ""}
                        onChange={(e) => {
                          const v = col.type === "number" || col.type === "currency" ? Number(e.target.value) : e.target.value;
                          setRowEditFormData((prev: any) => ({
                            ...prev,
                            [col.key]: v,
                          }));
                        }}
                        className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Print Job Formula Live Preview */}
            {activeSheetKey === "print_jobs" && (
              <div className="p-3.5 rounded-2xl bg-[#090d24] border border-[#1f2854] text-xs space-y-1.5">
                <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                  <Sparkles size={14} />
                  <span>Real-Time Formula Recalculation Engine</span>
                </div>
                <div className="text-gray-300 font-mono">
                  Pages ({rowEditFormData.pages || 0}) × Copies ({rowEditFormData.copies || 0}) × Unit Rate (₹{rowEditFormData.rate || 0}) =
                  <strong className="text-emerald-400 ml-1">
                    ₹{((Number(rowEditFormData.pages) || 1) * (Number(rowEditFormData.copies) || 1) * (Number(rowEditFormData.rate) || 2)).toFixed(2)}
                  </strong>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#1b2552]">
              <button
                onClick={() => setIsRowEditModalOpen(false)}
                className="px-4 py-2 rounded-xl text-gray-400 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveRowEditModal}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
              >
                <Save size={14} />
                <span>Save Record Modifications</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 🔍 MODAL 4: FIND & REPLACE ACROSS SPREADSHEET                              */}
      {/* ========================================================================= */}
      {isFindReplaceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-amber-500/40 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowRightLeft size={18} className="text-amber-400" />
                <h3 className="text-base font-bold text-white">Find & Replace Cells</h3>
              </div>
              <button onClick={() => setIsFindReplaceModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-bold mb-1">Target Column:</label>
                <select
                  value={findColKey}
                  onChange={(e) => setFindColKey(e.target.value)}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="all">🔍 Search Across All Columns</option>
                  {currentSheet.columns.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.label} ({c.type})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Find Value:</label>
                <input
                  type="text"
                  placeholder="Text to find..."
                  value={findText}
                  onChange={(e) => setFindText(e.target.value)}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Replace With:</label>
                <input
                  type="text"
                  placeholder="Replacement value..."
                  value={replaceText}
                  onChange={(e) => setReplaceText(e.target.value)}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="caseMatch"
                  checked={findMatchCase}
                  onChange={(e) => setFindMatchCase(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 bg-[#12193b] border-gray-600"
                />
                <label htmlFor="caseMatch" className="text-gray-300 cursor-pointer">
                  Match Exact Case
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1b2552]">
              <button
                onClick={() => setIsFindReplaceModalOpen(false)}
                className="px-3 py-1.5 rounded-xl text-gray-400 hover:text-white text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyFindReplace}
                disabled={!findText}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs disabled:opacity-50"
              >
                Replace All Matches
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 🛠️ MODAL 5: BULK FIELD EDIT FOR SELECTED ROWS                             */}
      {/* ========================================================================= */}
      {isBulkEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit3 size={18} className="text-cyan-400" />
                <h3 className="text-base font-bold text-white">
                  Bulk Edit {selectedRowIndices.length} Selected Rows
                </h3>
              </div>
              <button onClick={() => setIsBulkEditModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-bold mb-1">Select Field to Modify:</label>
                <select
                  value={bulkEditColKey}
                  onChange={(e) => {
                    setBulkEditColKey(e.target.value);
                    setBulkEditVal("");
                  }}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                >
                  {currentSheet.columns
                    .filter((c) => !c.readOnly)
                    .map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label} ({c.type})
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">New Uniform Value to Apply:</label>
                {(() => {
                  const colDef = currentSheet.columns.find((c) => c.key === bulkEditColKey);
                  if (colDef?.type === "select") {
                    return (
                      <select
                        value={bulkEditVal}
                        onChange={(e) => setBulkEditVal(e.target.value)}
                        className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="">(Select value)</option>
                        {colDef.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    );
                  } else if (colDef?.type === "boolean") {
                    return (
                      <select
                        value={String(bulkEditVal)}
                        onChange={(e) => setBulkEditVal(e.target.value === "true")}
                        className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="true">TRUE (Checked)</option>
                        <option value="false">FALSE (Unchecked)</option>
                      </select>
                    );
                  } else {
                    return (
                      <input
                        type={colDef?.type === "number" || colDef?.type === "currency" ? "number" : "text"}
                        placeholder="Enter new value..."
                        value={bulkEditVal}
                        onChange={(e) => setBulkEditVal(e.target.value)}
                        className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    );
                  }
                })()}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1b2552]">
              <button
                onClick={() => setIsBulkEditModalOpen(false)}
                className="px-3 py-1.5 rounded-xl text-gray-400 hover:text-white text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyBulkEdit}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
              >
                Apply to {selectedRowIndices.length} Records
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 📊 MODAL 6: MANAGE COLUMNS & SCHEMA MODIFICATION                           */}
      {/* ========================================================================= */}
      {isManageColsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl max-w-lg w-full p-6 text-slate-100 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between pb-2 border-b border-[#232d5c]">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-cyan-400" />
                <h3 className="text-base font-bold text-white">Database Columns & Schema</h3>
              </div>
              <button onClick={() => setIsManageColsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-400">Total Columns: {currentSheet.columns.length}</span>
              <button
                onClick={() => {
                  setIsManageColsModalOpen(false);
                  setIsAddColModalOpen(true);
                }}
                className="px-3 py-1 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 hover:bg-cyan-500/30 text-xs font-bold flex items-center gap-1"
              >
                <Plus size={12} />
                <span>Add New Column</span>
              </button>
            </div>

            <div className="space-y-2">
              {currentSheet.columns.map((col) => {
                const isRenaming = renamingColKey === col.key;
                return (
                  <div
                    key={col.key}
                    className="p-3 rounded-2xl bg-[#090d24] border border-[#1b2552] flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex-1 min-w-0">
                      {isRenaming ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={renamedLabel}
                            onChange={(e) => setRenamedLabel(e.target.value)}
                            className="bg-[#12193b] border border-cyan-400 text-white rounded px-2 py-1 text-xs w-full"
                          />
                          <button
                            onClick={() => handleRenameColumn(col.key)}
                            className="p-1 rounded bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                          >
                            <Check size={12} />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white truncate">{col.label}</span>
                          <span className="text-[10px] font-mono text-cyan-400 px-1.5 py-0.2 rounded bg-black/40">
                            {col.type}
                          </span>
                          {col.readOnly && (
                            <span className="text-[9px] text-gray-500 font-mono">READ-ONLY</span>
                          )}
                        </div>
                      )}
                      <div className="text-[10px] text-gray-500 font-mono mt-0.5">Key: {col.key}</div>
                    </div>

                    <div className="flex items-center gap-1">
                      {!isRenaming && (
                        <button
                          onClick={() => {
                            setRenamingColKey(col.key);
                            setRenamedLabel(col.label);
                          }}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                          title="Rename Label"
                        >
                          <Edit3 size={13} />
                        </button>
                      )}
                      {col.isCustom && (
                        <button
                          onClick={() => handleDeleteColumn(col.key)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10"
                          title="Delete Custom Column"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-2 border-t border-[#1b2552]">
              <button
                onClick={() => setIsManageColsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 🔐 MODAL 7: ROLE-BASED LOGIN & CREDENTIALS SWITCHER MODAL                  */}
      {/* ========================================================================= */}
      {isRoleModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl max-w-2xl w-full p-6 text-slate-100 shadow-2xl space-y-5 animate-scaleUp">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#232d5c]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    SaaS Platform Role-Based Access Control (RBAC)
                  </h3>
                  <p className="text-xs text-gray-400">
                    Switch demo credentials or verify user permissions matrix for commercial tenant security.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsRoleModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-[#1f2854]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Currently Active Credentials Card */}
            <div className="p-4 rounded-2xl bg-[#080d24] border border-[#232d5c] space-y-2">
              <div className="text-[11px] uppercase tracking-wider font-bold text-cyan-400">
                ACTIVE AUTHENTICATED SESSION CREDENTIALS
              </div>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <div className="text-sm font-bold text-white">{currentUser.name}</div>
                  <div className="text-xs text-gray-400 font-mono">{currentUser.email}</div>
                </div>
                <div className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold border ${currentUser.badgeColor}`}>
                  {currentUser.roleTitle}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#1a234d] text-[11px] font-mono text-gray-400">
                <div>IP Address: <span className="text-gray-200">{currentUser.ip}</span></div>
                <div className="truncate">Session Token: <span className="text-cyan-300">{currentUser.token}</span></div>
              </div>
            </div>

            {/* Switch User Role Accounts */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-gray-300">
                Select Role Account to Test SaaS Privileges:
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {SAAS_ROLES.map((r) => {
                  const isCurrent = currentUser.id === r.id;
                  return (
                    <div
                      key={r.id}
                      onClick={() => {
                        setCurrentUser(r);
                        setIsRoleModalOpen(false);
                        playIndianLanguageVoiceAnnouncement(
                          `Switched SaaS role credentials to ${r.roleTitle}`,
                          currentLang
                        );
                      }}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isCurrent
                          ? "bg-cyan-950/40 border-cyan-400 shadow-md"
                          : "bg-[#111738] border-[#232d5c] hover:border-gray-500"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${r.avatarBg} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                          <User size={14} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{r.name}</div>
                          <div className="text-[10px] text-gray-400">{r.email}</div>
                        </div>
                      </div>

                      {isCurrent && (
                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Granular Permissions Matrix */}
            <div className="p-3.5 rounded-2xl bg-[#080d24] border border-[#232d5c] space-y-2">
              <div className="text-xs font-bold text-white flex items-center justify-between">
                <span>Granular Permissions for: {currentUser.roleKey.toUpperCase()}</span>
                <span className="text-[10px] text-gray-400 font-mono">RBAC ENGINE</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[11px]">
                {[
                  { label: "Read Database", active: currentUser.permissions.canRead },
                  { label: "Inline Cell Edit", active: currentUser.permissions.canWrite },
                  { label: "Delete Records", active: currentUser.permissions.canDelete },
                  { label: "Add Schema Column", active: currentUser.permissions.canAddColumn },
                  { label: "Export Records", active: currentUser.permissions.canExport },
                  { label: "Manage Roles & Keys", active: currentUser.permissions.canManageRoles },
                ].map((perm, idx) => (
                  <div
                    key={idx}
                    className={`p-2 rounded-xl flex items-center justify-between border ${
                      perm.active
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                    }`}
                  >
                    <span>{perm.label}</span>
                    {perm.active ? <Check size={12} /> : <X size={12} />}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsRoleModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ➕ MODAL 8: ADD CUSTOM COLUMN MODAL                                       */}
      {/* ========================================================================= */}
      {isAddColModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-cyan-400" />
                <h3 className="text-base font-bold text-white">Add Database Column</h3>
              </div>
              <button onClick={() => setIsAddColModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-bold mb-1">Column Label</label>
                <input
                  type="text"
                  placeholder="e.g. Courier Tracking Number"
                  value={newColLabel}
                  onChange={(e) => setNewColLabel(e.target.value)}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Data Type</label>
                <select
                  value={newColType}
                  onChange={(e) => setNewColType(e.target.value as DataType)}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="text">Text (String)</option>
                  <option value="number">Number (Integer / Decimal)</option>
                  <option value="currency">Currency (INR ₹)</option>
                  <option value="date">Date & Timestamp</option>
                  <option value="boolean">Boolean (Checkbox)</option>
                  <option value="select">Select / Enum</option>
                  <option value="phone">Phone / WhatsApp</option>
                  <option value="email">Email</option>
                  <option value="file">File Attachment</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Default Initial Value (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Unassigned"
                  value={newColDefault}
                  onChange={(e) => setNewColDefault(e.target.value)}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setIsAddColModalOpen(false)}
                className="px-3 py-1.5 rounded-xl text-gray-400 hover:text-white text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleAddColumn}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
              >
                Create Column
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
