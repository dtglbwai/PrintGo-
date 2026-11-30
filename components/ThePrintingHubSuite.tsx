import React, { useState, useEffect, useRef } from "react";
import {
  Printer, Package, Layers, Sliders, FileText, CheckCircle2,
  AlertTriangle, Eye, Download, Upload, Copy, Share2, Sparkles,
  RefreshCw, Box, Tag, ShieldCheck, Truck, CreditCard, ShoppingCart,
  ArrowRight, Check, Palette, Type, Image as ImageIcon, QrCode,
  Search, Filter, Info, Star, Percent, Settings, FileCheck,
  Ruler, Maximize2, RotateCcw, ExternalLink, Calendar, MapPin,
  Building2, Scissors, HelpCircle, ChevronRight, ChevronDown,
  Volume2, Zap, Clock, Bell, Smartphone, UserCheck, Flame, HardDrive,
  BookOpen, Gift, Camera, Cpu
} from "lucide-react";
import confetti from "canvas-confetti";
import QRCode from "qrcode";
import { EpogHubStoreLocator, EPOG_HUB_STORES, EpogHubStore } from "./epog_hubs/EpogHubStoreLocator";
import { EpogHubDocumentPrintingSuite } from "./epog_hubs/EpogHubDocumentPrintingSuite";
import { EpogHubCorporateGiftsHub } from "./epog_hubs/EpogHubCorporateGiftsHub";
import { EpogHubPhotoKeepsakesStudio } from "./epog_hubs/EpogHubPhotoKeepsakesStudio";
import { EpogHubDesignAssistModal } from "./epog_hubs/EpogHubDesignAssistModal";
import { EpogHubCorporateBusinessDesk } from "./epog_hubs/EpogHubCorporateBusinessDesk";
import { EpogKioskNetwork, EPOG_KIOSKS, EpogKiosk } from "./epog_kiosk/EpogKioskNetwork";
import { EpogCloudPrintStation } from "./epog_kiosk/EpogCloudPrintStation";
import { EpogSmartSlotSimulator } from "./epog_kiosk/EpogSmartSlotSimulator";
import { EpogEduWorksheetStudio, EPOG_EDU_WORKSHEETS, WorksheetItem } from "./epog_edu/EpogEduWorksheetStudio";
import { EpogEduCompanionPlayer } from "./epog_edu/EpogEduCompanionPlayer";
import { EpogDtfGangStudio } from "./epog_merch/EpogDtfGangStudio";
import { EpogPdfToolbox } from "./epog_pdf/EpogPdfToolbox";

export interface ThePrintingHubSuiteProps {
  currentLang?: string;
  onSpoolJob?: (job: {
    id: string;
    source: string;
    file: string;
    pages: number;
    copies: number;
    color: string;
    type: string;
    status: string;
    time: string;
  }) => void;
  onClose?: () => void;
  onOpenStorePos?: () => void;
}

// ---------------------------------------------------------------------------
// 1. DATA MODELS & CATALOG
// ---------------------------------------------------------------------------

export interface PrintProduct {
  id: string;
  category: "stationery" | "marketing" | "signage" | "packaging" | "apparel_gifts" | "stickers" | "photo";
  name: string;
  code: string;
  tagline: string;
  description: string;
  badge?: string;
  minQty: number;
  basePricePerUnit: number; // in INR
  hsnCode: string;
  gstRate: number; // 12 or 18%
  turnaroundDays: string;
  defaultSize: string;
  availableSizes: string[];
  paperGsmOptions: { gsm: string; label: string; priceMultiplier: number }[];
  finishOptions: { id: string; name: string; addOnCost: number }[];
  quantityTiers: { qty: number; discountPercent: number }[];
}

