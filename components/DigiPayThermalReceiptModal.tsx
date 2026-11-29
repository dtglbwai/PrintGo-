import React from "react";
import { X, Printer, Download, CheckCircle2, ShieldCheck, QrCode, Building2, Store } from "lucide-react";
import { DigiPayTransaction } from "../types";
import { BC_AGENT_PROFILE } from "../data/digipayData";

interface DigiPayThermalReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: DigiPayTransaction | null;
  onSpoolToPrinter?: (txn: DigiPayTransaction) => void;
}

export const DigiPayThermalReceiptModal: React.FC<DigiPayThermalReceiptModalProps> = ({
  isOpen,
  onClose,
  transaction,
  onSpoolToPrinter,
}) => {
  if (!isOpen || !transaction) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleSpool = () => {
    if (onSpoolToPrinter && transaction) {
      onSpoolToPrinter(transaction);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm rounded-3xl bg-[#0c1230] border border-[#232d5c] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#111a3d] border-b border-[#232d5c]">
          <div className="flex items-center gap-2">
            <Printer size={15} className="text-cyan-400" />
            <span className="text-xs font-bold text-white font-mono">58mm/80mm Thermal Receipt</span>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#161f4a] border border-[#232d5c] flex items-center justify-center text-gray-400 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>

        {/* Scrollable Receipt Body */}
        <div className="p-4 overflow-y-auto flex-1">
          {/* Thermal Receipt Paper Card */}
          <div className="bg-[#fffef0] text-gray-900 rounded-xl p-4 shadow-inner border border-amber-200 font-mono text-[11px] leading-tight">
            {/* Store & BC Header */}
            <div className="text-center pb-2 border-b border-dashed border-gray-400">
              <div className="text-[13px] font-black tracking-tight text-black uppercase">
                {BC_AGENT_PROFILE.bcAgentName}
              </div>
              <div className="text-[9.5px] text-gray-600 font-sans mt-0.5">
                {BC_AGENT_PROFILE.outletAddress}
              </div>
              <div className="text-[9.5px] text-gray-700 mt-0.5">
                CSP Code: <b>{BC_AGENT_PROFILE.cspCode}</b>
              </div>
              <div className="text-[9px] text-gray-500">
                Sponsor Bank: {BC_AGENT_PROFILE.sponsorBank}
              </div>
            </div>

            {/* Transaction Title */}
            <div className="py-2 text-center border-b border-dashed border-gray-400">
              <div className="text-xs font-bold tracking-wider text-black uppercase">
                {transaction.serviceName}
              </div>
              <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                <CheckCircle2 size={11} /> TRANSACTION SUCCESS
              </div>
            </div>

            {/* Details Key-Value List */}
            <div className="py-2.5 space-y-1.5 border-b border-dashed border-gray-400">
              <div className="flex justify-between">
                <span className="text-gray-500">Txn Date/Time:</span>
                <span className="font-bold text-gray-900">{transaction.timestamp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Txn Ref ID:</span>
                <span className="font-bold text-gray-900">{transaction.txnId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">NPCI / Bank RRN:</span>
                <span className="font-bold text-gray-900">{transaction.rrn}</span>
              </div>
              {transaction.bankName && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Bank Name:</span>
                  <span className="font-bold text-gray-900">{transaction.bankName}</span>
                </div>
              )}
              {transaction.customerName && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Customer Name:</span>
                  <span className="font-bold text-gray-900">{transaction.customerName}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Customer ID:</span>
                <span className="font-bold text-gray-900">{transaction.customerIdentifier}</span>
              </div>
              {transaction.meta?.creditScore && (
                <div className="bg-gray-100 p-2 rounded border border-gray-300 text-center my-1.5">
                  <div className="text-[9.5px] text-gray-600 font-bold uppercase tracking-wider">
                    {transaction.meta.bureau || "BUREAU"} CREDIT SCORE
                  </div>
                  <div className="text-xl font-black text-black font-mono">
                    {transaction.meta.creditScore} <span className="text-xs font-bold text-gray-600">/ 900</span>
                  </div>
                  <div className="text-[10px] font-bold text-emerald-800 uppercase">
                    ★ {transaction.meta.scoreRating || "EXCELLENT"} RATING ★
                  </div>
                  <div className="text-[8.5px] text-gray-500 mt-0.5">
                    Utilization: {transaction.meta.utilization || "18.2%"} • On-time: {transaction.meta.onTime || "99.4%"}
                  </div>
                </div>
              )}

              {transaction.operatorRef && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Operator Ref:</span>
                  <span className="font-bold text-gray-900">{transaction.operatorRef}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Terminal ID:</span>
                <span className="font-bold text-gray-900">{BC_AGENT_PROFILE.terminalId}</span>
              </div>
            </div>

            {/* Amount Box */}
            <div className="py-2.5 border-b border-dashed border-gray-400">
              <div className="flex justify-between items-center text-sm font-black">
                <span className="text-gray-700 uppercase">AMOUNT:</span>
                <span className="text-base text-black font-black">₹{transaction.amount.toFixed(2)}</span>
              </div>
              {transaction.meta?.balanceRemaining && (
                <div className="flex justify-between items-center text-[10px] text-gray-600 mt-1">
                  <span>Available A/c Balance:</span>
                  <span className="font-bold text-black">{transaction.meta.balanceRemaining}</span>
                </div>
              )}
            </div>

            {/* QR Code and Compliance Notice */}
            <div className="pt-2 text-center">
              <div className="w-16 h-16 mx-auto bg-white border border-gray-300 p-1 rounded flex items-center justify-center mb-1.5 shadow-sm">
                <QrCode size={48} className="text-gray-900" />
              </div>
              <div className="text-[8.5px] text-gray-500 leading-tight">
                Scan QR to verify NPCI / BBPS digital transaction hash.
              </div>
              <div className="text-[8px] text-gray-400 mt-1 font-sans">
                Computer-generated receipt • No physical signature required.
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-3 bg-[#111a3d] border-t border-[#232d5c] flex items-center justify-between gap-2">
          <button
            onClick={handleSpool}
            className="flex-1 py-2 px-3 rounded-xl bg-[#161f4a] hover:bg-[#1f2b66] border border-[#232d5c] text-cyan-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 font-mono"
          >
            <Printer size={14} />
            <span>Spool to Desk Agent</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex-1 py-2 px-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-black flex items-center justify-center gap-1.5 shadow-lg transition-all active:scale-95"
          >
            <Download size={14} />
            <span>Print Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
};