export const PRINT_PRODUCTS: PrintProduct[] = [
  // 1. Stationery
  {
    id: "prod-visiting-cards",
    category: "stationery",
    name: "Premium Business Cards",
    code: "BC-350-PREM",
    tagline: "350 GSM Art Board • Spot UV & Velvet Touch Ready",
    description: "Executive high-grade visiting cards with ultra-crisp offset printing, optional velvet soft-touch lamination, and raised spot UV.",
    badge: "BESTSELLER",
    minQty: 100,
    basePricePerUnit: 1.85,
    hsnCode: "4911",
    gstRate: 18,
    turnaroundDays: "Instant: 5-8 Mins (Auto Slitter)",
    defaultSize: "3.5\" x 2\" (89 x 51 mm)",
    availableSizes: ["3.5\" x 2\" (Standard)", "3.5\" x 2\" Rounded Corners", "Custom Square 2.5\" x 2.5\"", "PVC Plastic 85 x 54 mm"],
    paperGsmOptions: [
      { gsm: "300 GSM", label: "300 GSM Standard Art Board", priceMultiplier: 1.0 },
      { gsm: "350 GSM", label: "350 GSM Premium High Bulk", priceMultiplier: 1.2 },
      { gsm: "400 GSM", label: "400 GSM Ultra-Thick Luxury", priceMultiplier: 1.45 },
      { gsm: "Metallic", label: "300 GSM Pearl Metallic Shimmer", priceMultiplier: 1.6 }
    ],
    finishOptions: [
      { id: "matte_lam", name: "Thermal Matte Lamination", addOnCost: 0.35 },
      { id: "gloss_lam", name: "Thermal Gloss Lamination", addOnCost: 0.30 },
      { id: "velvet_touch", name: "Velvet Soft-Touch Luxury", addOnCost: 0.75 },
      { id: "spot_uv", name: "Raised Spot UV (Front Side)", addOnCost: 0.90 },
      { id: "gold_foil", name: "Metallic Gold Foil Stamping", addOnCost: 1.40 },
      { id: "silver_foil", name: "Metallic Silver Foil Stamping", addOnCost: 1.30 }
    ],
    quantityTiers: [
      { qty: 100, discountPercent: 0 },
      { qty: 250, discountPercent: 12 },
      { qty: 500, discountPercent: 22 },
      { qty: 1000, discountPercent: 35 },
      { qty: 2500, discountPercent: 45 },
      { qty: 5000, discountPercent: 55 }
    ]
  },
  {
    id: "prod-letterhead",
    category: "stationery",
    name: "Corporate Executive Letterheads",
    code: "LH-100-SUN",
    tagline: "100/120 GSM Sunshine Super White • Laser Guaranteed",
    description: "Smooth high-opacity watermarked bond/sunshine paper tested for office inkjet and laser printer feed without ink bleed.",
    minQty: 250,
    basePricePerUnit: 2.40,
    hsnCode: "4911",
    gstRate: 18,
    turnaroundDays: "Instant: 3-5 Mins",
    defaultSize: "A4 (210 x 297 mm)",
    availableSizes: ["A4 (210 x 297 mm)", "Executive (184 x 267 mm)", "Legal (216 x 356 mm)"],
    paperGsmOptions: [
      { gsm: "90 GSM", label: "90 GSM Executive Bond", priceMultiplier: 1.0 },
      { gsm: "100 GSM", label: "100 GSM Sunshine Ultra White", priceMultiplier: 1.15 },
      { gsm: "120 GSM", label: "120 GSM Alabaster Premium", priceMultiplier: 1.35 }
    ],
    finishOptions: [
      { id: "none", name: "Natural Smooth Sheet", addOnCost: 0 },
      { id: "pad_binding", name: "Notepad Top Glue Gumming (100 sheets/pad)", addOnCost: 0.20 }
    ],
    quantityTiers: [
      { qty: 250, discountPercent: 0 },
      { qty: 500, discountPercent: 15 },
      { qty: 1000, discountPercent: 28 },
      { qty: 2500, discountPercent: 40 }
    ]
  },
  {
    id: "prod-envelopes",
    category: "stationery",
    name: "Branded Peel & Seal Envelopes",
    code: "ENV-DL-OFF",
    tagline: "Custom Die-Cut • Peel & Seal Adhesive Strip",
    description: "Full-color corporate envelopes with self-adhesive release liner strip. Available in DL window/non-window, C5, and C4 catalog.",
    minQty: 250,
    basePricePerUnit: 3.10,
    hsnCode: "4817",
    gstRate: 18,
    turnaroundDays: "Instant: 5-8 Mins",
    defaultSize: "DL (110 x 220 mm)",
    availableSizes: ["DL (110 x 220 mm)", "DL with Poly Window", "C5 (162 x 229 mm)", "C4 (229 x 324 mm)"],
    paperGsmOptions: [
      { gsm: "100 GSM", label: "100 GSM Maplitho White", priceMultiplier: 1.0 },
      { gsm: "120 GSM", label: "120 GSM Sunshine Premium", priceMultiplier: 1.25 }
    ],
    finishOptions: [
      { id: "peel_seal", name: "Peel & Seal Silicon Tape", addOnCost: 0.25 },
      { id: "window", name: "Transparent Cellophane Window", addOnCost: 0.40 }
    ],
    quantityTiers: [
      { qty: 250, discountPercent: 0 },
      { qty: 500, discountPercent: 15 },
      { qty: 1000, discountPercent: 30 },
      { qty: 2000, discountPercent: 42 }
    ]
  },

  // 2. Marketing & Collateral
  {
    id: "prod-flyers",
    category: "marketing",
    name: "Flyers & Pamphlets",
    code: "FLY-130-ART",
    tagline: "130/170 GSM Gloss Art Paper • Vivid 4-Color Offset",
    description: "High-volume commercial promotional flyers with mirror-smooth gloss or satin matte art paper for door-to-door and counter distribution.",
    badge: "POPULAR",
    minQty: 500,
    basePricePerUnit: 1.20,
    hsnCode: "4911",
    gstRate: 12,
    turnaroundDays: "Instant: 3-5 Mins (Digital Press)",
    defaultSize: "A5 (148 x 210 mm)",
    availableSizes: ["A5 (148 x 210 mm)", "A4 (210 x 297 mm)", "DL (99 x 210 mm)", "A6 (105 x 148 mm)"],
    paperGsmOptions: [
      { gsm: "100 GSM", label: "100 GSM Gloss Art Paper", priceMultiplier: 0.9 },
      { gsm: "130 GSM", label: "130 GSM Gloss/Matte Art Paper", priceMultiplier: 1.0 },
      { gsm: "170 GSM", label: "170 GSM Heavy Art Paper", priceMultiplier: 1.3 },
      { gsm: "250 GSM", label: "250 GSM Stiff Cardboard Stock", priceMultiplier: 1.7 }
    ],
    finishOptions: [
      { id: "both_side", name: "Both Side Full Color (4/4)", addOnCost: 0.40 },
      { id: "fold_bifold", name: "Center Bi-fold Crease", addOnCost: 0.15 },
      { id: "fold_trifold", name: "Tri-fold (Letter Fold) Creasing", addOnCost: 0.25 }
    ],
    quantityTiers: [
      { qty: 500, discountPercent: 0 },
      { qty: 1000, discountPercent: 18 },
      { qty: 2500, discountPercent: 32 },
      { qty: 5000, discountPercent: 45 },
      { qty: 10000, discountPercent: 58 }
    ]
  },
  {
    id: "prod-brochures",
    category: "marketing",
    name: "Tri-Fold & Multi-Fold Brochures",
    code: "BRO-170-TRI",
    tagline: "170/250 GSM • Precision Score & Fold",
    description: "Multi-panel company brochures with machine creasing to prevent toner spine cracking. Bi-fold, Tri-fold, Z-fold, and Gate-fold configurations.",
    minQty: 250,
    basePricePerUnit: 3.80,
    hsnCode: "4911",
    gstRate: 12,
    turnaroundDays: "Instant: 6-10 Mins (Creased & Folded)",
    defaultSize: "A4 Open to Tri-Fold (6 Pages)",
    availableSizes: ["A4 Open to Tri-Fold (6 Pages)", "A4 Open to Bi-Fold (4 Pages)", "A3 Open to A4 Bi-Fold (4 Pages)"],
    paperGsmOptions: [
      { gsm: "130 GSM", label: "130 GSM Art Paper", priceMultiplier: 0.9 },
      { gsm: "170 GSM", label: "170 GSM Heavy Art Paper", priceMultiplier: 1.0 },
      { gsm: "250 GSM", label: "250 GSM Stiff Art Card", priceMultiplier: 1.35 },
      { gsm: "300 GSM", label: "300 GSM Premium Card", priceMultiplier: 1.6 }
    ],
    finishOptions: [
      { id: "matte_lam", name: "Both Sides Thermal Matte Lamination", addOnCost: 1.10 },
      { id: "gloss_lam", name: "Both Sides Thermal Gloss Lamination", addOnCost: 0.95 },
      { id: "spot_uv", name: "Cover Spot UV Gloss Highlights", addOnCost: 1.50 }
    ],
    quantityTiers: [
      { qty: 250, discountPercent: 0 },
      { qty: 500, discountPercent: 15 },
      { qty: 1000, discountPercent: 30 },
      { qty: 2500, discountPercent: 44 }
    ]
  },
  {
    id: "prod-booklets",
    category: "marketing",
    name: "Catalogues & Booklets",
    code: "CAT-SADDLE-8P",
    tagline: "Saddle-Stitched / Perfect Bound • 8 to 48 Pages",
    description: "Product catalogs, company profile brochures, and instruction manuals bound with dual wire staples or spine glue.",
    minQty: 100,
    basePricePerUnit: 18.50,
    hsnCode: "4901",
    gstRate: 12,
    turnaroundDays: "Instant: 8-15 Mins (Saddle Stitch)",
    defaultSize: "A4 Size 16-Page Saddle Stitch",
    availableSizes: ["A4 8-Page", "A4 16-Page", "A4 24-Page", "A5 16-Page", "A5 32-Page"],
    paperGsmOptions: [
      { gsm: "130 GSM", label: "130 GSM Innards + 250 GSM Cover", priceMultiplier: 1.0 },
      { gsm: "170 GSM", label: "170 GSM Innards + 300 GSM Laminated Cover", priceMultiplier: 1.35 }
    ],
    finishOptions: [
      { id: "cover_lam", name: "Cover Matte Lamination", addOnCost: 2.50 },
      { id: "cover_uv", name: "Cover Spot UV Logo", addOnCost: 4.00 }
    ],
    quantityTiers: [
      { qty: 100, discountPercent: 0 },
      { qty: 250, discountPercent: 14 },
      { qty: 500, discountPercent: 26 },
      { qty: 1000, discountPercent: 38 }
    ]
  },

  // 3. Large Format Signage
  {
    id: "prod-standee",
    category: "signage",
    name: "Aluminium Roll-Up Standee",
    code: "STN-6X2.5-ALU",
    tagline: "Heavy Aluminium Base • 280 Micron Non-Tearable Media",
    description: "Complete roll-up banner standee system with premium spring mechanism, top hanger clamp, collapsible tension rod, and black carry bag.",
    badge: "EVENT ESSENTIAL",
    minQty: 1,
    basePricePerUnit: 650,
    hsnCode: "4911",
    gstRate: 18,
    turnaroundDays: "Instant: 10-15 Mins (On-Spot Assemble)",
    defaultSize: "6 ft x 2.5 ft (72\" x 30\")",
    availableSizes: ["6 ft x 2.5 ft (Standard)", "6 ft x 3 ft (Wide Display)", "Luxury Wide Chrome Base 6 x 3 ft"],
    paperGsmOptions: [
      { gsm: "Star Media", label: "280 Micron Non-Curl Star Film", priceMultiplier: 1.0 },
      { gsm: "Satin Fabric", label: "Polyester Display Canvas Cloth", priceMultiplier: 1.4 }
    ],
    finishOptions: [
      { id: "matte_lam", name: "Cold Matte Lamination (Anti-Glare)", addOnCost: 90 },
      { id: "gloss_lam", name: "High Gloss Protective Lamination", addOnCost: 80 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 2, discountPercent: 8 },
      { qty: 5, discountPercent: 15 },
      { qty: 10, discountPercent: 24 },
      { qty: 25, discountPercent: 32 }
    ]
  },
  {
    id: "prod-flex-banner",
    category: "signage",
    name: "Vinyl Flex Banner (Outdoor)",
    code: "FLX-STAR-FRONT",
    tagline: "Eco-Solvent / UV Ink • Eyelets Every 2 Feet",
    description: "Weather-resistant, UV-cured outdoor flex signage with thermal welded reinforced hems and brass eyelets for hoardings and store shopfronts.",
    minQty: 1,
    basePricePerUnit: 14.0, // per sq ft
    hsnCode: "4911",
    gstRate: 18,
    turnaroundDays: "Instant: 8-12 Mins (Eco-Solvent)",
    defaultSize: "10 ft x 3 ft (30 Sq. Ft.)",
    availableSizes: ["Custom Dimensions (per sq. ft)", "6 ft x 3 ft", "8 ft x 4 ft", "10 ft x 3 ft", "12 ft x 5 ft"],
    paperGsmOptions: [
      { gsm: "Normal Flex", label: "280 GSM Frontlit Flex", priceMultiplier: 0.8 },
      { gsm: "Star Flex", label: "340 GSM High-Gloss Star Flex", priceMultiplier: 1.0 },
      { gsm: "Blackout Flex", label: "440 GSM Opaque Blackout (Zero Ghosting)", priceMultiplier: 1.4 },
      { gsm: "Backlit Flex", label: "510 GSM Translucent Glow-Sign Flex", priceMultiplier: 1.6 }
    ],
    finishOptions: [
      { id: "eyelets", name: "Reinforced Welded Borders + Brass Eyelets", addOnCost: 3.0 },
      { id: "rod_pocket", name: "Top & Bottom Pipe/Rod Pockets", addOnCost: 4.0 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 5, discountPercent: 10 },
      { qty: 10, discountPercent: 20 },
      { qty: 50, discountPercent: 35 }
    ]
  },
  {
    id: "prod-sunboard",
    category: "signage",
    name: "Sunboard / Sunpack Mounted Sign",
    code: "SUN-5MM-VINYL",
    tagline: "3mm / 5mm High-Density PVC Foam Board + Vinyl Paste",
    description: "Rigid display panels printed on polymeric vinyl, cold-laminated and machine mounted over high-density sunboard for point-of-sale displays.",
    minQty: 1,
    basePricePerUnit: 55, // per sq ft
    hsnCode: "3920",
    gstRate: 18,
    turnaroundDays: "Instant: 10-15 Mins (Mounted)",
    defaultSize: "3 ft x 2 ft (6 Sq. Ft.)",
    availableSizes: ["Custom Dimensions (per sq. ft)", "2 ft x 1.5 ft", "3 ft x 2 ft", "4 ft x 2 ft", "4 ft x 3 ft"],
    paperGsmOptions: [
      { gsm: "3mm Board", label: "3mm High-Density Sunboard", priceMultiplier: 1.0 },
      { gsm: "5mm Board", label: "5mm Heavy-Duty Sunboard", priceMultiplier: 1.35 },
      { gsm: "Sunpack", label: "3mm Fluted Sunpack Sheet (Lightweight)", priceMultiplier: 0.65 }
    ],
    finishOptions: [
      { id: "matte_lam", name: "Matte Anti-Scratch Lamination", addOnCost: 12 },
      { id: "gloss_lam", name: "Gloss Lamination", addOnCost: 10 },
      { id: "double_tape", name: "Industrial 3M Foam Mounting Tape on Back", addOnCost: 15 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 5, discountPercent: 12 },
      { qty: 20, discountPercent: 25 },
      { qty: 50, discountPercent: 38 }
    ]
  },

  // 4. Packaging & Labels
  {
    id: "prod-corrugated-box",
    category: "packaging",
    name: "Custom Retail Packaging & Rigid Counter Boxes",
    code: "BOX-3PLY-KRAFT",
    tagline: "3-Ply / 5-Ply Counter Mailer & Gift Box • Digital Cut & Crease",
    description: "Heavy crush-resistant corrugated cardboard mailer cartons tailored to exact dimensions with sharp custom branding.",
    badge: "ON-SPOT READY",
    minQty: 100,
    basePricePerUnit: 14.50,
    hsnCode: "4819",
    gstRate: 18,
    turnaroundDays: "On-Spot: 15-20 Mins (Digital Die Cut)",
    defaultSize: "8\" x 6\" x 4\" (Small)",
    availableSizes: ["8\" x 6\" x 4\" (Small)", "10\" x 8\" x 5\" (Medium)", "12\" x 10\" x 6\" (Large)", "Custom Die Dimensions"],
    paperGsmOptions: [
      { gsm: "3-Ply Kraft", label: "3-Ply Virgin Kraft (150 Burst Factor)", priceMultiplier: 1.0 },
      { gsm: "3-Ply White", label: "3-Ply White Bleached Outer Liner", priceMultiplier: 1.25 },
      { gsm: "5-Ply Heavy", label: "5-Ply Heavy Industrial Export Grade", priceMultiplier: 1.65 }
    ],
    finishOptions: [
      { id: "digital_print", name: "Full-Cover Multi-Color Digital Print", addOnCost: 6.0 },
      { id: "aqueous_coat", name: "Water-Resistant Aqueous Coating", addOnCost: 2.5 }
    ],
    quantityTiers: [
      { qty: 100, discountPercent: 0 },
      { qty: 250, discountPercent: 15 },
      { qty: 500, discountPercent: 28 },
      { qty: 1000, discountPercent: 42 }
    ]
  },
  {
    id: "prod-paper-bag",
    category: "packaging",
    name: "Custom Retail Paper Carry Bags",
    code: "BAG-KRAFT-TWIST",
    tagline: "150/200 GSM Kraft or Bleached Art Board with Twisted Rope Handle",
    description: "Eco-friendly branded retail shopping bags with reinforced turn-over top and cardboard bottom base insert.",
    minQty: 250,
    basePricePerUnit: 9.80,
    hsnCode: "4819",
    gstRate: 18,
    turnaroundDays: "Instant: 8-12 Mins",
    defaultSize: "8\" x 10\" x 3.5\" (Medium Boutique)",
    availableSizes: ["6\" x 8\" x 3\" (Small)", "8\" x 10\" x 3.5\" (Medium)", "10\" x 14\" x 4\" (Large Fashion)"],
    paperGsmOptions: [
      { gsm: "130 GSM Kraft", label: "130 GSM Brown Virgin Kraft", priceMultiplier: 1.0 },
      { gsm: "180 GSM Art Paper", label: "180 GSM Art Paper with Lamination", priceMultiplier: 1.45 },
      { gsm: "250 GSM Board", label: "250 GSM Luxury Heavy Cardboard", priceMultiplier: 1.8 }
    ],
    finishOptions: [
      { id: "twisted_handle", name: "Twisted Kraft Paper Handle", addOnCost: 0 },
      { id: "dori_rope", name: "Braided Nylon Dori Handle + Eyelets", addOnCost: 1.8 },
      { id: "gold_foil", name: "Hot Foil Stamped Logo on Front", addOnCost: 2.5 }
    ],
    quantityTiers: [
      { qty: 250, discountPercent: 0 },
      { qty: 500, discountPercent: 14 },
      { qty: 1000, discountPercent: 28 },
      { qty: 2500, discountPercent: 40 }
    ]
  },
  {
    id: "prod-diecut-stickers",
    category: "stickers",
    name: "Custom Die-Cut Vinyl Stickers & Labels",
    code: "STK-VINYL-KISS",
    tagline: "Waterproof Polymeric Vinyl • Any Custom Outline Contour Shape",
    description: "Individually die-cut or kiss-cut sheet stickers with UV protective lamination. Resists water, oils, and sunlight without peeling.",
    badge: "POPULAR",
    minQty: 100,
    basePricePerUnit: 2.20,
    hsnCode: "3919",
    gstRate: 18,
    turnaroundDays: "Instant: 3-5 Mins (Optical Plotter)",
    defaultSize: "2\" x 2\" (Circle / Square / Custom Shape)",
    availableSizes: ["2\" x 2\" (50 x 50 mm)", "3\" x 3\" (75 x 75 mm)", "4\" x 2\" (100 x 50 mm)", "A4 Sheet (Multi-Stickers)"],
    paperGsmOptions: [
      { gsm: "White Vinyl", label: "Gloss White Waterproof Vinyl (100 Micron)", priceMultiplier: 1.0 },
      { gsm: "Clear Vinyl", label: "Transparent Clear Vinyl (Ultra-Clear)", priceMultiplier: 1.25 },
      { gsm: "Metallic Foil", label: "Silver / Gold Chrome Metallic Foil Sticker", priceMultiplier: 1.6 },
      { gsm: "Paper Chromo", label: "Economy Chromo Sticker (Indoor Use)", priceMultiplier: 0.65 }
    ],
    finishOptions: [
      { id: "gloss_lam", name: "Clear Gloss Lamination", addOnCost: 0.30 },
      { id: "matte_lam", name: "Satin Matte Anti-Scratch Lamination", addOnCost: 0.35 },
      { id: "holographic", name: "Rainbow Hologram Over-Laminate", addOnCost: 0.85 }
    ],
    quantityTiers: [
      { qty: 100, discountPercent: 0 },
      { qty: 250, discountPercent: 18 },
      { qty: 500, discountPercent: 32 },
      { qty: 1000, discountPercent: 48 },
      { qty: 5000, discountPercent: 62 }
    ]
  },

  // 5. Apparel & Corporate Gifts
  {
    id: "prod-tshirt",
    category: "apparel_gifts",
    name: "Custom Round Neck Corporate T-Shirts",
    code: "APP-TSHIRT-180",
    tagline: "180 GSM 100% Bio-Washed Combed Cotton • DTF Full Color Print",
    description: "Premium breathable pre-shrunk cotton tees. Direct-to-Film (DTF) high-definition multi-color chest print that survives 50+ machine washes.",
    badge: "TRENDING",
    minQty: 5,
    basePricePerUnit: 240,
    hsnCode: "6109",
    gstRate: 5,
    turnaroundDays: "Instant: 4-6 Mins (DTF Heat Press)",
    defaultSize: "Men / Unisex Sizes (S, M, L, XL, XXL)",
    availableSizes: ["S (38\")", "M (40\")", "L (42\")", "XL (44\")", "XXL (46\")"],
    paperGsmOptions: [
      { gsm: "180 GSM", label: "180 GSM Single Jersey Combed Cotton", priceMultiplier: 1.0 },
      { gsm: "220 GSM", label: "220 GSM Heavyweight Streetwear Cotton", priceMultiplier: 1.35 },
      { gsm: "Dri-Fit", label: "160 GSM Breathable Polyester Sports Mesh", priceMultiplier: 0.85 }
    ],
    finishOptions: [
      { id: "front_dtf", name: "Front Chest Print (A4 Size HD DTF)", addOnCost: 0 },
      { id: "both_side", name: "Front Logo + Back Full Graphic (Dual Print)", addOnCost: 70 },
      { id: "embroidery", name: "Embroidered Left Chest Logo (Computerized)", addOnCost: 45 }
    ],
    quantityTiers: [
      { qty: 5, discountPercent: 0 },
      { qty: 15, discountPercent: 12 },
      { qty: 50, discountPercent: 24 },
      { qty: 100, discountPercent: 35 },
      { qty: 500, discountPercent: 48 }
    ]
  },
  {
    id: "prod-ceramic-mug",
    category: "apparel_gifts",
    name: "Sublimation Ceramic Coffee Mug",
    code: "GIFT-MUG-11OZ",
    tagline: "11 Oz / 325 ml Grade-A Ceramic • Microwave & Dishwasher Safe",
    description: "Glossy white porcelain coffee mug with high-gloss polymer glaze for 360-degree photo-realistic dye sublimation printing.",
    minQty: 1,
    basePricePerUnit: 125,
    hsnCode: "6911",
    gstRate: 18,
    turnaroundDays: "Instant: 3-5 Mins (Sublimation Clamp)",
    defaultSize: "11 Oz (325 ml) Standard",
    availableSizes: ["11 Oz Standard White", "11 Oz Inner Color (Red/Black/Blue)", "Magic Heat-Sensitive Mug (Reveals Photo when Hot)"],
    paperGsmOptions: [
      { gsm: "White Glaze", label: "Pure White Ceramic Grade A", priceMultiplier: 1.0 },
      { gsm: "Color Inside", label: "Dual Tone (Inner Color + Colored Handle)", priceMultiplier: 1.25 },
      { gsm: "Magic Mug", label: "Thermochromic Color Changing Magic Mug", priceMultiplier: 1.6 }
    ],
    finishOptions: [
      { id: "box_pack", name: "Individual Thermocol + White Window Box", addOnCost: 15 },
      { id: "gift_wrap", name: "Ribbon & Corporate Gift Packaging", addOnCost: 25 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 6, discountPercent: 10 },
      { qty: 24, discountPercent: 22 },
      { qty: 100, discountPercent: 36 },
      { qty: 500, discountPercent: 48 }
    ]
  },
  {
    id: "prod-sipper-bottle",
    category: "apparel_gifts",
    name: "Laser Engraved Stainless Steel Bottle",
    code: "GIFT-BOTTLE-750",
    tagline: "750 ml Double Wall Vacuum Insulated • Matte Powder Coating",
    description: "Keeps drinks cold 24h / hot 12h. Precision fiber laser engraving leaves a permanently etched silver steel brand logo.",
    minQty: 2,
    basePricePerUnit: 299,
    hsnCode: "7323",
    gstRate: 18,
    turnaroundDays: "Instant: 4-6 Mins (Laser Rotary)",
    defaultSize: "750 ml Capacity",
    availableSizes: ["500 ml Cola Bottle", "750 ml Sports Sipper", "1000 ml Executive Flask"],
    paperGsmOptions: [
      { gsm: "Single Wall", label: "Aluminium Light Sipper (Single Wall)", priceMultiplier: 0.75 },
      { gsm: "Insulated 304", label: "Food-Grade SS 304 Vacuum Flask", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "laser_engrave", name: "Precision Laser Engraving (Permanent)", addOnCost: 0 },
      { id: "uv_print", name: "Full Color UV Rotary Printing", addOnCost: 40 }
    ],
    quantityTiers: [
      { qty: 2, discountPercent: 0 },
      { qty: 10, discountPercent: 12 },
      { qty: 50, discountPercent: 24 },
      { qty: 100, discountPercent: 35 }
    ]
  },
  // 8. ePOG Hub Signature Innovations
  {
    id: "prod-thesis-binding",
    category: "stationery",
    name: "Hardbound Thesis & Project Dissertation",
    code: "THESIS-GOLD-FOIL",
    tagline: "University Approved Leatherette • Hot Foil Gold/Silver Embossed Spine",
    description: "Official PhD, Master's, and B.Tech thesis dissertation binding. Precision hot foil lettering on front and spine with satin ribbon marker.",
    badge: "EPOG HUB CAMPUS",
    minQty: 1,
    basePricePerUnit: 380,
    hsnCode: "4901",
    gstRate: 18,
    turnaroundDays: "Instant: 2-Hour Express Turnaround",
    defaultSize: "A4 (210 x 297 mm)",
    availableSizes: ["A4 Standard (210 x 297 mm)", "Executive (184 x 267 mm)", "Crown Quarto"],
    paperGsmOptions: [
      { gsm: "80 GSM", label: "80 GSM JK Copier Executive", priceMultiplier: 1.0 },
      { gsm: "100 GSM", label: "100 GSM Alabaster Bond (Thesis Standard)", priceMultiplier: 1.25 },
      { gsm: "130 GSM", label: "130 GSM Gloss Art Paper", priceMultiplier: 1.5 }
    ],
    finishOptions: [
      { id: "gold_foil", name: "Gold Foil Hot Stamp (Front & Spine)", addOnCost: 0 },
      { id: "silver_foil", name: "Silver Foil Hot Stamp", addOnCost: 0 },
      { id: "ribbon_marker", name: "Velvet Ribbon Bookmark", addOnCost: 20 },
      { id: "corner_guards", name: "Brass Metal Corner Guards", addOnCost: 45 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 3, discountPercent: 10 },
      { qty: 5, discountPercent: 18 },
      { qty: 10, discountPercent: 25 }
    ]
  },
  {
    id: "prod-acrylic-photo",
    category: "photo",
    name: "Frameless Acrylic Floating Photo Panel",
    code: "ACRYLIC-FLOAT-5MM",
    tagline: "5mm Cast Acrylic • Diamond Polished Edge • 4 Chrome Standoffs",
    description: "Ultra-vibrant direct reverse UV print with opaque white backing. Glass-like 3D depth with zero fading and 100-year archival guarantee.",
    badge: "GALLERY LUXURY",
    minQty: 1,
    basePricePerUnit: 799,
    hsnCode: "3926",
    gstRate: 18,
    turnaroundDays: "Instant: 2-Hour Express Turnaround",
    defaultSize: "12\" x 8\" (A4 Wall Floating)",
    availableSizes: ["8\" x 6\" Desktop", "12\" x 8\" Wall Floating", "16\" x 12\" Statement", "24\" x 18\" Gallery Master"],
    paperGsmOptions: [
      { gsm: "5mm Clear", label: "5mm Optical Cast Acrylic", priceMultiplier: 1.0 },
      { gsm: "8mm Ultra", label: "8mm Heavyweight Luxury Depth", priceMultiplier: 1.5 }
    ],
    finishOptions: [
      { id: "chrome_standoffs", name: "4x Solid Chrome Wall Standoffs", addOnCost: 0 },
      { id: "beveled_edge", name: "Diamond Hand-Polished 45° Bevel", addOnCost: 80 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 2, discountPercent: 10 },
      { qty: 4, discountPercent: 20 },
      { qty: 10, discountPercent: 30 }
    ]
  },
  {
    id: "prod-photobook",
    category: "photo",
    name: "Lay-Flat Seamless Hardcover Photo Book",
    code: "PHOTOBOOK-LAYFLAT",
    tagline: "250 GSM Lustre Photo Paper • 180° Panoramic Spreads",
    description: "Zero gutter loss lay-flat binding allowing seamless full-bleed panoramic photos across spreads. Matte velvet touch hardcover.",
    badge: "MEMORIES BESTSELLER",
    minQty: 1,
    basePricePerUnit: 999,
    hsnCode: "4901",
    gstRate: 18,
    turnaroundDays: "Instant: Same-Day 2-Hour Pickup",
    defaultSize: "8\" x 8\" Square (20 Pages)",
    availableSizes: ["8\" x 8\" Square (20 Pages)", "11\" x 8.5\" Landscape (30 Pages)", "12\" x 12\" Royal Album (40 Pages)"],
    paperGsmOptions: [
      { gsm: "250 GSM", label: "250 GSM Lustre Photo Sheet", priceMultiplier: 1.0 },
      { gsm: "300 GSM", label: "300 GSM Ultra-Pearl Metallic Paper", priceMultiplier: 1.35 }
    ],
    finishOptions: [
      { id: "matte_velvet", name: "Velvet Soft-Touch Hardcover", addOnCost: 0 },
      { id: "window_cutout", name: "Die-Cut Cover Photo Window", addOnCost: 120 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 2, discountPercent: 12 },
      { qty: 5, discountPercent: 22 }
    ]
  },
  {
    id: "prod-canvas-wrap",
    category: "photo",
    name: "Stretched Canvas Gallery Wrap",
    code: "CANVAS-WRAP-1.5",
    tagline: "380 GSM Textured Cotton Canvas • 1.5\" Pine Wood Stretcher",
    description: "Museum-grade fine art canvas hand-stretched over solid wooden stretcher bars with protective satin UV coat.",
    badge: "FINE ART",
    minQty: 1,
    basePricePerUnit: 650,
    hsnCode: "6304",
    gstRate: 18,
    turnaroundDays: "Instant: Same-Day 2-Hour Pickup",
    defaultSize: "16\" x 12\" (Gallery Wrap)",
    availableSizes: ["12\" x 8\" Compact", "16\" x 12\" Gallery Wrap", "20\" x 16\" Living Room", "30\" x 20\" Panorama"],
    paperGsmOptions: [
      { gsm: "380 GSM", label: "380 GSM Pure Cotton Canvas", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "gallery_wrap", name: "1.5\" Solid Pinewood Frame & Corner Wedges", addOnCost: 0 },
      { id: "floating_frame", name: "Outer Black / Walnut Floating Shadow Frame", addOnCost: 290 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 2, discountPercent: 10 },
      { qty: 5, discountPercent: 20 }
    ]
  },
  {
    id: "prod-wooden-plaque",
    category: "photo",
    name: "Laser Engraved Beechwood Photo Plaque",
    code: "PLAQUE-WOOD-ENGRAVE",
    tagline: "Natural Solid German Beechwood • High-Contrast Laser Relief",
    description: "Permanent high-precision laser etching with natural wood grain showing through. Includes brass desktop easel stand.",
    badge: "ECO KEEPSAKE",
    minQty: 1,
    basePricePerUnit: 549,
    hsnCode: "4420",
    gstRate: 18,
    turnaroundDays: "Instant: 4-6 Mins (Laser Engrave)",
    defaultSize: "7\" x 5\" Desktop Easel",
    availableSizes: ["6\" x 4\" Petite", "7\" x 5\" Desktop Easel", "9\" x 7\" Executive Plaque", "12\" x 9\" Wall Plaque"],
    paperGsmOptions: [
      { gsm: "Natural Wood", label: "18mm Solid Beechwood Block", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "brass_easel", name: "Desktop Brass Easel Stand Included", addOnCost: 0 },
      { id: "wall_keyhole", name: "Rear Keyhole Wall Hanging Bracket", addOnCost: 35 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 5, discountPercent: 12 },
      { qty: 20, discountPercent: 25 }
    ]
  },
  {
    id: "prod-magic-mug",
    category: "apparel_gifts",
    name: "Color Changing Magic Mug",
    code: "MUG-MAGIC-11OZ",
    tagline: "11 Oz Ceramic • Heat Activated Thermochromic Reveal",
    description: "Matte black ceramic at room temperature. Pour hot tea/coffee to instantly reveal your personalized full-color photo.",
    badge: "TOP GIFT",
    minQty: 1,
    basePricePerUnit: 299,
    hsnCode: "6911",
    gstRate: 18,
    turnaroundDays: "Instant: 4-6 Mins (Heat Press)",
    defaultSize: "11 Oz (325 ml)",
    availableSizes: ["11 Oz Standard", "15 Oz Jumbo", "11 Oz Heart Handle"],
    paperGsmOptions: [
      { gsm: "AAA Ceramic", label: "Grade AAA High-Gloss Ceramic", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "thermo_coat", name: "High-Density Thermochromic Coating", addOnCost: 0 },
      { id: "gift_box", name: "Satin Ribbon Gift Packaging", addOnCost: 25 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 6, discountPercent: 10 },
      { qty: 24, discountPercent: 22 },
      { qty: 100, discountPercent: 35 }
    ]
  },
  {
    id: "prod-welcome-kit",
    category: "apparel_gifts",
    name: "Employee Onboarding Welcome Hamper",
    code: "CORP-KIT-ONBOARD",
    tagline: "Magnetic Rigid Box • Flask + Debossed Journal + Metal Pen + Tee",
    description: "India's corporate standard for new hire onboarding. Custom laser engraved drinkware, blind debossed notebook, branded tee, and founder's welcome note.",
    badge: "ENTERPRISE B2B",
    minQty: 5,
    basePricePerUnit: 1199,
    hsnCode: "9989",
    gstRate: 18,
    turnaroundDays: "Instant: 24-48 Hour Bulk Batch",
    defaultSize: "Luxury Rigid Presentation Box",
    availableSizes: ["Standard Starter Kit", "Executive Leadership Hamper", "Tech Developer Pack", "Eco Sustainable Box"],
    paperGsmOptions: [
      { gsm: "Rigid Box", label: "1200 GSM Hardboard Magnetic Box", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "silver_foil_box", name: "Silver/Gold Foil Corporate Logo on Box", addOnCost: 0 },
      { id: "velvet_tray", name: "Custom Die-Cut EVA Foam / Velvet Tray", addOnCost: 75 }
    ],
    quantityTiers: [
      { qty: 5, discountPercent: 0 },
      { qty: 25, discountPercent: 7 },
      { qty: 50, discountPercent: 12 },
      { qty: 100, discountPercent: 18 },
      { qty: 250, discountPercent: 25 }
    ]
  },
  // 9. ePOG AutoKiosk & ePOG EduPrint Innovations
  {
    id: "prod-epog-autokiosk-instant",
    category: "stationery",
    name: "ePOG AutoKiosk 60s Automated Kiosk Print",
    code: "VP-CLOUD-KIOSK",
    tagline: "High-Speed Laser Duplex • Patented Smart-Slot Locked Privacy",
    description: "Upload via phone or cloud, choose any 24/7 automated kiosk, pay cashless via UPI QR, and retrieve your document from a private servo-locked slot in <60 seconds.",
    badge: "24/7 PATENTED KIOSK",
    minQty: 1,
    basePricePerUnit: 2,
    hsnCode: "4901",
    gstRate: 18,
    turnaroundDays: "Instant: <60 Seconds At Kiosk",
    defaultSize: "A4 (210 x 297 mm)",
    availableSizes: ["A4 Standard", "A3 Ledger", "Legal (8.5\" x 14\")"],
    paperGsmOptions: [
      { gsm: "75 GSM", label: "Tray 1: 75 GSM High-Brightness Bond", priceMultiplier: 1.0 },
      { gsm: "100 GSM", label: "Tray 2: 100 GSM Executive Ultra-White Bond", priceMultiplier: 1.5 },
      { gsm: "210 GSM", label: "Tray 3: 210 GSM Heavyweight Gloss Photo Stock", priceMultiplier: 3.0 }
    ],
    finishOptions: [
      { id: "duplex_auto", name: "Automatic Two-Sided Laser Duplex (-10% Eco Rebate)", addOnCost: 0 },
      { id: "corner_staple", name: "In-Kiosk Automatic Corner Staple", addOnCost: 5 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 50, discountPercent: 10 },
      { qty: 100, discountPercent: 20 }
    ]
  },
  {
    id: "prod-epog-edu-worksheet",
    category: "stationery",
    name: "ePOG EduPrint Personalized Learning Worksheet",
    code: "OLA-PRINT-WS",
    tagline: "Screen-Free Vector Printables • Phonics Audio Companion QR",
    description: "Personalized educational worksheets with student name, school grade, and encouragement badge. High-contrast eco outline or vibrant laser color.",
    badge: "SCREEN-FREE LEARNING",
    minQty: 1,
    basePricePerUnit: 3,
    hsnCode: "4901",
    gstRate: 18,
    turnaroundDays: "Instant: 2-3 Mins Laser",
    defaultSize: "A4 (210 x 297 mm)",
    availableSizes: ["A4 Borderless", "A3 Activity Mat", "US Letter"],
    paperGsmOptions: [
      { gsm: "100 GSM", label: "100 GSM Smooth Heavy Paper (No Bleed Through)", priceMultiplier: 1.0 },
      { gsm: "170 GSM", label: "170 GSM Matte Cardstock (Crayon & Watercolors)", priceMultiplier: 1.8 }
    ],
    finishOptions: [
      { id: "eco_outline", name: "Toner-Saver Eco Line Art (Saves 70% Ink)", addOnCost: 0 },
      { id: "matte_lam_sheet", name: "Reusable Write-and-Wipe Dry Erase Lamination", addOnCost: 20 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 10, discountPercent: 15 },
      { qty: 30, discountPercent: 25 }
    ]
  },
  {
    id: "prod-epog-edu-booklet",
    category: "stationery",
    name: "ePOG EduPrint 24-Page Bound Activity Workbook",
    code: "OLA-BOOKLET-24P",
    tagline: "Personalized Calm Learning Curriculum • Saddle-Stitch or Metal Wiro",
    description: "Complete curated activity workbook tailored to preschool, kindergarten, or early STEM. Includes 300 GSM laminated cover and child's nameplate.",
    badge: "WORKBOOK HIT",
    minQty: 1,
    basePricePerUnit: 149,
    hsnCode: "4901",
    gstRate: 18,
    turnaroundDays: "Instant: 5-8 Mins (Auto Booklet Maker)",
    defaultSize: "A4 Booklet (24 Pages)",
    availableSizes: ["16-Page Starter Pack", "24-Page Full Curriculum", "32-Page Master Workbook"],
    paperGsmOptions: [
      { gsm: "100 GSM Inside", label: "100 GSM Interior + 300 GSM Laminated Cover", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "saddle_stitch_wire", name: "Saddle-Stitch Center Heavy Staples", addOnCost: 0 },
      { id: "wiro_spiral_ring", name: "Twin-Loop Metal Wiro Spiral Lay-Flat Binding", addOnCost: 45 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 5, discountPercent: 12 },
      { qty: 25, discountPercent: 25 }
    ]
  },
  // 10. ePOG MerchPOD DTF & ePOG PrepressPDF Innovations
  {
    id: "prod-mpw-dtf-gang",
    category: "apparel_gifts",
    name: "ePOG MerchPOD 24\" DTF Master Gang Sheet",
    code: "MPW-DTF-GANG-24",
    tagline: "Direct-to-Film • 100% White Choke Underbase • 160°C Heat Press",
    description: "Multi-design gang sheet roll printing with thermoset polyurethane powder curing. Ready for instant 15-second heat transfer on 100% cotton, polyester, denim, and caps with 50+ wash longevity.",
    badge: "EPOG MERCHPOD DTF",
    minQty: 1,
    basePricePerUnit: 299,
    hsnCode: "8443",
    gstRate: 18,
    turnaroundDays: "Instant: 5-10 Mins (Roll Print & Cure)",
    defaultSize: "24\" × 36\" (1 Yard Master Sheet)",
    availableSizes: ["24\" × 24\" Half Sheet", "24\" × 36\" Standard Yard", "24\" × 60\" Pro Run", "24\" × 120\" Master Roll"],
    paperGsmOptions: [
      { gsm: "75u Cold Peel", label: "75 Micron Matte Cold-Peel PET Film", priceMultiplier: 1.0 },
      { gsm: "100u Instant Hot", label: "100 Micron Premium Instant Hot-Peel Film", priceMultiplier: 1.25 }
    ],
    finishOptions: [
      { id: "halo_choke", name: "0.5pt White Underbase Choke Bleed Shield", addOnCost: 0 },
      { id: "anti_static", name: "Anti-Static Double-Sided Slip Coating", addOnCost: 20 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 5, discountPercent: 15 },
      { qty: 20, discountPercent: 30 }
    ]
  },
  {
    id: "prod-mpw-uvdtf-stickers",
    category: "stickers",
    name: "ePOG MerchPOD UV DTF 3D Embossed Varnish Decal",
    code: "MPW-UVDTF-3D",
    tagline: "Cold Peel-and-Stick • Gloss Varnish Relief • Glass & Metal Decal",
    description: "No heat press required! Transfer full-color prints with raised 3D clear tactile varnish directly onto glass tumblers, metal flasks, wood plaques, laptops, and hard substrates.",
    badge: "UV DTF 3D",
    minQty: 1,
    basePricePerUnit: 199,
    hsnCode: "8443",
    gstRate: 18,
    turnaroundDays: "Instant: 4-6 Mins UV Cure",
    defaultSize: "A4 Decal Sheet (8.25\" × 11.75\")",
    availableSizes: ["A4 Sheet (8.25\" × 11.75\")", "A3 Sheet (11.75\" × 16.5\")", "24\" × 36\" Master Roll"],
    paperGsmOptions: [
      { gsm: "UV AB Film", label: "Optical UV DTF Dual A/B Transfer Carrier", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "tactile_varnish", name: "3D High-Gloss Tactile Emboss Varnish", addOnCost: 0 },
      { id: "holographic_foil", name: "Holographic Rainbow Foil Sheen", addOnCost: 50 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 10, discountPercent: 12 },
      { qty: 50, discountPercent: 25 }
    ]
  },
  {
    id: "prod-epog-prepress-pdf",
    category: "stationery",
    name: "ePOG PrepressPDF Prepress Imposition & CTP Plates",
    code: "EPOG-PREPRESS-CTP",
    tagline: "100% In-Browser Privacy • Saddle-Stitch Booklets • 300 DPI CTP RIP",
    description: "Automated N-up booklet signature imposition, 3mm bleed margin expansion, printer crop marks, CMYK color density bars, and Bates numbering directly in the browser.",
    badge: "EPOG PDF ENGINE",
    minQty: 1,
    basePricePerUnit: 25,
    hsnCode: "4911",
    gstRate: 18,
    turnaroundDays: "Instant: Real-Time (<10 Seconds)",
    defaultSize: "Press Sheet (13\" × 19\" SRA3)",
    availableSizes: ["SRA3 Press Sheet (13\" × 19\")", "Full Imperial (20\" × 30\")", "B1 Master (28\" × 40\")"],
    paperGsmOptions: [
      { gsm: "Digital RIP", label: "Client-Side Vector PDF RIP & Impose", priceMultiplier: 1.0 }
    ],
    finishOptions: [
      { id: "saddle_stitch", name: "Prepress Saddle-Stitch Signature Book Folds", addOnCost: 0 },
      { id: "cmyk_bars", name: "CMYK Color Density Calibration Target", addOnCost: 0 }
    ],
    quantityTiers: [
      { qty: 1, discountPercent: 0 },
      { qty: 10, discountPercent: 20 },
      { qty: 50, discountPercent: 40 }
    ]
  }
];

// Substrates for Swatch Book
export interface SubstrateSwatch {
  id: string;
  name: string;
  category: string;
  gsmRange: string;
  texture: string;
  opacity: string;
  recommendedUse: string;
  sampleStatus: "In Stock" | "Low Stock";
  colorHex: string;
}

export const SUBSTRATE_SWATCHES: SubstrateSwatch[] = [
  {
    id: "swatch-art-paper-gloss",
    name: "Gloss Art Paper",
    category: "Coated Paper",
    gsmRange: "100 - 170 GSM",
    texture: "High-reflection mirror glaze, clay coated",
    opacity: "96% Opacity",
    recommendedUse: "Flyers, pamphlets, magazine covers, product brochures",
    sampleStatus: "In Stock",
    colorHex: "#f8fafc"
  },
  {
    id: "swatch-art-board-matte",
    name: "Velvet Matte Art Board",
    category: "Cardstock",
    gsmRange: "300 - 400 GSM",
    texture: "Micro-porous smooth non-glare surface",
    opacity: "99.8% Opacity",
    recommendedUse: "Premium visiting cards, table tent cards, wedding inserts",
    sampleStatus: "In Stock",
    colorHex: "#f1f5f9"
  },
  {
    id: "swatch-sunshine-bond",
    name: "Sunshine Super White Bond",
    category: "Uncoated Woodfree",
    gsmRange: "90 - 120 GSM",
    texture: "Natural fibrous tactile feel, zero laser jam",
    opacity: "92% Opacity",
    recommendedUse: "Corporate letterheads, official certificates, executive stationery",
    sampleStatus: "In Stock",
    colorHex: "#ffffff"
  },
  {
    id: "swatch-metallic-pearl",
    name: "Majestic Pearl Metallic Board",
    category: "Specialty Substrate",
    gsmRange: "280 - 320 GSM",
    texture: "Subtle pearlescent mica shimmer with dual-tone reflection",
    opacity: "99% Opacity",
    recommendedUse: "Luxury invitation cards, VIP business cards, perfume tags",
    sampleStatus: "In Stock",
    colorHex: "#fef3c7"
  },
  {
    id: "swatch-linen-textured",
    name: "Royal Linen Embossed",
    category: "Textured Specialty",
    gsmRange: "250 - 300 GSM",
    texture: "Cross-hatch woven cloth linen texture",
    opacity: "98% Opacity",
    recommendedUse: "Art certificates, hotel menu cards, premium stationery",
    sampleStatus: "In Stock",
    colorHex: "#fef9c3"
  },
  {
    id: "swatch-poly-vinyl-sticker",
    name: "Waterproof Polymeric Vinyl",
    category: "Self-Adhesive Film",
    gsmRange: "100 Micron + 140g Liner",
    texture: "Pliable PVC film with permanent solvent acrylic adhesive",
    opacity: "100% Blockout",
    recommendedUse: "Die-cut decals, product labels, bottle stickers, bumper stickers",
    sampleStatus: "In Stock",
    colorHex: "#e2e8f0"
  },
  {
    id: "swatch-star-flex",
    name: "Star Backlit & Frontlit Flex",
    category: "Large Format Vinyl",
    gsmRange: "340 - 510 GSM",
    texture: "Reinforced polyester scrim mesh coated with PVC",
    opacity: "High Tensile Tear-Proof",
    recommendedUse: "Outdoor billboards, store fascia glow-sign boards, exhibition backdrops",
    sampleStatus: "In Stock",
    colorHex: "#cbd5e1"
  },
  {
    id: "swatch-sunboard-pvc",
    name: "High-Density Foam Sunboard",
    category: "Rigid Substrate",
    gsmRange: "3mm - 5mm Rigid PVC",
    texture: "Matte closed-cell foam PVC, featherweight yet rigid",
    opacity: "100% Solid Rigid",
    recommendedUse: "POS displays, directional signage, event selfie frames, 3D cutouts",
    sampleStatus: "In Stock",
    colorHex: "#e0f2fe"
  }
];

// On-Spot Production Pipeline Stages (100% In-House • Instant Fulfillment)
export interface ProductionJob {
  id: string;
  orderNumber: string;
  tokenNumber: string; // e.g. "SPOT-042"
  customerName: string;
  productName: string;
  qty: number;
  specs: string;
  stage: "intake" | "preflight" | "press" | "finishing" | "ready_counter" | "collected";
  operator: string;
  machine: string;
  finishingTool?: string;
  slaDeadline: string;
  intakeChannel: "Walk-in Counter QR" | "Direct USB / SD Media" | "Counter WhatsApp Web" | "B2B Trade Desk";
  counterStation: string;
  pickupCode: string;
  callAlertStatus?: string;
}

export const INITIAL_PRODUCTION_JOBS: ProductionJob[] = [
  {
    id: "JOB-9104",
    orderNumber: "ORD-2026-9104",
    tokenNumber: "SPOT-042",
    customerName: "Apex Retailers (Pawan K. - Walk-In)",
    productName: "Premium Business Cards (Spot UV)",
    qty: 500,
    specs: "350 GSM Art Board • Velvet Touch • Auto Slitter Cut & Boxed",
    stage: "ready_counter",
    operator: "Sanjay Verma (Counter Lead)",
    machine: "Canon imagePRESS C810 Digital Press",
    finishingTool: "Duplo Auto Business Card Slitter #1",
    slaDeadline: "READY FOR PICKUP (0 Mins)",
    intakeChannel: "Walk-in Counter QR",
    counterStation: "Counter Bay #1 (Pick Up Now)",
    pickupCode: "PIN-429",
    callAlertStatus: "Token Called to Counter Bay #1"
  },
  {
    id: "JOB-9105",
    orderNumber: "ORD-2026-9105",
    tokenNumber: "SPOT-043",
    customerName: "Rahul Sharma (Express Client)",
    productName: "Custom Die-Cut Vinyl Stickers",
    qty: 250,
    specs: "Waterproof Vinyl • Contour Optical Kiss Cut",
    stage: "finishing",
    operator: "Ramesh Sharma",
    machine: "Graphtec CE7000-60 Optical Contour Plotter",
    finishingTool: "Contour Kiss Cutter & Weeding Bench",
    slaDeadline: "Ready in 3 Mins",
    intakeChannel: "Direct USB / SD Media",
    counterStation: "Counter Bay #2",
    pickupCode: "PIN-881"
  },
  {
    id: "JOB-9106",
    orderNumber: "ORD-2026-9106",
    tokenNumber: "SPOT-044",
    customerName: "Pooja M. (Gift Customer)",
    productName: "Custom Ceramic Magic Photo Mug",
    qty: 2,
    specs: "11oz White Sublimation Mug • High Gloss Full Wrap",
    stage: "press",
    operator: "Vikas Patil",
    machine: "Pneumatic Dual Heat Press #2 (200°C 40s)",
    finishingTool: "Rapid Cooling Station",
    slaDeadline: "Ready in 2 Mins",
    intakeChannel: "Counter WhatsApp Web",
    counterStation: "Gift & Apparel Desk",
    pickupCode: "PIN-304"
  },
  {
    id: "JOB-9107",
    orderNumber: "ORD-2026-9107",
    tokenNumber: "SPOT-045",
    customerName: "Dr. Alok Verma (Clinic)",
    productName: "Executive Prescription Letterheads",
    qty: 500,
    specs: "100 GSM Bond Paper • Single Side Color • Crisp Fold",
    stage: "preflight",
    operator: "Anand M. (Prepress)",
    machine: "Canon imagePRESS C810 Digital Press",
    finishingTool: "Precision Hydraulic Guillotine",
    slaDeadline: "Ready in 6 Mins",
    intakeChannel: "Walk-in Counter QR",
    counterStation: "Counter Bay #1",
    pickupCode: "PIN-612"
  },
  {
    id: "JOB-9108",
    orderNumber: "ORD-2026-9108",
    tokenNumber: "SPOT-041",
    customerName: "Vikram Malhotra (B2B Trade Jobber)",
    productName: "A3 Gloss Restaurant Menus & Table Tents",
    qty: 150,
    specs: "300 GSM Art Board • Dual Gloss Laminated & Creased",
    stage: "collected",
    operator: "Store Counter Cashier",
    machine: "Konica Minolta AccurioPrint C4065",
    finishingTool: "Matrix Thermal Roll Laminator",
    slaDeadline: "Collected on Spot (Paid via UPI)",
    intakeChannel: "B2B Trade Desk",
    counterStation: "Counter Bay #3",
    pickupCode: "PIN-109",
    callAlertStatus: "Handed over to customer"
  }
];

// Preflight Sample Issues
export interface PreflightCheckResult {
  fileName: string;
  fileSizeBytes: number;
  dimensionsMm: { width: number; height: number };
  dpi: number;
  colorSpace: "CMYK" | "RGB" | "Mixed";
  bleedMm: number;
  safeMarginMm: number;
  fontOutlined: boolean;
  cutlineLayerPresent: boolean;
  issues: {
    severity: "error" | "warning" | "pass";
    title: string;
    description: string;
    fixSuggestion: string;
  }[];
  overallStatus: "approved" | "warning" | "rejected";
}

// ---------------------------------------------------------------------------
// MAIN THE PRINTING HUB COMPONENT
// ---------------------------------------------------------------------------

export function ThePrintingHubSuite({
  currentLang = "en",
  onSpoolJob,
  onClose,
  onOpenStorePos
}: ThePrintingHubSuiteProps) {
  // Navigation tabs (ePOG Hub + ePOG AutoKiosk + ePOG EduPrint + ePOG MerchPOD + ePOG PrepressPDF)
  type HubTab =
    | "catalog"
    | "calculator"
    | "epog_dtf_gang"
    | "epog_pdf"
    | "store_locator"
    | "document_printing"
    | "corporate_gifts"
    | "photo_keepsakes"
    | "epog_autokiosks"
    | "epog_cloud_station"
    | "epog_slot_simulator"
    | "epog_edu_worksheets"
    | "epog_edu_player"
    | "preflight"
    | "mockup_studio"
    | "production"
    | "corporate_procurement"
    | "b2b_reseller"
    | "swatches"
    | "templates";

  const [activeTab, setActiveTab] = useState<HubTab>("catalog");
  const [selectedEpogHubStore, setSelectedEpogHubStore] = useState<EpogHubStore>(EPOG_HUB_STORES[0]);
  const [showDesignAssistModal, setShowDesignAssistModal] = useState<boolean>(false);

  // ePOG AutoKiosk 24/7 Automated Kiosk State
  const [selectedEpogKiosk, setSelectedEpogKiosk] = useState<EpogKiosk>(EPOG_KIOSKS[0]);
  const [simulatorPin, setSimulatorPin] = useState<string>("849201");
  const [simulatorToken, setSimulatorToken] = useState<string>("VP-BLR-84920");
  const [simulatorJobDetails, setSimulatorJobDetails] = useState<any>({
    fileName: "Annual_Report_Presentation.pdf",
    totalPages: 12,
    totalAmount: 48,
    selectedBay: 3,
    kioskName: EPOG_KIOSKS[0].name
  });

  // ePOG EduPrint Educational Worksheets State
  const [selectedOlaWorksheet, setSelectedOlaWorksheet] = useState<WorksheetItem>(EPOG_EDU_WORKSHEETS[0]);

  // Selected Category in Catalog
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // -------------------------------------------------------------------------
  // 2. DYNAMIC PRICE CALCULATOR STATE
  // -------------------------------------------------------------------------
  const [calcProduct, setCalcProduct] = useState<PrintProduct>(PRINT_PRODUCTS[0]);
  const [calcQty, setCalcQty] = useState<number>(500);
  const [calcSize, setCalcSize] = useState<string>(PRINT_PRODUCTS[0].defaultSize);
  const [calcCustomWidth, setCalcCustomWidth] = useState<number>(3.5);
  const [calcCustomHeight, setCalcCustomHeight] = useState<number>(2.0);
  const [calcDimensionUnit, setCalcDimensionUnit] = useState<"inches" | "mm" | "cm" | "ft">("inches");
  const [calcPrintSide, setCalcPrintSide] = useState<"single" | "both">("both");
  const [calcPaperGsm, setCalcPaperGsm] = useState<string>(PRINT_PRODUCTS[0].paperGsmOptions[1]?.gsm || "350 GSM");
  const [calcSelectedFinishes, setCalcSelectedFinishes] = useState<string[]>(["matte_lam"]);
  const [calcTurnaround, setCalcTurnaround] = useState<"standard" | "express" | "rush">("standard");
  const [calcClientPincode, setCalcClientPincode] = useState<string>("400001");
  const [calcIsB2BReseller, setCalcIsB2BReseller] = useState<boolean>(false);
  const [calcResellerTier, setCalcResellerTier] = useState<"silver" | "gold" | "platinum">("gold");
  const [calcQuotationModal, setCalcQuotationModal] = useState<boolean>(false);
  const [calcQrCodeDataUrl, setCalcQrCodeDataUrl] = useState<string>("");

  // Update calculator when calcProduct changes
  useEffect(() => {
    setCalcSize(calcProduct.defaultSize);
    setCalcPaperGsm(calcProduct.paperGsmOptions[0]?.gsm || "");
    setCalcSelectedFinishes([]);
    if (calcQty < calcProduct.minQty) {
      setCalcQty(calcProduct.minQty);
    }
  }, [calcProduct.id]);

  // Dynamic Price Computation
  const calculatedPricing = React.useMemo(() => {
    let baseRate = calcProduct.basePricePerUnit;

    // GSM multiplier
    const gsmOpt = calcProduct.paperGsmOptions.find(g => g.gsm === calcPaperGsm);
    const gsmMultiplier = gsmOpt ? gsmOpt.priceMultiplier : 1.0;
    let unitCost = baseRate * gsmMultiplier;

    // Print Side Multiplier
    if (calcPrintSide === "both") {
      unitCost *= 1.45; // 45% surcharge for double sided
    }

    // Finishes add-on
    let finishesAddOnTotal = 0;
    calcSelectedFinishes.forEach(fId => {
      const finish = calcProduct.finishOptions.find(f => f.id === fId);
      if (finish) finishesAddOnTotal += finish.addOnCost;
    });
    unitCost += finishesAddOnTotal;

    // Quantity Tier Discount
    let discountPercent = 0;
    const sortedTiers = [...calcProduct.quantityTiers].sort((a, b) => b.qty - a.qty);
    for (const tier of sortedTiers) {
      if (calcQty >= tier.qty) {
        discountPercent = tier.discountPercent;
        break;
      }
    }

    // B2B Reseller Extra Discount
    let resellerExtraDiscount = 0;
    if (calcIsB2BReseller) {
      if (calcResellerTier === "silver") resellerExtraDiscount = 10;
      else if (calcResellerTier === "gold") resellerExtraDiscount = 20;
      else if (calcResellerTier === "platinum") resellerExtraDiscount = 30;
    }

    const totalDiscountPercent = Math.min(65, discountPercent + resellerExtraDiscount);
    const discountedUnitCost = unitCost * (1 - totalDiscountPercent / 100);

    let subtotal = discountedUnitCost * calcQty;

    // Turnaround SLA Surcharge
    let slaMultiplier = 1.0;
    if (calcTurnaround === "express") slaMultiplier = 1.15; // +15%
    if (calcTurnaround === "rush") slaMultiplier = 1.30; // +30%
    subtotal *= slaMultiplier;

    // GST
    const gstRate = calcProduct.gstRate;
    const gstAmount = (subtotal * gstRate) / 100;
    const cgst = gstAmount / 2;
    const sgst = gstAmount / 2;
    const grandTotal = subtotal + gstAmount;

    return {
      rawUnitCost: unitCost,
      discountPercent: totalDiscountPercent,
      finalUnitCost: discountedUnitCost * slaMultiplier,
      subtotal: Math.round(subtotal),
      gstRate,
      gstAmount: Math.round(gstAmount),
      cgst: Math.round(cgst),
      sgst: Math.round(sgst),
      grandTotal: Math.round(grandTotal),
      savingsAmount: Math.round((unitCost * calcQty) - subtotal)
    };
  }, [
    calcProduct,
    calcQty,
    calcPaperGsm,
    calcPrintSide,
    calcSelectedFinishes,
    calcTurnaround,
    calcIsB2BReseller,
    calcResellerTier
  ]);

  // Generate Quotation QR Code
  useEffect(() => {
    const quotePayload = `THEPRINTINGHUB:EST-${Math.floor(100000 + Math.random() * 900000)}|PROD:${calcProduct.code}|QTY:${calcQty}|TOTAL:INR${calculatedPricing.grandTotal}|GSTIN:27AAAAA0000A1Z5`;
    QRCode.toDataURL(quotePayload, { width: 140, margin: 1 })
      .then(url => setCalcQrCodeDataUrl(url))
      .catch(() => {});
  }, [calculatedPricing.grandTotal, calcProduct.code, calcQty]);

  // -------------------------------------------------------------------------
  // 3. PREFLIGHT ARTWORK INSPECTION ENGINE
  // -------------------------------------------------------------------------
  const [preflightSelectedDemo, setPreflightSelectedDemo] = useState<"pass" | "low_res" | "bleed_error">("pass");
  const [preflightShowBleedGuide, setPreflightShowBleedGuide] = useState<boolean>(true);
  const [preflightShowTrimGuide, setPreflightShowTrimGuide] = useState<boolean>(true);
  const [preflightShowSafeGuide, setPreflightShowSafeGuide] = useState<boolean>(true);
  const [preflightShowHeatmap, setPreflightShowHeatmap] = useState<boolean>(false);
  const [preflightTargetProduct, setPreflightTargetProduct] = useState<string>("prod-visiting-cards");
  const [preflightIsScanning, setPreflightIsScanning] = useState<boolean>(false);

  const preflightReports: Record<"pass" | "low_res" | "bleed_error", PreflightCheckResult> = {
    pass: {
      fileName: "Corporate_Stationery_VisitingCard_Master_CMYK.pdf",
      fileSizeBytes: 14285000,
      dimensionsMm: { width: 95, height: 57 }, // 89x51 + 3mm bleed each side
      dpi: 350,
      colorSpace: "CMYK",
      bleedMm: 3.0,
      safeMarginMm: 4.2,
      fontOutlined: true,
      cutlineLayerPresent: true,
      overallStatus: "approved",
      issues: [
        {
          severity: "pass",
          title: "Resolution Check (350 DPI)",
          description: "All embedded raster bitmap objects exceed the required 300 DPI press threshold.",
          fixSuggestion: "No action needed. Ready for CTP Plate Expose."
        },
        {
          severity: "pass",
          title: "Color Space Verification (ISO Coated v2 CMYK)",
          description: "Zero RGB elements detected. Rich black recipe conforms to C:40 M:30 Y:30 K:100 standard.",
          fixSuggestion: "Prepress CMYK separation verified."
        },
        {
          severity: "pass",
          title: "Bleed & Safe Zone Geometry",
          description: "3.0mm perimeter bleed extended past trim edge. All text and logos sit >4mm inside trim.",
          fixSuggestion: "Cutting guillotines will execute clean edges without white paper slivers."
        },
        {
          severity: "pass",
          title: "Font Outlines & Vector Curves",
          description: "All typographic glyphs converted to PostScript vector curves (No missing font risk).",
          fixSuggestion: "Rip RIP engine will render exact letterforms."
        }
      ]
    },
    low_res: {
      fileName: "Flyer_Promo_Banner_Web_Export.jpg",
      fileSizeBytes: 890000,
      dimensionsMm: { width: 148, height: 210 },
      dpi: 96,
      colorSpace: "RGB",
      bleedMm: 0,
      safeMarginMm: 1.5,
      fontOutlined: false,
      cutlineLayerPresent: false,
      overallStatus: "rejected",
      issues: [
        {
          severity: "error",
          title: "Severe Low Resolution Warning (96 DPI)",
          description: "Current resolution is 96 DPI. Print standard requires minimum 300 DPI. Output will look pixelated/fuzzy.",
          fixSuggestion: "Re-export artwork from Illustrator/Photoshop with 300 DPI at 100% physical print scale."
        },
        {
          severity: "warning",
          title: "RGB Color Gamut Shift Risk",
          description: "Artwork is in sRGB color mode. Bright neons and vivid blues will dull down during CMYK offset conversion.",
          fixSuggestion: "Convert color profile to CMYK (FOGRA39 or US Web Coated SWOP) and visually re-balance inks."
        },
        {
          severity: "error",
          title: "Zero Bleed Detected (0.0 mm)",
          description: "Background graphics terminate exactly at trim line. Cutter shifting will cause unsightly white borders.",
          fixSuggestion: "Extend background artwork 3mm past the trim line on all 4 borders."
        }
      ]
    },
    bleed_error: {
      fileName: "Standee_Display_RollUp_Draft2.pdf",
      fileSizeBytes: 32000000,
      dimensionsMm: { width: 760, height: 1830 },
      dpi: 200,
      colorSpace: "CMYK",
      bleedMm: 1.2,
      safeMarginMm: 1.8,
      fontOutlined: true,
      cutlineLayerPresent: false,
      overallStatus: "warning",
      issues: [
        {
          severity: "warning",
          title: "Text Elements Inside Danger Zone (< 3mm from Cut Line)",
          description: "Crucial phone number and address text lines sit only 1.8mm from the trim edge.",
          fixSuggestion: "Move all critical text at least 5mm inward towards the center safe zone."
        },
        {
          severity: "pass",
          title: "Resolution Check (200 DPI Large Format)",
          description: "200 DPI satisfies the standard 150 DPI requirement for large format flex and roll-up standees.",
          fixSuggestion: "Sufficient sharpness for 1-meter viewing distance."
        },
        {
          severity: "warning",
          title: "Bleed Under-Extended (1.2mm vs 3mm required)",
          description: "Perimeter bleed is less than the standard 3mm guillotine safety tolerance.",
          fixSuggestion: "Add 1.8mm more bleed or enable automated mirror-wrap edge bleed in preflight."
        }
      ]
    }
  };

  const currentPreflight = preflightReports[preflightSelectedDemo];

  const handleSimulateScan = () => {
    setPreflightIsScanning(true);
    setTimeout(() => {
      setPreflightIsScanning(false);
      confetti({ particleCount: 35, spread: 60 });
    }, 700);
  };

  // -------------------------------------------------------------------------
  // 4. INTERACTIVE VISUAL DESIGN STUDIO & MOCKUP CUSTOMIZER
  // -------------------------------------------------------------------------
  const [studioProduct, setStudioProduct] = useState<"card" | "mug" | "tshirt" | "standee" | "box">("card");
  const [studioViewMode, setStudioViewMode] = useState<"2d_editor" | "3d_mockup">("2d_editor");
  const [studioCardSide, setStudioCardSide] = useState<"front" | "back">("front");
  const [studioCompanyName, setStudioCompanyName] = useState<string>("APEX PRINT TECHNOLOGIES");
  const [studioTagline, setStudioTagline] = useState<string>("Commercial Offset & Digital Solutions");
  const [studioPersonName, setStudioPersonName] = useState<string>("PAWAN KUMAR SHARMA");
  const [studioPersonTitle, setStudioPersonTitle] = useState<string>("Managing Director");
  const [studioPhone, setStudioPhone] = useState<string>("+91 98200 12345");
  const [studioEmail, setStudioEmail] = useState<string>("contact@apextechno.in");
  const [studioAddress, setStudioAddress] = useState<string>("Unit 14, Commercial Industrial Park, Mumbai 400013");
  const [studioBgColor, setStudioBgColor] = useState<string>("#0b1329");
  const [studioTextColor, setStudioTextColor] = useState<string>("#ffffff");
  const [studioAccentColor, setStudioAccentColor] = useState<string>("#38bdf8");
  const [studioFontFamily, setStudioFontFamily] = useState<string>("sans");
  const [studioHasQrCode, setStudioHasQrCode] = useState<boolean>(true);
  const [studioQrData, setStudioQrData] = useState<string>("https://theprintinghub.in/store/apex");
  const [studioQrImage, setStudioQrImage] = useState<string>("");
  const [studioFoilFinish, setStudioFoilFinish] = useState<"none" | "gold" | "silver">("gold");
  const [studioCornerStyle, setStudioCornerStyle] = useState<"square" | "rounded">("rounded");
  const [studioTshirtColor, setStudioTshirtColor] = useState<string>("#1e293b");

  // Re-generate Studio QR Code
  useEffect(() => {
    if (studioHasQrCode) {
      QRCode.toDataURL(studioQrData, { width: 120, margin: 1, color: { dark: "#000000", light: "#ffffff" } })
        .then(url => setStudioQrImage(url))
        .catch(() => {});
    }
  }, [studioQrData, studioHasQrCode]);

  // -------------------------------------------------------------------------
  // 5. PRODUCTION WORKFLOW STATE (100% IN-HOUSE INSTANT PRINTING ON SPOT)
  // -------------------------------------------------------------------------
  const [productionJobsList, setProductionJobsList] = useState<ProductionJob[]>(INITIAL_PRODUCTION_JOBS);
  const [prodFilterStage, setProdFilterStage] = useState<string>("all");
  const [selectedTrackingJob, setSelectedTrackingJob] = useState<ProductionJob | null>(INITIAL_PRODUCTION_JOBS[0]);
  const [activeCallingToken, setActiveCallingToken] = useState<{ token: string; customer: string; bay: string } | null>(null);
  const [jobSlipModalJob, setJobSlipModalJob] = useState<ProductionJob | null>(null);
  const [showAddWalkInModal, setShowAddWalkInModal] = useState<boolean>(false);
  const [newWalkInCustomer, setNewWalkInCustomer] = useState<string>("");
  const [newWalkInProduct, setNewWalkInProduct] = useState<string>("Premium Business Cards (Spot UV)");
  const [newWalkInQty, setNewWalkInQty] = useState<number>(200);
  const [newWalkInChannel, setNewWalkInChannel] = useState<ProductionJob["intakeChannel"]>("Walk-in Counter QR");

  // Play pleasant counter chime and text-to-speech
  const playCounterChime = (token: string, customer: string, bay: string) => {
    setActiveCallingToken({ token, customer, bay });
    confetti({ particleCount: 35, spread: 60 });

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = "sine";
        osc2.type = "sine";
        osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc2.frequency.setValueAtTime(880.00, ctx.currentTime + 0.18); // A5

        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(ctx.currentTime);
        osc1.stop(ctx.currentTime + 0.18);
        osc2.start(ctx.currentTime + 0.18);
        osc2.stop(ctx.currentTime + 0.85);
      }
    } catch {
      // AudioContext fallback
    }

    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(`Token ${token}. Please collect your order at ${bay}.`);
        utterance.rate = 1.0;
        utterance.pitch = 1.05;
        window.speechSynthesis.speak(utterance);
      } catch {
        // Speech fallback
      }
    }

    setTimeout(() => {
      setActiveCallingToken(null);
    }, 6000);
  };

  // Advance Job Stage Action
  const handleAdvanceJobStage = (jobId: string) => {
    const stagesOrder: ProductionJob["stage"][] = ["intake", "preflight", "press", "finishing", "ready_counter", "collected"];
    setProductionJobsList(prev =>
      prev.map(j => {
        if (j.id === jobId) {
          const curIdx = stagesOrder.indexOf(j.stage);
          const nextStage = stagesOrder[Math.min(stagesOrder.length - 1, curIdx + 1)];
          const isNowReady = nextStage === "ready_counter";
          const updatedJob = {
            ...j,
            stage: nextStage,
            slaDeadline: isNowReady ? "READY FOR PICKUP (0 Mins)" : nextStage === "collected" ? "Collected on Spot (Paid)" : j.slaDeadline,
            callAlertStatus: isNowReady ? `Token Called to ${j.counterStation}` : j.callAlertStatus
          };
          if (isNowReady) {
            playCounterChime(j.tokenNumber, j.customerName, j.counterStation);
          }
          if (selectedTrackingJob?.id === jobId) {
            setSelectedTrackingJob(updatedJob);
          }
          return updatedJob;
        }
        return j;
      })
    );
    confetti({ particleCount: 25, spread: 50 });
  };

  // Add Walk-In Order directly to On-Spot Line
  const handleCreateWalkInJob = () => {
    const newId = `JOB-${Math.floor(9200 + Math.random() * 800)}`;
    const token = `SPOT-${Math.floor(100 + Math.random() * 900)}`;
    const newJob: ProductionJob = {
      id: newId,
      orderNumber: `ORD-2026-${Math.floor(9200 + Math.random() * 800)}`,
      tokenNumber: token,
      customerName: newWalkInCustomer.trim() || "Walk-In Express Customer",
      productName: newWalkInProduct,
      qty: newWalkInQty,
      specs: "In-House Stock • Direct Counter RIP • Instant Run",
      stage: "press",
      operator: "Store Counter Operator",
      machine: "Canon imagePRESS C810 Digital Press",
      finishingTool: "Duplo Auto Card Slitter & Creaser",
      slaDeadline: "Ready in 4 Mins",
      intakeChannel: newWalkInChannel,
      counterStation: "Counter Bay #1",
      pickupCode: `PIN-${Math.floor(100 + Math.random() * 900)}`,
      callAlertStatus: "Printing on Press"
    };

    setProductionJobsList(prev => [newJob, ...prev]);
    setSelectedTrackingJob(newJob);
    setShowAddWalkInModal(false);
    setNewWalkInCustomer("");
    confetti({ particleCount: 40, spread: 70 });
  };

  // -------------------------------------------------------------------------
  // 6. B2B EXPRESS JOBBER & CASH-AND-CARRY COUNTER DESK STATE (NO DROPSHIP)
  // -------------------------------------------------------------------------
  const [resellerWalletBalance, setResellerWalletBalance] = useState<number>(45800);
  const [resellerName, setResellerName] = useState<string>("Metro Graphics & DTP Center");
  const [resellerGstin, setResellerGstin] = useState<string>("27AABCM9102K1ZP");
  const [resellerPickupBay, setResellerPickupBay] = useState<string>("Counter Bay #3 (B2B Priority Window)");
  const [resellerPriorityJump, setResellerPriorityJump] = useState<boolean>(true);
  const [resellerInstantGstInvoice, setResellerInstantGstInvoice] = useState<boolean>(true);
  const [resellerTierLevel, setResellerTierLevel] = useState<"Silver" | "Gold" | "Platinum">("Gold");

  // -------------------------------------------------------------------------
  // 7. SAMPLE SWATCH KIT STATE
  // -------------------------------------------------------------------------
  const [swatchCart, setSwatchCart] = useState<string[]>([
    "swatch-art-paper-gloss",
    "swatch-art-board-matte",
    "swatch-sunshine-bond",
    "swatch-metallic-pearl"
  ]);
  const [sampleKitOrdered, setSampleKitOrdered] = useState<boolean>(false);

  // -------------------------------------------------------------------------
  // SPOOL PRINT ACTION (CONNECTS WITH APP.TSX LIVE PRINT SPOOLER & ON-SPOT QUEUE)
  // -------------------------------------------------------------------------
  const handleSpoolOrderToQueue = (title: string, qty: number, specs: string) => {
    const spotToken = `SPOT-${Math.floor(100 + Math.random() * 900)}`;
    const newSpoolJob: ProductionJob = {
      id: `JOB-${Math.floor(9300 + Math.random() * 700)}`,
      orderNumber: `ORD-2026-${Math.floor(9300 + Math.random() * 700)}`,
      tokenNumber: spotToken,
      customerName: "Walk-In Counter Client",
      productName: title,
      qty,
      specs,
      stage: "press",
      operator: "Store Counter Operator",
      machine: "Canon imagePRESS C810 Digital Press",
      finishingTool: "Duplo Auto Card Slitter #1",
      slaDeadline: "Ready on Spot (3 Mins)",
      intakeChannel: "Walk-in Counter QR",
      counterStation: "Counter Bay #1",
      pickupCode: `PIN-${Math.floor(100 + Math.random() * 900)}`,
      callAlertStatus: "Queued for Instant Printing"
    };

    setProductionJobsList(prev => [newSpoolJob, ...prev]);
    setSelectedTrackingJob(newSpoolJob);

    if (onSpoolJob) {
      onSpoolJob({
        id: `HUB-${Math.floor(1000 + Math.random() * 9000)}`,
        source: "ThePrintingHub (On-Spot)",
        file: `${title} (${specs})`,
        pages: Math.ceil(qty / 100),
        copies: qty,
        color: "Color (CMYK 4-Pass)",
        type: calcProduct.name,
        status: "Printing",
        time: "Just now"
      });
      confetti({ particleCount: 50, spread: 70 });
    }
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-gray-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* =====================================================================
          TOP HEADER & BRANDING BAR (The Printing Hub OS)
          ===================================================================== */}
      <header className="border-b border-[#1b2554] bg-[#090f26]/95 backdrop-blur-md sticky top-0 z-30 px-4 lg:px-8 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Logo & Platform Title */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-cyan-500/25 border border-cyan-400/40">
              <Printer className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tight text-white uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-cyan-300">
                  ThePrintingHub
                </span>
                <span className="text-[10px] font-bold tracking-widest px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
                  Production OS v4.2
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ISO 12647-2
                </span>
              </div>
              <p className="text-xs text-gray-400 flex items-center gap-2">
                Commercial Web-to-Print • ePOG MerchPOD DTF &amp; UV • ePOG PrepressPDF Prepress • ePOG AutoKiosk Kiosks • ePOG EduPrint • ePOG Hub 40+ Hubs • 100% On-Spot (No Dropship)
              </p>
            </div>
          </div>

          {/* Quick Stats & Header Actions */}
          <div className="flex items-center flex-wrap gap-2.5">
            {/* DTF Gang Sheet Quick Pill */}
            <button
              onClick={() => setActiveTab("epog_dtf_gang")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-semibold transition"
              title="ePOG MerchPOD 24-inch DTF & UV DTF Gang Sheet Roll Studio"
            >
              <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
              <span>DTF Gang Roll:</span>
              <span className="text-white font-bold">24" × 36"</span>
              <span className="text-[10px] text-amber-400 font-mono font-bold">• 160°C TPU</span>
            </button>

            {/* ePOG PrepressPDF Prepress Pill */}
            <button
              onClick={() => setActiveTab("epog_pdf")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold transition"
              title="ePOG PrepressPDF In-Browser Prepress PDF Swiss Army Knife"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>ePOG PrepressPDF:</span>
              <span className="text-white font-bold">Client CTP</span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">• 100% Private</span>
            </button>

            {/* ePOG AutoKiosk Kiosk Pill */}
            <button
              onClick={() => setActiveTab("epog_autokiosks")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition"
              title="ePOG AutoKiosk 24/7 automated kiosk network"
            >
              <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>ePOG AutoKiosk:</span>
              <span className="text-white font-bold">{selectedEpogKiosk.id}</span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">&lt;60s Free</span>
            </button>

            {/* ePOG Hub Store Selector Badge */}
            <button
              onClick={() => setActiveTab("store_locator")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition"
              title="Click to change ePOG Hub store pickup location"
            >
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>ePOG Hub:</span>
              <span className="text-white font-bold">{selectedEpogHubStore.name.replace("ePOG Hub ", "")}</span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">• 2-Hr</span>
            </button>

            {/* Hire a ePOG Hub Designer Trigger */}
            <button
              onClick={() => setShowDesignAssistModal(true)}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
              title="Hire a ePOG Hub Designer for 30-min express assistance (₹299)"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Hire Designer (₹299)</span>
            </button>

            {/* Live Press Status Badge */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111936] border border-[#233166] text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-gray-300">In-House Line:</span>
              <span className="font-bold text-white">Canon C810 &amp; Duplo Slitter</span>
            </div>

            {/* Quick Walk-In Button */}
            <button
              onClick={() => setShowAddWalkInModal(true)}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 text-slate-950 text-xs font-black transition flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Zap className="w-3.5 h-3.5" />
              + Walk-In
            </button>

            {/* B2B Wallet Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Trade Wallet:</span>
              <span className="text-white font-mono font-bold">₹{resellerWalletBalance.toLocaleString("en-IN")}</span>
            </div>

            {/* Store POS shortcut */}
            {onOpenStorePos && (
              <button
                onClick={onOpenStorePos}
                className="px-3 py-1.5 rounded-lg bg-[#1b2554] hover:bg-[#253575] text-cyan-300 border border-cyan-500/30 text-xs font-bold transition flex items-center gap-1.5"
              >
                <Package className="w-3.5 h-3.5" />
                Store POS Desk
              </button>
            )}

            {/* Close button if modal */}
            {onClose && (
              <button
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-xs font-bold transition"
              >
                Close Hub
              </button>
            )}
          </div>
        </div>

        {/* Real-Time Token Call Announcement Banner (When token called) */}
        {activeCallingToken && (
          <div className="mt-3 p-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-slate-950 flex items-center justify-between font-black text-xs shadow-xl animate-bounce">
            <div className="flex items-center gap-2">
              <Volume2 className="w-5 h-5 animate-pulse" />
              <span>TOKEN #{activeCallingToken.token}: {activeCallingToken.customer} — YOUR PRINTS ARE READY AT {activeCallingToken.bay.toUpperCase()}!</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-black text-amber-300 font-mono text-[10px]">
              CALLED TO COUNTER
            </span>
          </div>
        )}

        {/* Navigation Bar (Full Print Technology Spectrum) */}
        <div className="mt-3.5 pt-2.5 border-t border-[#18224d] flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
          {[
            { id: "catalog", label: "Product Catalog (50+)", icon: Package, badge: "Full Spectrum" },
            { id: "calculator", label: "Instant Price Calculator", icon: Sliders, badge: "On-Spot Slabs" },
            { id: "epog_dtf_gang", label: "ePOG MerchPOD DTF & UV", icon: Flame, badge: "24\" Gang Roll" },
            { id: "epog_pdf", label: "ePOG PrepressPDF Prepress Swiss Army", icon: FileText, badge: "Client-Side CTP" },
            { id: "epog_autokiosks", label: "ePOG AutoKiosk Kiosk Network", icon: Cpu, badge: "24/7 IoT Map" },
            { id: "epog_cloud_station", label: "ePOG AutoKiosk Cloud Print", icon: Zap, badge: "<60s Dispenser" },
            { id: "epog_slot_simulator", label: "ePOG AutoKiosk Smart-Slot Kiosk", icon: Smartphone, badge: "Servo Bay" },
            { id: "epog_edu_worksheets", label: "ePOG EduPrint Printables", icon: BookOpen, badge: "Screen-Free" },
            { id: "epog_edu_player", label: "ePOG EduPrint Phonics Player", icon: Volume2, badge: "Pronounce" },
            { id: "store_locator", label: "ePOG Hub Store Locator", icon: MapPin, badge: "40+ Hubs" },
            { id: "document_printing", label: "Document & Thesis Binding", icon: BookOpen, badge: "Gold Foil" },
            { id: "corporate_gifts", label: "Corporate Gifting & Kits", icon: Gift, badge: "ePOG Hub Business" },
            { id: "photo_keepsakes", label: "Photo Keepsakes & Acrylic", icon: Camera, badge: "Fine Art" },
            { id: "preflight", label: "Preflight Artwork Inspector", icon: FileCheck, badge: "DPI & Bleed" },
            { id: "mockup_studio", label: "Visual Customizer & 3D Mockup", icon: Palette, badge: "2D/3D Live" },
            { id: "production", label: "On-Spot Production Line", icon: Zap, badge: `${productionJobsList.length} Active` },
            { id: "corporate_procurement", label: "Enterprise Brand Vault & PO", icon: Building2, badge: "GST ITC" },
            { id: "b2b_reseller", label: "B2B Express Jobber & Counter", icon: Building2, badge: "Trade Express" },
            { id: "swatches", label: "Paper Swatches & Sample Kit", icon: Layers, badge: "12 Substrates" },
            { id: "templates", label: "Print Specs & Templates", icon: Ruler, badge: "CDR/AI/PSD" },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as HubTab)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/30 text-cyan-300 border border-cyan-400/50 shadow-md shadow-cyan-500/10"
                    : "text-gray-400 hover:text-gray-200 hover:bg-[#141d40] border border-transparent"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-gray-400"}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[9.5px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-cyan-500/30 text-cyan-200"
                        : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* =====================================================================
          MAIN BODY CONTAINER
          ===================================================================== */}
      <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
        {/* ===================================================================
            TAB 1: PRODUCT CATALOG MATRIX (7 CATEGORIES, 35+ ITEMS)
            =================================================================== */}
        {activeTab === "catalog" && (
          <div className="space-y-6">
            {/* Hero / Filter Bar */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0e1638] via-[#0c1433] to-[#070b1a] border border-[#202d63] shadow-xl relative overflow-hidden">
              <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Commercial Web-to-Print Full Range</span>
                  </div>
                  <h2 className="text-2xl font-black text-white tracking-tight">
                    All Standard Print Products & Custom Merchandise
                  </h2>
                  <p className="text-sm text-gray-400 mt-1 max-w-2xl">
                    High-volume offset press runs, precision digital short-runs, wide-format outdoor banners, rigid POS sunboards, and branded corporate merchandise.
                  </p>
                </div>

                {/* Search Bar */}
                <div className="relative min-w-[280px]">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search cards, banners, boxes, mugs..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#080d22] border border-[#233166] text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
                  />
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar border-t border-[#18234d]">
                {[
                  { id: "all", label: "All Products" },
                  { id: "stationery", label: "Business Stationery" },
                  { id: "marketing", label: "Marketing & Collaterals" },
                  { id: "signage", label: "Signage & Standees" },
                  { id: "packaging", label: "Packaging & Boxes" },
                  { id: "stickers", label: "Stickers & Labels" },
                  { id: "apparel_gifts", label: "Apparel & Merchandise" }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? "bg-cyan-500 text-black shadow-md shadow-cyan-500/30"
                        : "bg-[#111936] text-gray-300 hover:bg-[#18224a] border border-[#233166]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PRINT_PRODUCTS.filter(p => {
                const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
                const matchesSearch =
                  p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  p.code.toLowerCase().includes(searchQuery.toLowerCase());
                return matchesCat && matchesSearch;
              }).map(product => (
                <div
                  key={product.id}
                  className="rounded-2xl bg-[#0c132f] border border-[#1e2a5c] hover:border-cyan-500/50 p-5 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-cyan-500/5 group"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#18224d] text-cyan-300 border border-[#24356e]">
                        {product.code}
                      </span>
                      {product.badge && (
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                      {product.name}
                    </h3>
                    <p className="text-xs font-semibold text-cyan-400/90 mt-0.5">
                      {product.tagline}
                    </p>
                    <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Features List */}
                    <div className="mt-4 pt-3 border-t border-[#192452] space-y-1.5 text-[11px] text-gray-300">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Default Spec:</span>
                        <span className="font-semibold text-gray-200">{product.defaultSize}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Min Order Qty:</span>
                        <span className="font-semibold text-gray-200">{product.minQty} units</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Turnaround SLA:</span>
                        <span className="font-semibold text-emerald-400">{product.turnaroundDays}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">GST Rate & HSN:</span>
                        <span className="font-semibold text-gray-200">{product.gstRate}% (HSN {product.hsnCode})</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing & Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-[#192452]">
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <span className="text-[11px] text-gray-400">Starting from</span>
                        <div className="text-xl font-black text-white font-mono">
                          ₹{product.basePricePerUnit}
                          <span className="text-xs text-gray-400 font-normal"> /unit</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                        Up to {product.quantityTiers[product.quantityTiers.length - 1]?.discountPercent || 50}% Off in Bulk
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setCalcProduct(product);
                          setActiveTab("calculator");
                        }}
                        className="w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-md shadow-cyan-500/20"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        Price Calculator
                      </button>
                      <button
                        onClick={() => {
                          if (product.id.includes("card")) setStudioProduct("card");
                          else if (product.id.includes("mug")) setStudioProduct("mug");
                          else if (product.id.includes("tshirt")) setStudioProduct("tshirt");
                          else if (product.id.includes("standee")) setStudioProduct("standee");
                          else setStudioProduct("box");
                          setActiveTab("mockup_studio");
                        }}
                        className="w-full py-2 rounded-xl bg-[#141e44] hover:bg-[#1d2b63] text-gray-200 hover:text-white font-semibold text-xs border border-[#253670] flex items-center justify-center gap-1.5 transition"
                      >
                        <Palette className="w-3.5 h-3.5 text-cyan-400" />
                        Visual Studio
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 2: DYNAMIC INSTANT PRICE CALCULATOR & SLAB ESTIMATOR
            =================================================================== */}
        {activeTab === "calculator" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 7 Columns: Calculator Configuration Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl">
                <div className="flex items-center justify-between pb-4 border-b border-[#1b2652]">
                  <div>
                    <h3 className="text-lg font-black text-white flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-cyan-400" />
                      Dynamic Instant Price Calculator
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Live volume curve, substrate GSM multipliers, finish costs & turnaround SLA
                    </p>
                  </div>

                  {/* Switch Product Dropdown */}
                  <select
                    value={calcProduct.id}
                    onChange={e => {
                      const found = PRINT_PRODUCTS.find(p => p.id === e.target.value);
                      if (found) setCalcProduct(found);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#070b1a] border border-[#26356c] text-xs font-bold text-cyan-300 focus:outline-none focus:border-cyan-400"
                  >
                    {PRINT_PRODUCTS.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 space-y-5">
                  {/* Quantity Slab Selector */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-gray-300 mb-2">
                      <span>Quantity Slab Selection:</span>
                      <span className="text-cyan-400 font-mono text-sm">{calcQty.toLocaleString()} Units</span>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                      {calcProduct.quantityTiers.map(tier => (
                        <button
                          key={tier.qty}
                          onClick={() => setCalcQty(tier.qty)}
                          className={`p-2 rounded-xl text-center border transition ${
                            calcQty === tier.qty
                              ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-sm shadow-cyan-500/20"
                              : "bg-[#080d22] text-gray-300 border-[#1f2b5a] hover:bg-[#121c42]"
                          }`}
                        >
                          <div className="text-xs font-mono font-bold">{tier.qty}</div>
                          <div className="text-[10px] text-emerald-400 font-semibold">
                            {tier.discountPercent > 0 ? `-${tier.discountPercent}%` : "Standard"}
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Custom Quantity Input */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">Custom Quantity:</span>
                      <input
                        type="number"
                        min={calcProduct.minQty}
                        step={50}
                        value={calcQty}
                        onChange={e => setCalcQty(Math.max(calcProduct.minQty, parseInt(e.target.value) || calcProduct.minQty))}
                        className="w-32 px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#26356c] text-xs font-mono font-bold text-white focus:outline-none focus:border-cyan-400"
                      />
                      <span className="text-[11px] text-gray-400">
                        (Minimum order quantity: {calcProduct.minQty})
                      </span>
                    </div>
                  </div>

                  {/* Size & Dimensions */}
                  <div className="pt-4 border-t border-[#18234e]">
                    <label className="block text-xs font-bold text-gray-300 mb-2">
                      Dimensions / Size Standard:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {calcProduct.availableSizes.map(sz => (
                        <button
                          key={sz}
                          onClick={() => setCalcSize(sz)}
                          className={`p-2.5 rounded-xl text-left border text-xs font-medium transition ${
                            calcSize === sz
                              ? "bg-cyan-500/20 text-cyan-300 border-cyan-400"
                              : "bg-[#080d22] text-gray-300 border-[#1f2b5a] hover:bg-[#121c42]"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Paper Stock & GSM */}
                  <div className="pt-4 border-t border-[#18234e]">
                    <label className="block text-xs font-bold text-gray-300 mb-2">
                      Paper Stock / Substrate Weight:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {calcProduct.paperGsmOptions.map(gsm => (
                        <button
                          key={gsm.gsm}
                          onClick={() => setCalcPaperGsm(gsm.gsm)}
                          className={`p-2.5 rounded-xl text-left border text-xs transition ${
                            calcPaperGsm === gsm.gsm
                              ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold"
                              : "bg-[#080d22] text-gray-300 border-[#1f2b5a] hover:bg-[#121c42]"
                          }`}
                        >
                          <div>{gsm.label}</div>
                          <div className="text-[10px] text-gray-400 mt-0.5">
                            Multiplier: {gsm.priceMultiplier}x base
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Print Sides */}
                  <div className="pt-4 border-t border-[#18234e]">
                    <label className="block text-xs font-bold text-gray-300 mb-2">
                      Print Color Sides:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setCalcPrintSide("single")}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition ${
                          calcPrintSide === "single"
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-400"
                            : "bg-[#080d22] text-gray-300 border-[#1f2b5a] hover:bg-[#121c42]"
                        }`}
                      >
                        Single Side Full Color (4/0)
                      </button>
                      <button
                        onClick={() => setCalcPrintSide("both")}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition ${
                          calcPrintSide === "both"
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-400"
                            : "bg-[#080d22] text-gray-300 border-[#1f2b5a] hover:bg-[#121c42]"
                        }`}
                      >
                        Both Sides Full Color (4/4) [+45%]
                      </button>
                    </div>
                  </div>

                  {/* Premium Coatings & Finishes */}
                  <div className="pt-4 border-t border-[#18234e]">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-gray-300">
                        Post-Press Premium Finishes & Coatings:
                      </label>
                      <span className="text-[10px] text-gray-400">Multi-select enabled</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {calcProduct.finishOptions.map(f => {
                        const isSelected = calcSelectedFinishes.includes(f.id);
                        return (
                          <button
                            key={f.id}
                            onClick={() => {
                              if (isSelected) {
                                setCalcSelectedFinishes(calcSelectedFinishes.filter(id => id !== f.id));
                              } else {
                                setCalcSelectedFinishes([...calcSelectedFinishes, f.id]);
                              }
                            }}
                            className={`p-2.5 rounded-xl border text-left text-xs transition flex items-center justify-between ${
                              isSelected
                                ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold"
                                : "bg-[#080d22] text-gray-300 border-[#1f2b5a] hover:bg-[#121c42]"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                                  isSelected ? "bg-cyan-400 border-cyan-400 text-black" : "border-gray-500"
                                }`}
                              >
                                {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                              </span>
                              <span>{f.name}</span>
                            </span>
                            <span className="font-mono text-cyan-400 text-[11px]">
                              +₹{f.addOnCost}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Turnaround Time SLA */}
                  <div className="pt-4 border-t border-[#18234e]">
                    <label className="block text-xs font-bold text-gray-300 mb-2">
                      Instant In-House Production SLA (No Shipping • On-Spot Pickup):
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "standard", label: "Instant On-Spot", time: "5-15 Mins Queue", mult: "Standard In-House" },
                        { id: "express", label: "Express Priority", time: "20-30 Mins Slot", mult: "+15% Express" },
                        { id: "rush", label: "Lightning Flash", time: "2-5 Mins Slit & Pack", mult: "+30% Flash" },
                      ].map(t => (
                        <button
                          key={t.id}
                          onClick={() => setCalcTurnaround(t.id as any)}
                          className={`p-2.5 rounded-xl border text-left text-xs transition ${
                            calcTurnaround === t.id
                              ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold"
                              : "bg-[#080d22] text-gray-300 border-[#1f2b5a] hover:bg-[#121c42]"
                          }`}
                        >
                          <div className="font-bold">{t.label}</div>
                          <div className="text-[10px] text-gray-400 mt-0.5">{t.time}</div>
                          <div className="text-[10px] text-emerald-400 mt-1">{t.mult}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* B2B Reseller Wholesale Toggle */}
                  <div className="p-3.5 rounded-xl bg-[#091026] border border-[#233166] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Building2 className="w-5 h-5 text-amber-400" />
                      <div>
                        <div className="text-xs font-bold text-white">Apply B2B Reseller Wholesale Discount</div>
                        <div className="text-[11px] text-gray-400">For DTP Centers, Printers & Agencies</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {calcIsB2BReseller && (
                        <select
                          value={calcResellerTier}
                          onChange={e => setCalcResellerTier(e.target.value as any)}
                          className="px-2 py-1 rounded bg-[#070b1a] border border-[#26356c] text-[11px] font-bold text-amber-300"
                        >
                          <option value="silver">Silver (-10%)</option>
                          <option value="gold">Gold (-20%)</option>
                          <option value="platinum">Platinum (-30%)</option>
                        </select>
                      )}
                      <input
                        type="checkbox"
                        checked={calcIsB2BReseller}
                        onChange={e => setCalcIsB2BReseller(e.target.checked)}
                        className="w-4 h-4 accent-cyan-500 rounded"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Real-Time Commercial Quotation Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c1433] via-[#091029] to-[#060a1c] border-2 border-cyan-500/40 shadow-2xl relative">
                {/* Header with Gold Stamp */}
                <div className="flex items-center justify-between pb-4 border-b border-[#1b2652]">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-black">
                      COMMERCIAL PROFORMA ESTIMATE
                    </span>
                    <h3 className="text-xl font-black text-white mt-0.5">
                      {calcProduct.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400">HSN Code</span>
                    <div className="font-mono text-xs font-bold text-gray-300">{calcProduct.hsnCode}</div>
                  </div>
                </div>

                {/* Specs Summary Pill Grid */}
                <div className="mt-4 p-3.5 rounded-xl bg-[#070c20] border border-[#1b2756] text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Order Quantity:</span>
                    <span className="font-bold text-white font-mono">{calcQty.toLocaleString()} Units</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Size Spec:</span>
                    <span className="font-bold text-gray-200">{calcSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Substrate Weight:</span>
                    <span className="font-bold text-cyan-300">{calcPaperGsm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Print Sides:</span>
                    <span className="font-bold text-gray-200">
                      {calcPrintSide === "both" ? "4/4 Full Color Double Side" : "4/0 Single Side"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Finishes:</span>
                    <span className="font-bold text-amber-300">
                      {calcSelectedFinishes.length > 0 ? calcSelectedFinishes.join(", ") : "Standard Machine Finish"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">On-Spot SLA:</span>
                    <span className="font-bold text-emerald-400">
                      {calcTurnaround === "standard" ? "Instant (5-15 Mins)" : calcTurnaround === "express" ? "Express (20-30 Mins)" : "Lightning Flash (2-5 Mins)"} • Counter Bay #1
                    </span>
                  </div>
                </div>

                {/* Financial Ledger Breakdown */}
                <div className="mt-5 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-gray-400">
                    <span>Base Unit Rate:</span>
                    <span className="font-mono line-through text-gray-500">
                      ₹{calculatedPricing.rawUnitCost.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-400 font-semibold">
                    <span>Volume & Tier Discount ({calculatedPricing.discountPercent}%):</span>
                    <span className="font-mono">-₹{calculatedPricing.savingsAmount.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-300">
                    <span>Discounted Net Unit Price:</span>
                    <span className="font-mono font-bold text-cyan-300">
                      ₹{calculatedPricing.finalUnitCost.toFixed(2)} /unit
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-gray-300 pt-2 border-t border-[#18234e]">
                    <span>Taxable Subtotal:</span>
                    <span className="font-mono font-bold text-white text-sm">
                      ₹{calculatedPricing.subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-gray-400 text-[11px]">
                    <span>CGST ({calculatedPricing.gstRate / 2}%):</span>
                    <span className="font-mono">₹{calculatedPricing.cgst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-400 text-[11px]">
                    <span>SGST ({calculatedPricing.gstRate / 2}%):</span>
                    <span className="font-mono">₹{calculatedPricing.sgst.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* Grand Total Highlight Box */}
                <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-blue-600/10 to-indigo-600/10 border border-cyan-400/50 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-cyan-300 uppercase font-black tracking-wider block">
                      TOTAL ESTIMATE (INCL. GST)
                    </span>
                    <span className="text-2xl font-black text-white font-mono tracking-tight">
                      ₹{calculatedPricing.grandTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                    Save ₹{calculatedPricing.savingsAmount.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 space-y-2.5">
                  <button
                    onClick={() => {
                      handleSpoolOrderToQueue(
                        calcProduct.name,
                        calcQty,
                        `${calcPaperGsm} • ${calcSize} • ₹${calculatedPricing.grandTotal}`
                      );
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition"
                  >
                    <Zap className="w-4 h-4" />
                    Spool Direct to In-House Press (Instant Run)
                  </button>

                  <button
                    onClick={() => setCalcQuotationModal(true)}
                    className="w-full py-2.5 rounded-xl bg-[#141e44] hover:bg-[#1d2b63] text-gray-200 hover:text-white font-bold text-xs border border-[#253670] flex items-center justify-center gap-2 transition"
                  >
                    <Download className="w-4 h-4 text-cyan-400" />
                    View & Print Proforma Quotation Slip
                  </button>
                </div>
              </div>

              {/* Instant On-Spot Counter Pickup Station Box */}
              <div className="p-4 rounded-xl bg-[#0c132f] border border-cyan-500/30 text-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-white font-bold flex items-center gap-2">
                      <span>Instant On-Spot Production Line</span>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">0s SHIP DELAY</span>
                    </div>
                    <div className="text-[11px] text-gray-400">Canon C810 Digital Press • Duplo DC-616 Auto Slitter Ready at Counter Bay #1</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-bold text-[11px] flex items-center gap-1 justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    In-Stock Sheets
                  </span>
                  <div className="text-[10px] text-gray-400 font-mono">Tray 1: 500+ SRA3</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            EPOG HUB TAB: 40+ RETAIL STORE LOCATOR & 2-HOUR PICKUP KIOSK
            =================================================================== */}
        {activeTab === "store_locator" && (
          <EpogHubStoreLocator
            selectedStore={selectedEpogHubStore}
            onSelectStore={store => {
              setSelectedEpogHubStore(store);
            }}
          />
        )}

        {/* ===================================================================
            EPOG HUB TAB: DOCUMENT PRINTING & THESIS / DISSERTATION BINDING
            =================================================================== */}
        {activeTab === "document_printing" && (
          <EpogHubDocumentPrintingSuite
            onSpoolJob={onSpoolJob}
            selectedStoreName={selectedEpogHubStore.name}
          />
        )}

        {/* ===================================================================
            EPOG HUB TAB: CORPORATE GIFTING & EMPLOYEE WELCOME ONBOARDING KITS
            =================================================================== */}
        {activeTab === "corporate_gifts" && (
          <EpogHubCorporateGiftsHub
            onSpoolJob={onSpoolJob}
            selectedStoreName={selectedEpogHubStore.name}
          />
        )}

        {/* ===================================================================
            EPOG HUB TAB: PHOTO KEEPSAKES, FRAMELESS ACRYLIC & CANVAS ART
            =================================================================== */}
        {activeTab === "photo_keepsakes" && (
          <EpogHubPhotoKeepsakesStudio
            onSpoolJob={onSpoolJob}
            selectedStoreName={selectedEpogHubStore.name}
          />
        )}

        {/* ===================================================================
            EPOG MERCHPOD TAB: 24" DIRECT-TO-FILM (DTF) & UV DTF GANG ROLL
            =================================================================== */}
        {activeTab === "epog_dtf_gang" && (
          <EpogDtfGangStudio onSpoolJob={onSpoolJob} />
        )}

        {/* ===================================================================
            EPOG PDF TAB: 100% IN-BROWSER PREPRESS PDF SWISS ARMY KNIFE & CTP
            =================================================================== */}
        {activeTab === "epog_pdf" && (
          <EpogPdfToolbox onSpoolJob={onSpoolJob} />
        )}

        {/* ===================================================================
            EPOG AUTOKIOSK TAB: 24/7 SELF-SERVICE AUTOMATED KIOSK NETWORK & IOT
            =================================================================== */}
        {activeTab === "epog_autokiosks" && (
          <EpogKioskNetwork
            selectedKiosk={selectedEpogKiosk}
            onSelectKiosk={kiosk => setSelectedEpogKiosk(kiosk)}
            onLaunchCloudPrint={() => setActiveTab("epog_cloud_station")}
            onLaunchSimulator={() => setActiveTab("epog_slot_simulator")}
          />
        )}

        {/* ===================================================================
            EPOG AUTOKIOSK TAB: INSTANT CLOUD PRINT STATION & DYNAMIC UPI QR
            =================================================================== */}
        {activeTab === "epog_cloud_station" && (
          <EpogCloudPrintStation
            selectedKiosk={selectedEpogKiosk}
            onSpoolJob={onSpoolJob}
            onLaunchKioskSimulator={(pin, token, details) => {
              setSimulatorPin(pin);
              setSimulatorToken(token);
              setSimulatorJobDetails(details);
              setActiveTab("epog_slot_simulator");
            }}
          />
        )}

        {/* ===================================================================
            EPOG AUTOKIOSK TAB: PHYSICAL TOUCHSCREEN KIOSK & SMART-SLOT SIMULATOR
            =================================================================== */}
        {activeTab === "epog_slot_simulator" && (
          <EpogSmartSlotSimulator
            initialPin={simulatorPin}
            initialToken={simulatorToken}
            jobDetails={simulatorJobDetails}
            onClose={() => setActiveTab("epog_autokiosks")}
          />
        )}

        {/* ===================================================================
            EPOG EDUPRINT TAB: SCREEN-FREE EDUCATIONAL PRINTABLE WORKBOOK STUDIO
            =================================================================== */}
        {activeTab === "epog_edu_worksheets" && (
          <EpogEduWorksheetStudio
            onSpoolJob={onSpoolJob}
            onLaunchCompanionPlayer={ws => {
              setSelectedOlaWorksheet(ws);
              setActiveTab("epog_edu_player");
            }}
          />
        )}

        {/* ===================================================================
            EPOG EDUPRINT TAB: MULTIMODAL COMPANION AUDIO/VIDEO PRONUNCIATION PLAYER
            =================================================================== */}
        {activeTab === "epog_edu_player" && (
          <EpogEduCompanionPlayer
            currentWorksheet={selectedOlaWorksheet}
            onClose={() => setActiveTab("epog_edu_worksheets")}
          />
        )}

        {/* ===================================================================
            TAB 3: PREFLIGHT ARTWORK INSPECTOR & FILE CHECKING ENGINE
            =================================================================== */}
        {activeTab === "preflight" && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#1b2652]">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-1.5">
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>Automated Prepress Quality Assurance</span>
                  </div>
                  <h3 className="text-xl font-black text-white">
                    Preflight Artwork Inspection Engine
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Automated 300 DPI resolution audit, 3mm bleed verification, CMYK gamut shift scan & font curve outline check.
                  </p>
                </div>

                {/* Demo Scenario Toggles */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">Load Test File:</span>
                  {[
                    { id: "pass", label: "Clean 350 DPI (Pass)", color: "border-emerald-500/40 text-emerald-300" },
                    { id: "low_res", label: "96 DPI Web JPG (Error)", color: "border-red-500/40 text-red-300" },
                    { id: "bleed_error", label: "Margin Warning", color: "border-amber-500/40 text-amber-300" },
                  ].map(scenario => (
                    <button
                      key={scenario.id}
                      onClick={() => {
                        setPreflightSelectedDemo(scenario.id as any);
                        handleSimulateScan();
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        preflightSelectedDemo === scenario.id
                          ? `bg-[#18234d] ${scenario.color} shadow-sm`
                          : "bg-[#080d22] border-[#223164] text-gray-400 hover:text-white"
                      }`}
                    >
                      {scenario.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preflight Interactive Canvas & Report Grid */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left 6 Columns: Interactive Visual Canvas with Guide Layers */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="p-4 rounded-xl bg-[#070b1a] border border-[#1d2956]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-300 flex items-center gap-2">
                        <Eye className="w-4 h-4 text-cyan-400" />
                        Interactive Artwork Layer Overlay
                      </span>

                      {/* Guide Toggles */}
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1 text-[11px] text-gray-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preflightShowBleedGuide}
                            onChange={e => setPreflightShowBleedGuide(e.target.checked)}
                            className="accent-red-500 w-3 h-3"
                          />
                          <span className="text-red-400 font-bold">Bleed (3mm)</span>
                        </label>
                        <label className="flex items-center gap-1 text-[11px] text-gray-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preflightShowTrimGuide}
                            onChange={e => setPreflightShowTrimGuide(e.target.checked)}
                            className="accent-cyan-500 w-3 h-3"
                          />
                          <span className="text-cyan-400 font-bold">Trim Cut</span>
                        </label>
                        <label className="flex items-center gap-1 text-[11px] text-gray-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preflightShowSafeGuide}
                            onChange={e => setPreflightShowSafeGuide(e.target.checked)}
                            className="accent-emerald-500 w-3 h-3"
                          />
                          <span className="text-emerald-400 font-bold">Safe Zone (4mm)</span>
                        </label>
                      </div>
                    </div>

                    {/* Canvas Representation */}
                    <div className="relative aspect-[16/10] bg-[#0b122c] rounded-xl border border-[#24336c] overflow-hidden flex items-center justify-center p-6">
                      {/* Bleed Boundary (Outer Red Dashed Line) */}
                      {preflightShowBleedGuide && (
                        <div className="absolute inset-3 border-2 border-dashed border-red-500/70 pointer-events-none z-20">
                          <span className="absolute -top-2.5 left-2 px-1 bg-red-950 text-red-300 text-[9px] font-mono font-bold">
                            BLEED LINE (+3mm)
                          </span>
                        </div>
                      )}

                      {/* Trim Line (Cyan Solid Border) */}
                      {preflightShowTrimGuide && (
                        <div className="absolute inset-6 border-2 border-cyan-400/80 pointer-events-none z-20 shadow-sm">
                          <span className="absolute -top-2.5 right-2 px-1 bg-cyan-950 text-cyan-300 text-[9px] font-mono font-bold">
                            CUT TRIM LINE (Guillotine)
                          </span>
                        </div>
                      )}

                      {/* Safe Margin (Emerald Dotted Border) */}
                      {preflightShowSafeGuide && (
                        <div className="absolute inset-9 border border-dotted border-emerald-400/80 pointer-events-none z-20">
                          <span className="absolute bottom-1 right-2 px-1 bg-emerald-950 text-emerald-300 text-[9px] font-mono font-bold">
                            SAFETY MARGIN (Keep Text Inside)
                          </span>
                        </div>
                      )}

                      {/* Simulated Artwork Graphic Content */}
                      <div
                        className={`w-full h-full rounded flex flex-col justify-between p-6 transition-all ${
                          preflightSelectedDemo === "low_res"
                            ? "bg-gradient-to-br from-purple-900 to-indigo-950 filter blur-[0.5px]"
                            : "bg-gradient-to-br from-[#0e1940] via-[#09112b] to-[#050917]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center">
                              <Sparkles className="w-4 h-4 text-cyan-300" />
                            </div>
                            <div>
                              <div className="text-xs font-black text-white tracking-wide">
                                THE PRINTING HUB
                              </div>
                              <div className="text-[9px] text-cyan-400">
                                Commercial Print Solutions
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-gray-400 bg-black/40 px-2 py-0.5 rounded">
                            {currentPreflight.dpi} DPI
                          </span>
                        </div>

                        <div className="text-center my-auto">
                          <div
                            className={`text-base font-black tracking-tight ${
                              preflightSelectedDemo === "bleed_error"
                                ? "text-amber-300 -translate-x-6"
                                : "text-white"
                            }`}
                          >
                            PAWAN KUMAR SHARMA
                          </div>
                          <div className="text-[10px] text-gray-400 font-medium">
                            Managing Director • Commercial Division
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[9px] text-gray-400 font-mono">
                          <span>+91 98200 12345</span>
                          <span>Mumbai, Maharashtra</span>
                        </div>
                      </div>

                      {/* Scanning Spinner Overlay */}
                      {preflightIsScanning && (
                        <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex flex-col items-center justify-center z-30">
                          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mb-2" />
                          <span className="text-xs font-bold text-white">Auditing Vectors & Pixel Density...</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-gray-400">
                      <span>Dimensions: {currentPreflight.dimensionsMm.width} x {currentPreflight.dimensionsMm.height} mm</span>
                      <span>Color Profile: <strong className="text-white">{currentPreflight.colorSpace}</strong></span>
                      <span>Font Curves: <strong className="text-emerald-400">{currentPreflight.fontOutlined ? "Outlined" : "Text Nodes"}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Right 6 Columns: Preflight Findings & Audit Report */}
                <div className="lg:col-span-6 space-y-4">
                  {/* Status Banner */}
                  <div
                    className={`p-4 rounded-xl border flex items-center justify-between ${
                      currentPreflight.overallStatus === "approved"
                        ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                        : currentPreflight.overallStatus === "warning"
                        ? "bg-amber-500/10 border-amber-500/40 text-amber-300"
                        : "bg-red-500/10 border-red-500/40 text-red-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {currentPreflight.overallStatus === "approved" ? (
                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-6 h-6 shrink-0" />
                      )}
                      <div>
                        <div className="text-sm font-black uppercase tracking-wide">
                          {currentPreflight.overallStatus === "approved"
                            ? "PREFLIGHT PASS: READY FOR PRESS"
                            : currentPreflight.overallStatus === "warning"
                            ? "PREFLIGHT WARNINGS DETECTED"
                            : "PREFLIGHT REJECTED: FIX REQUIRED"}
                        </div>
                        <div className="text-xs opacity-90">
                          {currentPreflight.fileName} ({(currentPreflight.fileSizeBytes / (1024 * 1024)).toFixed(1)} MB)
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleSimulateScan}
                      className="px-3 py-1.5 rounded-lg bg-[#080d22] text-xs font-bold text-white border border-[#253670] hover:bg-[#121c42] flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                      Re-Scan
                    </button>
                  </div>

                  {/* Detailed Issues List */}
                  <div className="space-y-2.5">
                    {currentPreflight.issues.map((issue, idx) => (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-xl border text-xs ${
                          issue.severity === "pass"
                            ? "bg-[#09112a] border-emerald-500/30"
                            : issue.severity === "warning"
                            ? "bg-[#14122b] border-amber-500/30"
                            : "bg-[#180e22] border-red-500/40"
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold mb-1">
                          <span
                            className={
                              issue.severity === "pass"
                                ? "text-emerald-400"
                                : issue.severity === "warning"
                                ? "text-amber-400"
                                : "text-red-400"
                            }
                          >
                            {issue.title}
                          </span>
                          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-black/40">
                            {issue.severity}
                          </span>
                        </div>
                        <p className="text-gray-300 leading-relaxed">{issue.description}</p>
                        <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-2 text-[11px] text-cyan-300">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span><strong>Fix:</strong> {issue.fixSuggestion}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Preflight Approval Action */}
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        handleSpoolOrderToQueue(
                          "Preflight Verified Master",
                          1000,
                          `${currentPreflight.fileName} • ${currentPreflight.dpi} DPI`
                        );
                      }}
                      disabled={currentPreflight.overallStatus === "rejected"}
                      className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition ${
                        currentPreflight.overallStatus === "rejected"
                          ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                          : "bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve Artwork & Forward to CTP Raster RIP
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 4: INTERACTIVE VISUAL DESIGN STUDIO & 2D/3D MOCKUP CUSTOMIZER
            =================================================================== */}
        {activeTab === "mockup_studio" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 5 Columns: Visual Customizer Controls */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#1b2652]">
                  <div>
                    <h3 className="text-base font-black text-white flex items-center gap-2">
                      <Palette className="w-4 h-4 text-cyan-400" />
                      Visual Design Studio
                    </h3>
                    <p className="text-xs text-gray-400">Live customization & 3D real-world mockups</p>
                  </div>

                  {/* Product Type Selector */}
                  <select
                    value={studioProduct}
                    onChange={e => setStudioProduct(e.target.value as any)}
                    className="px-2.5 py-1.5 rounded-lg bg-[#070b1a] border border-[#26356c] text-xs font-bold text-cyan-300"
                  >
                    <option value="card">Visiting Card</option>
                    <option value="mug">Coffee Mug</option>
                    <option value="tshirt">Cotton T-Shirt</option>
                    <option value="standee">Roll-Up Standee</option>
                    <option value="box">Product Box</option>
                  </select>
                </div>

                {/* View Mode Toggle: 2D Editor vs 3D Mockup */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setStudioViewMode("2d_editor")}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      studioViewMode === "2d_editor"
                        ? "bg-cyan-500 text-black shadow-md shadow-cyan-500/20"
                        : "bg-[#080d22] text-gray-300 border border-[#202d60]"
                    }`}
                  >
                    <Type className="w-3.5 h-3.5" />
                    2D Canvas Editor
                  </button>
                  <button
                    onClick={() => setStudioViewMode("3d_mockup")}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      studioViewMode === "3d_mockup"
                        ? "bg-cyan-500 text-black shadow-md shadow-cyan-500/20"
                        : "bg-[#080d22] text-gray-300 border border-[#202d60]"
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    3D Realistic Mockup
                  </button>
                </div>

                {/* Typography & Content Inputs */}
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Company / Brand Name:</label>
                    <input
                      type="text"
                      value={studioCompanyName}
                      onChange={e => setStudioCompanyName(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Tagline / Business Line:</label>
                    <input
                      type="text"
                      value={studioTagline}
                      onChange={e => setStudioTagline(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] text-gray-300"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-gray-400 mb-1 font-semibold">Contact Person:</label>
                      <input
                        type="text"
                        value={studioPersonName}
                        onChange={e => setStudioPersonName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-1 font-semibold">Designation:</label>
                      <input
                        type="text"
                        value={studioPersonTitle}
                        onChange={e => setStudioPersonTitle(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-gray-400 mb-1 font-semibold">Phone / WhatsApp:</label>
                      <input
                        type="text"
                        value={studioPhone}
                        onChange={e => setStudioPhone(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-1 font-semibold">Email / Domain:</label>
                      <input
                        type="text"
                        value={studioEmail}
                        onChange={e => setStudioEmail(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] text-white"
                      />
                    </div>
                  </div>

                  {/* Colors & Palette Picker */}
                  <div className="pt-2 border-t border-[#18234e]">
                    <label className="block text-gray-400 mb-1.5 font-semibold">Color Scheme Selection:</label>
                    <div className="flex items-center gap-3">
                      <div>
                        <span className="text-[10px] text-gray-400 block mb-0.5">Base BG</span>
                        <input
                          type="color"
                          value={studioBgColor}
                          onChange={e => setStudioBgColor(e.target.value)}
                          className="w-8 h-8 rounded border border-gray-600 cursor-pointer bg-transparent"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block mb-0.5">Accent</span>
                        <input
                          type="color"
                          value={studioAccentColor}
                          onChange={e => setStudioAccentColor(e.target.value)}
                          className="w-8 h-8 rounded border border-gray-600 cursor-pointer bg-transparent"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block mb-0.5">Text</span>
                        <input
                          type="color"
                          value={studioTextColor}
                          onChange={e => setStudioTextColor(e.target.value)}
                          className="w-8 h-8 rounded border border-gray-600 cursor-pointer bg-transparent"
                        />
                      </div>

                      {/* Foil Finish Pill */}
                      <div className="ml-auto">
                        <span className="text-[10px] text-gray-400 block mb-0.5">Foil Stamp Effect</span>
                        <select
                          value={studioFoilFinish}
                          onChange={e => setStudioFoilFinish(e.target.value as any)}
                          className="px-2 py-1 rounded bg-[#070b1a] border border-[#26356c] text-[11px] font-bold text-amber-300"
                        >
                          <option value="none">Standard Ink</option>
                          <option value="gold">Gold Foil (Metallic)</option>
                          <option value="silver">Silver Foil (Chrome)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic QR Code Embed */}
                  <div className="p-3 rounded-xl bg-[#080d22] border border-[#1e2a5c] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 font-bold flex items-center gap-1.5">
                        <QrCode className="w-3.5 h-3.5 text-cyan-400" />
                        Dynamic QR Code Embed
                      </span>
                      <input
                        type="checkbox"
                        checked={studioHasQrCode}
                        onChange={e => setStudioHasQrCode(e.target.checked)}
                        className="accent-cyan-500 w-3.5 h-3.5"
                      />
                    </div>
                    {studioHasQrCode && (
                      <input
                        type="text"
                        value={studioQrData}
                        onChange={e => setStudioQrData(e.target.value)}
                        placeholder="URL, vCard or UPI ID"
                        className="w-full px-2.5 py-1 rounded bg-[#050917] border border-[#24336c] text-[11px] text-gray-200"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Live Rendered Canvas & 3D Mockup Visualizer */}
            <div className="lg:col-span-7 space-y-5">
              <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl flex flex-col justify-between min-h-[480px]">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#1b2652]">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-300">
                        {studioViewMode === "2d_editor" ? "2D Print-Ready Layout" : "3D Physical Simulation"}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono">
                        300 DPI High-Res Vector
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {studioProduct === "card" && (
                        <div className="flex rounded-lg overflow-hidden border border-[#233166]">
                          <button
                            onClick={() => setStudioCardSide("front")}
                            className={`px-2.5 py-1 text-[11px] font-bold ${
                              studioCardSide === "front" ? "bg-cyan-500 text-black" : "bg-[#090f26] text-gray-400"
                            }`}
                          >
                            Front
                          </button>
                          <button
                            onClick={() => setStudioCardSide("back")}
                            className={`px-2.5 py-1 text-[11px] font-bold ${
                              studioCardSide === "back" ? "bg-cyan-500 text-black" : "bg-[#090f26] text-gray-400"
                            }`}
                          >
                            Back
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Visual Preview Box */}
                  <div className="mt-6 flex items-center justify-center p-6 bg-[#060a1a] rounded-2xl border border-[#1d2a58] min-h-[340px] relative overflow-hidden">
                    {/* Background Grid Pattern */}
                    <div
                      className="absolute inset-0 opacity-10 pointer-events-none"
                      style={{
                        backgroundImage: "radial-gradient(#38bdf8 1px, transparent 1px)",
                        backgroundSize: "20px 20px"
                      }}
                    />

                    {/* PRODUCT 1: VISITING CARD PREVIEW */}
                    {studioProduct === "card" && (
                      <div
                        className={`w-full max-w-md aspect-[3.5/2] rounded-xl p-6 shadow-2xl relative transition-all duration-300 border ${
                          studioCornerStyle === "rounded" ? "rounded-2xl" : "rounded-sm"
                        } ${
                          studioFoilFinish === "gold"
                            ? "border-amber-400/60 shadow-amber-500/10"
                            : studioFoilFinish === "silver"
                            ? "border-slate-300/60 shadow-slate-300/10"
                            : "border-white/10"
                        }`}
                        style={{
                          backgroundColor: studioBgColor,
                          color: studioTextColor
                        }}
                      >
                        {studioCardSide === "front" ? (
                          <div className="h-full flex flex-col justify-between">
                            {/* Brand Header */}
                            <div className="flex items-start justify-between">
                              <div>
                                <div
                                  className={`text-lg font-black tracking-tight ${
                                    studioFoilFinish === "gold"
                                      ? "text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 drop-shadow"
                                      : studioFoilFinish === "silver"
                                      ? "text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-gray-300 to-slate-400"
                                      : ""
                                  }`}
                                  style={{ color: studioFoilFinish === "none" ? studioAccentColor : undefined }}
                                >
                                  {studioCompanyName}
                                </div>
                                <div className="text-[10px] opacity-75 font-medium mt-0.5">
                                  {studioTagline}
                                </div>
                              </div>

                              {/* Logo Glyph */}
                              <div
                                className="w-9 h-9 rounded-lg flex items-center justify-center border shadow-inner"
                                style={{
                                  borderColor: studioAccentColor,
                                  backgroundColor: `${studioAccentColor}20`
                                }}
                              >
                                <Sparkles className="w-4 h-4" style={{ color: studioAccentColor }} />
                              </div>
                            </div>

                            {/* Center Info */}
                            <div className="my-auto pt-2">
                              <div className="text-base font-bold tracking-tight">
                                {studioPersonName}
                              </div>
                              <div
                                className="text-[11px] font-semibold"
                                style={{ color: studioAccentColor }}
                              >
                                {studioPersonTitle}
                              </div>
                            </div>

                            {/* Footer Contacts & QR */}
                            <div className="flex items-end justify-between pt-2 border-t border-white/10 text-[10px]">
                              <div className="space-y-0.5 opacity-85 font-mono">
                                <div>{studioPhone}</div>
                                <div>{studioEmail}</div>
                                <div className="text-[9px] max-w-[240px] truncate">{studioAddress}</div>
                              </div>

                              {studioHasQrCode && studioQrImage && (
                                <img
                                  src={studioQrImage}
                                  alt="Card QR"
                                  className="w-12 h-12 rounded bg-white p-0.5 border border-white/40 shadow-sm"
                                />
                              )}
                            </div>
                          </div>
                        ) : (
                          /* Back Side */
                          <div className="h-full flex flex-col items-center justify-center text-center p-4">
                            <div
                              className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 mb-3 shadow-lg"
                              style={{
                                borderColor: studioAccentColor,
                                backgroundColor: `${studioAccentColor}15`
                              }}
                            >
                              <Printer className="w-7 h-7" style={{ color: studioAccentColor }} />
                            </div>
                            <div className="text-xl font-black tracking-tight" style={{ color: studioAccentColor }}>
                              {studioCompanyName}
                            </div>
                            <p className="text-xs opacity-70 mt-1 max-w-xs">{studioTagline}</p>
                            <div className="mt-4 text-[10px] font-mono opacity-50 tracking-widest">
                              WWW.THEPRINTINGHUB.IN
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* PRODUCT 2: CERAMIC MUG 3D SIMULATION */}
                    {studioProduct === "mug" && (
                      <div className="flex flex-col items-center">
                        <div className="relative w-56 h-64 bg-gradient-to-r from-gray-100 via-white to-gray-300 rounded-2xl shadow-2xl border-4 border-gray-200 flex items-center justify-center overflow-hidden">
                          {/* Curved highlight gradient */}
                          <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/20 to-transparent" />
                          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/25 to-transparent" />

                          {/* Printed Wrap on Mug */}
                          <div
                            className="w-36 p-4 rounded-xl text-center shadow-inner"
                            style={{ backgroundColor: studioBgColor, color: studioTextColor }}
                          >
                            <div className="text-xs font-black tracking-tight" style={{ color: studioAccentColor }}>
                              {studioCompanyName}
                            </div>
                            <div className="text-[9px] opacity-75 mt-0.5">{studioTagline}</div>
                            {studioHasQrCode && studioQrImage && (
                              <img src={studioQrImage} alt="QR" className="w-10 h-10 mx-auto mt-2 rounded bg-white p-0.5" />
                            )}
                          </div>

                          {/* Ceramic Handle */}
                          <div className="absolute -right-6 top-12 w-10 h-32 rounded-r-full border-8 border-gray-200 bg-transparent shadow-xl pointer-events-none" />
                        </div>
                        <span className="text-xs text-gray-400 mt-4">11 Oz Sublimation Ceramic Mug Cylinder Simulation</span>
                      </div>
                    )}

                    {/* PRODUCT 3: COTTON T-SHIRT PREVIEW */}
                    {studioProduct === "tshirt" && (
                      <div className="flex flex-col items-center">
                        <div className="relative w-64 h-72 rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl flex items-center justify-center p-6 overflow-hidden">
                          {/* Collar arc */}
                          <div className="absolute top-0 w-24 h-8 rounded-b-full bg-[#060a1a] border-b-2 border-slate-700" />
                          {/* Chest Graphic Badge */}
                          <div
                            className="w-40 p-3.5 rounded-xl text-center border shadow-lg mt-4"
                            style={{
                              backgroundColor: studioBgColor,
                              color: studioTextColor,
                              borderColor: studioAccentColor
                            }}
                          >
                            <div className="text-xs font-black" style={{ color: studioAccentColor }}>
                              {studioCompanyName}
                            </div>
                            <div className="text-[9px] opacity-80 mt-0.5">{studioPersonName}</div>
                            <div className="text-[8px] opacity-60 font-mono mt-1">{studioTagline}</div>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400 mt-4">180 GSM Bio-Washed Combed Cotton Tee (DTF Print)</span>
                      </div>
                    )}

                    {/* PRODUCT 4: ROLL-UP STANDEE PREVIEW */}
                    {studioProduct === "standee" && (
                      <div className="flex flex-col items-center">
                        {/* Banner Screen */}
                        <div
                          className="w-40 h-80 rounded-t-lg p-3.5 flex flex-col justify-between shadow-2xl border border-white/20"
                          style={{ backgroundColor: studioBgColor, color: studioTextColor }}
                        >
                          <div>
                            <div className="text-xs font-black" style={{ color: studioAccentColor }}>
                              {studioCompanyName}
                            </div>
                            <div className="text-[9px] opacity-75 mt-0.5">{studioTagline}</div>
                          </div>
                          <div className="text-center my-auto py-2">
                            <div className="text-sm font-black">{studioPersonName}</div>
                            <div className="text-[10px]" style={{ color: studioAccentColor }}>{studioPersonTitle}</div>
                          </div>
                          <div className="text-center border-t border-white/10 pt-2">
                            {studioHasQrCode && studioQrImage && (
                              <img src={studioQrImage} alt="QR" className="w-10 h-10 mx-auto rounded bg-white p-0.5 mb-1" />
                            )}
                            <div className="text-[8px] font-mono">{studioPhone}</div>
                          </div>
                        </div>
                        {/* Standee Aluminium Base */}
                        <div className="w-52 h-4 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-600 rounded shadow-md mt-0.5 flex items-center justify-center">
                          <div className="w-48 h-1 bg-black/40 rounded-full" />
                        </div>
                        <span className="text-xs text-gray-400 mt-3">6x2.5 Ft Roll-Up Standee with Chrome Base</span>
                      </div>
                    )}

                    {/* PRODUCT 5: CORRUGATED PACKAGING BOX */}
                    {studioProduct === "box" && (
                      <div className="flex flex-col items-center">
                        <div className="w-56 h-48 bg-amber-900/60 border-2 border-amber-800/80 rounded-lg p-5 shadow-2xl relative flex flex-col justify-between">
                          <div className="flex items-center justify-between border-b border-amber-700/50 pb-2">
                            <span className="text-[9px] font-mono text-amber-300 font-bold">FRAGILE • 3-PLY KRAFT</span>
                            <Package className="w-4 h-4 text-amber-400" />
                          </div>
                          <div className="text-center my-auto">
                            <div className="text-sm font-black text-white">{studioCompanyName}</div>
                            <div className="text-[9px] text-amber-300">{studioTagline}</div>
                          </div>
                          <div className="text-[9px] font-mono text-amber-400/80 flex justify-between">
                            <span>BARCODE #9812-441</span>
                            <span>MADE IN INDIA</span>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400 mt-4">Custom Corrugated Shipping Box Mailer</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-4 border-t border-[#18234e] flex items-center justify-between gap-3">
                  <div className="text-xs text-gray-400">
                    Resolution: <span className="text-emerald-400 font-bold">300 DPI Export Ready</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        handleSpoolOrderToQueue(
                          `${studioCompanyName} (${studioProduct.toUpperCase()})`,
                          500,
                          `${studioFoilFinish} Foil • Custom Studio Design`
                        );
                      }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Spool Custom Design to Press
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 5: ON-SPOT PRODUCTION LINE & COUNTER FULFILLMENT DESK
            =================================================================== */}
        {activeTab === "production" && (
          <div className="space-y-6">
            {/* Top In-House Production Banner */}
            <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1b2652]">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>100% In-House Production • Zero Courier Delay</span>
                  </div>
                  <h3 className="text-xl font-black text-white">
                    On-Spot Production Line & Counter Fulfillment Desk
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Walk-in order intake, direct hardware RIP, digital press runs, auto business card slitting, contour cutting, and instant counter token pickup in 2 to 15 minutes.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setShowAddWalkInModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition"
                  >
                    <Zap className="w-4 h-4" />
                    + New Walk-In Job
                  </button>

                  {/* Stage Filter */}
                  <select
                    value={prodFilterStage}
                    onChange={e => setProdFilterStage(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#070b1a] border border-[#253670] text-xs font-bold text-cyan-300"
                  >
                    <option value="all">All Production ({productionJobsList.length})</option>
                    <option value="intake">1. Walk-In Intake</option>
                    <option value="preflight">2. Preflight & RIP</option>
                    <option value="press">3. Active Press Run</option>
                    <option value="finishing">4. Counter Finishing</option>
                    <option value="ready_counter">5. Ready at Counter</option>
                    <option value="collected">6. Collected on Spot</option>
                  </select>
                </div>
              </div>

              {/* Hardware Machines Live Matrix Status Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { name: "Canon imagePRESS C810", type: "Digital SRA3 Press", status: "Running (Job #9106)", badge: "94% Toner", color: "text-cyan-300" },
                  { name: "Duplo DC-616 Slitter", type: "Auto Business Card Cutter", status: "Online (120 cards/m)", badge: "Ready", color: "text-emerald-300" },
                  { name: "Graphtec CE7000-60", type: "Optical Contour Plotter", status: "Kiss-Cut Station", badge: "Active", color: "text-blue-300" },
                  { name: "Dual Pneumatic Press", type: "38x38cm + Mug Clamps", status: "Heated (200°C 40s)", badge: "Hot", color: "text-amber-300" },
                ].map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#070b1c] border border-[#1b2756] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-[11px] truncate">{m.name}</span>
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {m.badge}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-400">{m.type}</div>
                    <div className={`text-[10.5px] font-mono font-semibold ${m.color}`}>{m.status}</div>
                  </div>
                ))}
              </div>

              {/* Active Jobs Queue Table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#1b2756] text-gray-400 text-[11px] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Token & Job ID</th>
                      <th className="pb-3 font-semibold">Client & Channel</th>
                      <th className="pb-3 font-semibold">Product & Specs</th>
                      <th className="pb-3 font-semibold">Production Stage</th>
                      <th className="pb-3 font-semibold">Machine & Finishing</th>
                      <th className="pb-3 font-semibold">Counter Station & ETA</th>
                      <th className="pb-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#151f46]">
                    {productionJobsList
                      .filter(j => prodFilterStage === "all" || j.stage === prodFilterStage)
                      .map(job => {
                        const stageBadges: Record<ProductionJob["stage"], { label: string; color: string }> = {
                          intake: { label: "1. Walk-In Intake", color: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
                          preflight: { label: "2. Preflight & RIP", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
                          press: { label: "3. Printing on Press", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30 animate-pulse" },
                          finishing: { label: "4. Auto Slitter & Crease", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
                          ready_counter: { label: "5. READY AT COUNTER", color: "bg-emerald-500 text-slate-950 font-black border-emerald-400 animate-pulse" },
                          collected: { label: "6. Collected on Spot", color: "bg-gray-700 text-gray-300 border-gray-600" }
                        };
                        const badge = stageBadges[job.stage];

                        return (
                          <tr
                            key={job.id}
                            className={`transition cursor-pointer ${selectedTrackingJob?.id === job.id ? "bg-[#101b44] border-l-2 border-cyan-400" : "hover:bg-[#0e1638]"}`}
                            onClick={() => setSelectedTrackingJob(job)}
                          >
                            <td className="py-3.5 pr-3">
                              <span className="font-mono font-black text-amber-300 text-xs px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                                {job.tokenNumber}
                              </span>
                              <div className="text-[10px] text-gray-400 font-mono mt-1">{job.id}</div>
                            </td>
                            <td className="py-3.5 pr-3">
                              <div className="font-bold text-white">{job.customerName}</div>
                              <div className="text-[10px] text-cyan-300 font-mono mt-0.5 flex items-center gap-1">
                                <Smartphone className="w-3 h-3 text-cyan-400" />
                                {job.intakeChannel}
                              </div>
                            </td>
                            <td className="py-3.5 pr-3">
                              <div className="font-bold text-gray-200">{job.productName}</div>
                              <div className="text-[11px] text-gray-400">{job.qty.toLocaleString()} units • {job.specs}</div>
                            </td>
                            <td className="py-3.5 pr-3">
                              <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border ${badge.color}`}>
                                {badge.label}
                              </span>
                            </td>
                            <td className="py-3.5 pr-3">
                              <div className="text-gray-300 font-medium">{job.machine}</div>
                              <div className="text-[10px] text-gray-500">{job.finishingTool || job.operator}</div>
                            </td>
                            <td className="py-3.5 pr-3">
                              <div className="font-bold text-white flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                                {job.counterStation}
                              </div>
                              <div className="text-[10.5px] font-mono text-emerald-400 font-semibold mt-0.5">
                                {job.slaDeadline}
                              </div>
                            </td>
                            <td className="py-3.5 text-right space-x-1.5 whitespace-nowrap">
                              {/* Call Token to Counter Button with Audio Chime */}
                              <button
                                onClick={e => {
                                  e.stopPropagation();
                                  playCounterChime(job.tokenNumber, job.customerName, job.counterStation);
                                }}
                                title="Call Token to Counter with Audio Chime & Display Announcement"
                                className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition inline-flex items-center gap-1"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                Call
                              </button>

                              {/* Print Job Receipt Token */}
                              <button
                                onClick={e => {
                                  e.stopPropagation();
                                  setJobSlipModalJob(job);
                                }}
                                title="Print On-Spot Counter Job Slip"
                                className="px-2.5 py-1 rounded-lg bg-[#141e44] hover:bg-[#1d2b63] text-gray-200 border border-[#253670] text-xs font-bold transition inline-flex items-center gap-1"
                              >
                                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                                Slip
                              </button>

                              {/* Advance Stage */}
                              <button
                                onClick={e => {
                                  e.stopPropagation();
                                  handleAdvanceJobStage(job.id);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#192452] hover:bg-[#25377a] text-cyan-300 border border-cyan-500/30 text-xs font-bold transition inline-flex items-center gap-1"
                              >
                                Next <ArrowRight className="w-3 h-3" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {/* Selected Job Tracking Card Drawer */}
              {selectedTrackingJob && (
                <div className="mt-6 p-5 rounded-2xl bg-[#080d22] border-2 border-cyan-500/40 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#18234e]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-amber-300 text-sm px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">
                          {selectedTrackingJob.tokenNumber}
                        </span>
                        <h4 className="text-base font-black text-white">
                          {selectedTrackingJob.productName} — {selectedTrackingJob.customerName}
                        </h4>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        Channel: <strong>{selectedTrackingJob.intakeChannel}</strong> • Counter Bay: <strong className="text-cyan-300">{selectedTrackingJob.counterStation}</strong> • Pickup PIN: <strong className="text-amber-300 font-mono">{selectedTrackingJob.pickupCode}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => playCounterChime(selectedTrackingJob.tokenNumber, selectedTrackingJob.customerName, selectedTrackingJob.counterStation)}
                        className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/30 hover:bg-amber-400 transition"
                      >
                        <Volume2 className="w-4 h-4" />
                        Call Token to Counter
                      </button>
                      <button
                        onClick={() => setJobSlipModalJob(selectedTrackingJob)}
                        className="px-3 py-1.5 rounded-xl bg-[#141f48] hover:bg-[#1d2d68] text-white font-bold text-xs border border-[#263775] flex items-center gap-1.5 transition"
                      >
                        <Printer className="w-4 h-4 text-cyan-400" />
                        Print Job Slip
                      </button>
                    </div>
                  </div>

                  {/* 6-Step Visual On-Spot Pipeline Milestones */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                    {[
                      { step: 1, title: "Walk-In Intake", desc: "QR/Media Import", active: true },
                      { step: 2, title: "Preflight & RIP", desc: "ICC Calibration", active: ["preflight", "press", "finishing", "ready_counter", "collected"].includes(selectedTrackingJob.stage) },
                      { step: 3, title: "Digital Press", desc: "Canon C810 Run", active: ["press", "finishing", "ready_counter", "collected"].includes(selectedTrackingJob.stage) },
                      { step: 4, title: "Auto Slitter", desc: "Cut & Crease", active: ["finishing", "ready_counter", "collected"].includes(selectedTrackingJob.stage) },
                      { step: 5, title: "Ready Counter", desc: "Token Dispensed", active: ["ready_counter", "collected"].includes(selectedTrackingJob.stage) },
                      { step: 6, title: "Collected", desc: "Paid on Spot", active: selectedTrackingJob.stage === "collected" }
                    ].map(step => (
                      <div
                        key={step.step}
                        className={`p-3 rounded-xl border text-center transition ${
                          step.active
                            ? "bg-cyan-500/15 border-cyan-400/60 text-cyan-300"
                            : "bg-[#0b1029] border-[#1d2752] text-gray-500 opacity-60"
                        }`}
                      >
                        <div className="w-5 h-5 rounded-full bg-cyan-400 text-black font-black text-[10px] mx-auto mb-1 flex items-center justify-center">
                          {step.step}
                        </div>
                        <div className="text-xs font-bold text-white">{step.title}</div>
                        <div className="text-[10px] opacity-80 mt-0.5">{step.desc}</div>
                      </div>
                    ))}
                  </div>

                  {/* Immediate Fulfillment Verification Card */}
                  <div className="p-3.5 rounded-xl bg-[#0d1538] border border-[#23336d] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-bold">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-white font-bold">100% In-House Hardware Handoff (Zero Drop Shipping)</div>
                        <div className="text-gray-400 text-[11px]">Machine: <strong>{selectedTrackingJob.machine}</strong> • Station: <strong>{selectedTrackingJob.finishingTool || "Guillotine Station"}</strong></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-emerald-400 font-bold text-sm">
                        {selectedTrackingJob.slaDeadline}
                      </span>
                      <div className="text-[10px] text-gray-400">Target SLA at {selectedTrackingJob.counterStation}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 6: B2B EXPRESS JOBBER & INSTANT CASH-AND-CARRY COUNTER DESK
            =================================================================== */}
        {activeTab === "b2b_reseller" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 6 Columns: B2B Express Jobber Configuration & On-Spot Trade Terms */}
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl space-y-5">
                <div className="pb-4 border-b border-[#1b2652]">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold mb-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Local Trade Partner & Agency Express Desk</span>
                  </div>
                  <h3 className="text-xl font-black text-white">
                    B2B Express Jobber & Cash-and-Carry Counter Desk
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Wholesale trade margins, zero shipping delays, priority queue jump, and instant counter pickup in 10 to 15 minutes.
                  </p>
                </div>

                {/* Reseller Info Form */}
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Registered DTP / Agency Trade Name:</label>
                    <input
                      type="text"
                      value={resellerName}
                      onChange={e => setResellerName(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">B2B GSTIN Tax Identification:</label>
                    <input
                      type="text"
                      value={resellerGstin}
                      onChange={e => setResellerGstin(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#070b1a] border border-[#24336c] font-mono text-cyan-300 uppercase"
                    />
                  </div>

                  {/* Tier Level */}
                  <div className="p-3.5 rounded-xl bg-[#080d22] border border-[#1e2a5c]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-gray-300">Your Trade Partner Slab:</span>
                      <span className="font-bold text-amber-400 font-mono">{resellerTierLevel} Tier</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { tier: "Silver", discount: "10% Margin", spend: "₹10k/mo" },
                        { tier: "Gold", discount: "20% Margin", spend: "₹50k/mo" },
                        { tier: "Platinum", discount: "30% Margin", spend: "₹1.5L/mo" },
                      ].map(t => (
                        <button
                          key={t.tier}
                          onClick={() => setResellerTierLevel(t.tier as any)}
                          className={`p-2 rounded-xl border text-center transition ${
                            resellerTierLevel === t.tier
                              ? "bg-amber-500/20 border-amber-400 text-amber-300 font-bold"
                              : "bg-[#0b122c] border-[#223164] text-gray-400"
                          }`}
                        >
                          <div className="text-xs font-bold">{t.tier}</div>
                          <div className="text-[10px] text-emerald-400">{t.discount}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Instant On-Spot Pickup Guarantee Toggles */}
                  <div className="pt-2 space-y-3">
                    <div className="p-3.5 rounded-xl bg-[#09112b] border border-[#22336e] space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <Zap className="w-4 h-4 text-amber-400" />
                            100% In-House On-Spot Counter Pickup (No Dropship)
                          </div>
                          <div className="text-[11px] text-gray-400">Zero courier waiting. Pick up completed batch directly from {resellerPickupBay} in 10-15 mins.</div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                          ACTIVE
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#09112b] border border-[#22336e] space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <Flame className="w-4 h-4 text-orange-400" />
                            Priority Press Queue Jump (Fast-Track Lane)
                          </div>
                          <div className="text-[11px] text-gray-400">Direct injection to Canon C810 Digital Press head ahead of standard jobs</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={resellerPriorityJump}
                          onChange={e => setResellerPriorityJump(e.target.checked)}
                          className="w-4 h-4 accent-amber-500 rounded"
                        />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#09112b] border border-[#22336e] space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-cyan-400" />
                            Instant B2B GST Tax Invoice on Counter Pickup
                          </div>
                          <div className="text-[11px] text-gray-400">Auto-attach registered GSTIN ({resellerGstin}) with ITC breakdown</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={resellerInstantGstInvoice}
                          onChange={e => setResellerInstantGstInvoice(e.target.checked)}
                          className="w-4 h-4 accent-cyan-500 rounded"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 6 Columns: Prepaid Credit Ledger & Wallet Management */}
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-[#1b2652]">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">PREPAID WORKING CAPITAL</span>
                    <h3 className="text-xl font-black text-white">Reseller Credit Wallet</h3>
                  </div>

                  {/* Balance Display */}
                  <div className="text-right">
                    <span className="text-xs text-gray-400">Available Balance</span>
                    <div className="text-2xl font-black text-emerald-400 font-mono">
                      ₹{resellerWalletBalance.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>

                {/* Quick Wallet Recharge Buttons */}
                <div className="space-y-2">
                  <span className="text-xs text-gray-400 font-semibold">Instant Top-Up Wallet (UPI / NEFT):</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[10000, 25000, 50000].map(amt => (
                      <button
                        key={amt}
                        onClick={() => {
                          setResellerWalletBalance(prev => prev + amt);
                          confetti({ particleCount: 30, spread: 60 });
                        }}
                        className="py-2.5 rounded-xl bg-[#0e173b] hover:bg-[#18255e] border border-[#233368] text-white font-mono font-bold text-xs transition"
                      >
                        +₹{amt.toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Wallet Transactions Ledger */}
                <div className="pt-2">
                  <span className="text-xs font-bold text-gray-300 block mb-2">Recent Trade Ledger Activity:</span>
                  <div className="space-y-2 text-xs font-mono">
                    {[
                      { id: "TXN-8812", desc: "Order ORD-2026-9104 (Spot UV Cards)", amt: -1850, date: "Today 11:20" },
                      { id: "TXN-8811", desc: "Order ORD-2026-9105 (Roll-Up Standees)", amt: -2600, date: "Today 09:40" },
                      { id: "TXN-8810", desc: "Top-up via Razorpay Corporate UPI", amt: +25000, date: "Yesterday 18:00" },
                    ].map(tx => (
                      <div
                        key={tx.id}
                        className="p-3 rounded-xl bg-[#080d22] border border-[#1b2652] flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-white text-[11px] font-sans">{tx.desc}</div>
                          <div className="text-[10px] text-gray-500">{tx.id} • {tx.date}</div>
                        </div>
                        <span
                          className={`font-bold ${
                            tx.amt > 0 ? "text-emerald-400" : "text-amber-400"
                          }`}
                        >
                          {tx.amt > 0 ? `+₹${tx.amt.toLocaleString("en-IN")}` : `-₹${Math.abs(tx.amt).toLocaleString("en-IN")}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            EPOG HUB TAB: ENTERPRISE BRAND VAULT, GST ITC & NET-30 PO CREDIT
            =================================================================== */}
        {activeTab === "corporate_procurement" && (
          <EpogHubCorporateBusinessDesk
            selectedStoreName={selectedEpogHubStore.name}
            onSpoolJob={onSpoolJob}
          />
        )}

        {/* ===================================================================
            TAB 7: PAPER SWATCH BOOK & PHYSICAL SAMPLE KIT ORDERING
            =================================================================== */}
        {activeTab === "swatches" && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#1b2652]">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Tactile Substrate Architecture</span>
                  </div>
                  <h3 className="text-xl font-black text-white">
                    Paper Swatch Book & Substrate Explorer
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Explore high-grade GSM stocks, textured linens, metallic pearl cards, tear-proof PVC films and rigid sunboards.
                  </p>
                </div>

                {/* Order Physical Kit Button */}
                <button
                  onClick={() => {
                    setSampleKitOrdered(true);
                    confetti({ particleCount: 40, spread: 70 });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 text-black font-black text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <Package className="w-4 h-4" />
                  Order Physical Swatch Kit Box (₹299)
                </button>
              </div>

              {/* Sample Kit Ordered Banner */}
              {sampleKitOrdered && (
                <div className="mt-4 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>
                      <strong>Physical Swatch Kit Dispatched!</strong> Box containing all 12 tactile substrates, finishing laminates, and foil swatches sent to your store.
                    </span>
                  </div>
                  <button
                    onClick={() => setSampleKitOrdered(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {/* Swatches Grid */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {SUBSTRATE_SWATCHES.map(swatch => {
                  const isInCart = swatchCart.includes(swatch.id);
                  return (
                    <div
                      key={swatch.id}
                      className="p-4 rounded-2xl bg-[#080d22] border border-[#1e2a5c] hover:border-cyan-500/50 flex flex-col justify-between transition group"
                    >
                      <div>
                        {/* Swatch Color Preview Pill */}
                        <div
                          className="w-full h-20 rounded-xl mb-3 border border-white/20 shadow-inner flex items-center justify-center relative overflow-hidden"
                          style={{ backgroundColor: swatch.colorHex }}
                        >
                          <span className="text-[10px] font-black text-black/70 px-2 py-0.5 rounded bg-white/80 uppercase font-mono shadow-sm">
                            {swatch.gsmRange}
                          </span>
                        </div>

                        <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
                          {swatch.category}
                        </span>
                        <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition">
                          {swatch.name}
                        </h4>
                        <p className="text-[11px] text-gray-400 mt-1 line-clamp-2">
                          {swatch.texture}
                        </p>

                        <div className="mt-3 pt-2.5 border-t border-[#18234e] space-y-1 text-[11px]">
                          <div className="text-gray-300">
                            <span className="text-gray-500">Best For: </span>
                            {swatch.recommendedUse}
                          </div>
                          <div className="text-gray-400 text-[10px]">
                            Opacity: <strong className="text-gray-200">{swatch.opacity}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#18234e] flex items-center justify-between">
                        <span className="text-[10px] text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-500/10">
                          {swatch.sampleStatus}
                        </span>

                        <button
                          onClick={() => {
                            if (isInCart) {
                              setSwatchCart(swatchCart.filter(id => id !== swatch.id));
                            } else {
                              setSwatchCart([...swatchCart, swatch.id]);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                            isInCart
                              ? "bg-cyan-500 text-black font-bold"
                              : "bg-[#141e44] text-gray-300 hover:text-white border border-[#24346e]"
                          }`}
                        >
                          {isInCart ? "Included in Kit" : "+ Add to Pack"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 8: PRINT FILE SPECIFICATIONS & BLANK TEMPLATES DOWNLOADER
            =================================================================== */}
        {activeTab === "templates" && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl">
              <div className="pb-5 border-b border-[#1b2652]">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-1.5">
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Artwork Layout Standards</span>
                </div>
                <h3 className="text-xl font-black text-white">
                  Print File Specs & Blank Design Templates
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Download empty template files with pre-configured bleed layers, cut guides and safety margins in PDF, CDR, AI and PSD.
                </p>
              </div>

              {/* Templates Matrix Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#1b2756] text-gray-400 text-[11px] uppercase tracking-wider">
                      <th className="pb-3 font-semibold">Product Name</th>
                      <th className="pb-3 font-semibold">Trim Size (Final Cut)</th>
                      <th className="pb-3 font-semibold">Bleed Size (File Size)</th>
                      <th className="pb-3 font-semibold">Safety Margin</th>
                      <th className="pb-3 font-semibold">Min. DPI</th>
                      <th className="pb-3 font-semibold text-right">Download Blank Template</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#151f46]">
                    {[
                      { name: "Business Cards (Standard)", trim: "89 x 51 mm (3.5\" x 2\")", bleed: "95 x 57 mm (+3mm)", safe: "4mm inside", dpi: "350 DPI" },
                      { name: "A4 Letterheads & Documents", trim: "210 x 297 mm (A4)", bleed: "216 x 303 mm (+3mm)", safe: "6mm inside", dpi: "300 DPI" },
                      { name: "Tri-Fold Brochure (A4 Open)", trim: "297 x 210 mm", bleed: "303 x 216 mm (+3mm)", safe: "5mm inside", dpi: "300 DPI" },
                      { name: "A5 Marketing Flyers", trim: "148 x 210 mm (A5)", bleed: "154 x 216 mm (+3mm)", safe: "4mm inside", dpi: "300 DPI" },
                      { name: "Roll-Up Standee 6x2.5 ft", trim: "762 x 1828 mm (30\" x 72\")", bleed: "772 x 1838 mm (+5mm)", safe: "25mm inside", dpi: "150 DPI" },
                      { name: "Outdoor Vinyl Flex (10x3 ft)", trim: "3048 x 914 mm", bleed: "3068 x 934 mm (+10mm)", safe: "40mm inside", dpi: "150 DPI" },
                      { name: "Round Die-Cut Stickers 2x2\"", trim: "50 x 50 mm (Diameter)", bleed: "56 x 56 mm (+3mm)", safe: "3mm inside", dpi: "300 DPI" }
                    ].map((spec, idx) => (
                      <tr key={idx} className="hover:bg-[#0e1638] transition">
                        <td className="py-3.5 font-bold text-white pr-3">{spec.name}</td>
                        <td className="py-3.5 pr-3 font-mono text-gray-200">{spec.trim}</td>
                        <td className="py-3.5 pr-3 font-mono text-cyan-300">{spec.bleed}</td>
                        <td className="py-3.5 pr-3 text-emerald-400 font-semibold">{spec.safe}</td>
                        <td className="py-3.5 pr-3 font-mono text-gray-300">{spec.dpi}</td>
                        <td className="py-3.5 text-right space-x-1.5">
                          <button
                            onClick={() => confetti({ particleCount: 20, spread: 40 })}
                            className="px-2.5 py-1 rounded bg-[#18234e] hover:bg-[#253670] text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30"
                          >
                            PDF
                          </button>
                          <button
                            onClick={() => confetti({ particleCount: 20, spread: 40 })}
                            className="px-2.5 py-1 rounded bg-[#18234e] hover:bg-[#253670] text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30"
                          >
                            CDR
                          </button>
                          <button
                            onClick={() => confetti({ particleCount: 20, spread: 40 })}
                            className="px-2.5 py-1 rounded bg-[#18234e] hover:bg-[#253670] text-blue-300 font-mono text-[10px] font-bold border border-blue-500/30"
                          >
                            AI
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* =====================================================================
          FORMAL PROFORMA QUOTATION MODAL
          ===================================================================== */}
      {calcQuotationModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#090f26] border-2 border-cyan-500/50 rounded-2xl shadow-2xl overflow-hidden p-6 text-gray-100 space-y-5">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#1b2652]">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 font-black tracking-widest uppercase">
                  THE PRINTING HUB • PROFORMA TAX QUOTATION
                </span>
                <h3 className="text-lg font-black text-white mt-0.5">
                  Quotation #EST-{Math.floor(100000 + Math.random() * 900000)}
                </h3>
                <p className="text-xs text-gray-400">Valid for 15 Days from Date of Generation</p>
              </div>

              <button
                onClick={() => setCalcQuotationModal(false)}
                className="p-1 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Bill To & Issuer Grid */}
            <div className="grid grid-cols-2 gap-4 text-xs p-3.5 rounded-xl bg-[#070b1a] border border-[#1a2550]">
              <div>
                <div className="text-gray-400 text-[10px] uppercase font-bold">ISSUED BY:</div>
                <div className="font-bold text-white mt-0.5">ThePrintingHub Commercial Print Works</div>
                <div className="text-gray-400 text-[11px]">Industrial Area 4, Lower Parel, Mumbai</div>
                <div className="text-cyan-400 font-mono text-[11px]">GSTIN: 27AAAAA0000A1Z5</div>
              </div>
              <div className="text-right">
                <div className="text-gray-400 text-[10px] uppercase font-bold">CLIENT / RECIPIENT:</div>
                <div className="font-bold text-white mt-0.5">{resellerName}</div>
                <div className="text-gray-400 text-[11px]">PIN: {calcClientPincode} • Maharashtra</div>
                <div className="text-amber-400 font-mono text-[11px]">GSTIN: {resellerGstin}</div>
              </div>
            </div>

            {/* Quoted Line Items Table */}
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1b2652] text-gray-400 text-[11px]">
                  <th className="pb-2">Description & Specifications</th>
                  <th className="pb-2 text-center">HSN</th>
                  <th className="pb-2 text-center">Qty</th>
                  <th className="pb-2 text-right">Net Rate</th>
                  <th className="pb-2 text-right">Total (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#151f46]">
                <tr>
                  <td className="py-2.5 pr-2">
                    <strong className="text-white block">{calcProduct.name}</strong>
                    <span className="text-[11px] text-gray-400">
                      {calcPaperGsm} • {calcSize} • {calcPrintSide === "both" ? "4/4" : "4/0"} • {calcSelectedFinishes.join(", ") || "Standard"}
                    </span>
                  </td>
                  <td className="py-2.5 text-center font-mono text-gray-300">{calcProduct.hsnCode}</td>
                  <td className="py-2.5 text-center font-mono font-bold text-white">{calcQty}</td>
                  <td className="py-2.5 text-right font-mono text-gray-300">₹{calculatedPricing.finalUnitCost.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-mono font-bold text-white">₹{calculatedPricing.subtotal.toLocaleString("en-IN")}</td>
                </tr>
              </tbody>
            </table>

            {/* QR & Financial Summary */}
            <div className="flex items-center justify-between pt-3 border-t border-[#1b2652]">
              {calcQrCodeDataUrl && (
                <div className="flex items-center gap-3">
                  <img src={calcQrCodeDataUrl} alt="Estimate QR" className="w-16 h-16 rounded bg-white p-0.5 border" />
                  <span className="text-[10px] text-gray-400 max-w-[140px] leading-tight">
                    Scan with UPI to pay or verify digital quotation signature
                  </span>
                </div>
              )}

              <div className="text-right space-y-1 text-xs">
                <div className="text-gray-400">Taxable Subtotal: <span className="font-mono text-white font-bold">₹{calculatedPricing.subtotal.toLocaleString("en-IN")}</span></div>
                <div className="text-gray-400">GST ({calculatedPricing.gstRate}%): <span className="font-mono text-white font-bold">₹{calculatedPricing.gstAmount.toLocaleString("en-IN")}</span></div>
                <div className="text-sm font-black text-cyan-300">Grand Total: <span className="font-mono text-white font-bold text-base">₹{calculatedPricing.grandTotal.toLocaleString("en-IN")}</span></div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#1b2652] flex items-center justify-end gap-2">
              <button
                onClick={() => setCalcQuotationModal(false)}
                className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-bold text-gray-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setCalcQuotationModal(false);
                  handleSpoolOrderToQueue(
                    `Quotation ORD-${calcProduct.code}`,
                    calcQty,
                    `₹${calculatedPricing.grandTotal} • ${calcPaperGsm}`
                  );
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                Confirm & Spool Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          ON-SPOT THERMAL JOB SLIP & PICKUP TOKEN MODAL
          ===================================================================== */}
      {jobSlipModalJob && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0b102b] border border-cyan-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2652]">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-cyan-400" />
                <h4 className="text-base font-black text-white">On-Spot Counter Job Slip</h4>
              </div>
              <button
                onClick={() => setJobSlipModalJob(null)}
                className="p-1 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Thermal Receipt Paper Layout */}
            <div className="bg-white text-slate-900 font-mono p-4 rounded-xl shadow-inner space-y-3 text-xs">
              <div className="text-center border-b border-dashed border-gray-400 pb-2">
                <div className="text-sm font-black uppercase">THEPRINTINGHUB STORE</div>
                <div className="text-[10px] text-gray-600">IN-HOUSE INSTANT PRINT OS</div>
                <div className="text-xs font-black text-blue-800 mt-1">TOKEN: {jobSlipModalJob.tokenNumber}</div>
              </div>

              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span>Job ID:</span>
                  <span className="font-bold">{jobSlipModalJob.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Client:</span>
                  <span className="font-bold">{jobSlipModalJob.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Intake:</span>
                  <span>{jobSlipModalJob.intakeChannel}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pickup PIN:</span>
                  <span className="font-bold text-red-600">{jobSlipModalJob.pickupCode}</span>
                </div>
                <div className="flex justify-between">
                  <span>Counter Bay:</span>
                  <span className="font-bold">{jobSlipModalJob.counterStation}</span>
                </div>
              </div>

              <div className="border-t border-b border-dashed border-gray-400 py-2 space-y-1 text-[11px]">
                <div className="font-bold">{jobSlipModalJob.productName}</div>
                <div className="text-gray-600">Qty: {jobSlipModalJob.qty} units</div>
                <div className="text-[10px] text-gray-500">{jobSlipModalJob.specs}</div>
                <div className="text-[10px]">Machine: {jobSlipModalJob.machine}</div>
              </div>

              <div className="text-center pt-1 text-[10px] text-gray-500">
                <div>Zero Dropship • 100% On-Spot Production</div>
                <div>Please show this token at Counter Bay for pickup</div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1b2652]">
              <button
                onClick={() => setJobSlipModalJob(null)}
                className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-bold text-gray-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  window.print();
                  setJobSlipModalJob(null);
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Physical Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          NEW WALK-IN EXPRESS JOB MODAL
          ===================================================================== */}
      {showAddWalkInModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0b102b] border border-[#233166] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2652]">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <h4 className="text-base font-black text-white">Log Walk-In Customer for Instant Printing</h4>
              </div>
              <button
                onClick={() => setShowAddWalkInModal(false)}
                className="p-1 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Customer Name / Mobile:</label>
                <input
                  type="text"
                  placeholder="e.g. Anand K. (+91 98200 XXXXX)"
                  value={newWalkInCustomer}
                  onChange={e => setNewWalkInCustomer(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1a] border border-[#253670] text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-400 mb-1 font-semibold">Select Print Product:</label>
                  <select
                    value={newWalkInProduct}
                    onChange={e => setNewWalkInProduct(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#070b1a] border border-[#253670] text-white font-semibold"
                  >
                    {PRINT_PRODUCTS.map(p => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 mb-1 font-semibold">Order Quantity:</label>
                  <input
                    type="number"
                    min={1}
                    value={newWalkInQty}
                    onChange={e => setNewWalkInQty(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 rounded-xl bg-[#070b1a] border border-[#253670] text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Intake Channel:</label>
                <select
                  value={newWalkInChannel}
                  onChange={e => setNewWalkInChannel(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1a] border border-[#253670] text-cyan-300 font-semibold"
                >
                  <option value="Walk-in Counter QR">📱 Walk-in Counter QR (Mobile Upload)</option>
                  <option value="Direct USB / SD Media">💾 Direct USB / SD Media Bridge</option>
                  <option value="Counter WhatsApp Web">💬 Counter WhatsApp Web Drop</option>
                  <option value="B2B Trade Desk">🏢 B2B Trade Express Window</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-[#070d22] border border-[#1b2756] text-[11px] text-gray-300 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Instant On-Spot SLA: Ready in 4 to 8 minutes</span>
                </div>
                <div>Auto-routed to Canon imagePRESS C810 & Duplo Auto Slitter Station.</div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#1b2652]">
              <button
                onClick={() => setShowAddWalkInModal(false)}
                className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-bold text-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateWalkInJob}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                Assign Token & Start Press
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          HIRE A EPOG HUB DESIGNER • EXPRESS DESIGN ASSIST MODAL (₹299)
          ===================================================================== */}
      <EpogHubDesignAssistModal
        isOpen={showDesignAssistModal}
        onClose={() => setShowDesignAssistModal(false)}
        selectedStoreName={selectedEpogHubStore.name}
        onApproveProof={proof => {
          handleSpoolOrderToQueue(
            `Designer Proof: ${proof.product}`,
            100,
            `Approved by Client (${proof.designerName} • ${proof.proofId})`
          );
        }}
      />
    </div>
  );
}
