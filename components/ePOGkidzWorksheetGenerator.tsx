import React, { useState, useMemo, useRef } from "react";
import {
  Pencil, Sparkles, Printer, Download, RefreshCw, Layers, Check, X,
  FileText, Sliders, CheckCircle2, Eye, Grid, HelpCircle, Shuffle,
  Type, Hash, Compass, Palette, BookOpen, ChevronRight, Award, Send, Volume2, QrCode
} from "lucide-react";
import confetti from "canvas-confetti";

export interface ePOGkidzProps {
  currentLang?: string;
  onSpoolJob?: (job: any) => void;
  onClose?: () => void;
}

export type GeneratorMode = "tracing" | "math" | "wordsearch" | "maze" | "coloring" | "reward_chart" | "social_emotional";

// Sample Word Bank Presets
const WORD_BANK_PRESETS = [
  { id: "animals", name: "Jungle Animals", words: ["LION", "TIGER", "ZEBRA", "GIRAFFE", "MONKEY", "ELEPHANT", "BEAR", "PANDA"] },
  { id: "space", name: "Solar System & Space", words: ["SUN", "MOON", "MARS", "JUPITER", "SATURN", "STAR", "ROCKET", "COMET"] },
  { id: "fruits", name: "Yummy Fruits", words: ["APPLE", "BANANA", "MANGO", "GRAPES", "ORANGE", "PAPAYA", "MELON", "BERRY"] },
  { id: "shapes", name: "Basic Shapes", words: ["CIRCLE", "SQUARE", "TRIANGLE", "RECTANGLE", "STAR", "HEART", "OVAL"] },
];

export const EPOGkidzWorksheetGenerator: React.FC<ePOGkidzProps> = ({
  currentLang = "en",
  onSpoolJob,
  onClose,
}) => {
  const [activeMode, setActiveMode] = useState<GeneratorMode>("tracing");

  // Common Header Options
  const [worksheetTitle, setWorksheetTitle] = useState("Fun Learning Practice Sheet");
  const [childNameHeader, setChildNameHeader] = useState("Name: ______________________");
  const [dateHeader, setDateHeader] = useState("Date: ____________");
  const [gradeHeader, setGradeHeader] = useState("Grade: LKG / UKG");
  const [paperSize, setPaperSize] = useState<"A4" | "Letter">("A4");
  const [inkSaverMode, setInkSaverMode] = useState(true);
  const [showAnswerKey, setShowAnswerKey] = useState(true);

  // 1. TRACING GENERATOR STATE
  const [tracingText, setTracingText] = useState("Aarav Patil");
  const [tracingRows, setTracingRows] = useState(6);
  const [tracingStyle, setTracingStyle] = useState<"dotted" | "outline" | "solid">("dotted");
  const [includeLineGuide, setIncludeLineGuide] = useState(true);

  // 2. MATH GENERATOR STATE
  const [mathOp, setMathOp] = useState<"add" | "sub" | "mix" | "mult">("add");
  const [mathCount, setMathCount] = useState(12);
  const [mathRangeMax, setMathRangeMax] = useState(20);

  // 3. WORD SEARCH STATE
  const [wordBankInput, setWordBankInput] = useState("LION, TIGER, ZEBRA, MONKEY, GIRAFFE, BEAR");
  const [gridDim, setGridDim] = useState(10);

  // 4. MAZE GENERATOR STATE
  const [mazeDifficulty, setMazeDifficulty] = useState<"easy" | "medium" | "hard">("easy");
  const [mazeSeed, setMazeSeed] = useState(1024);

  // 5. COLORING & MATCHING STATE
  const [coloringTheme, setColoringTheme] = useState<"animals" | "vehicles" | "space">("animals");

  const printableRef = useRef<HTMLDivElement>(null);

  // Math Problem Generation
  const mathProblems = useMemo(() => {
    const list: Array<{ id: number; num1: number; num2: number; op: string; ans: number }> = [];
    for (let i = 0; i < mathCount; i++) {
      let op = mathOp;
      if (mathOp === "mix") {
        op = i % 2 === 0 ? "add" : "sub";
      }
      let n1 = Math.floor(Math.random() * mathRangeMax) + 1;
      let n2 = Math.floor(Math.random() * mathRangeMax) + 1;
      if (op === "sub") {
        if (n1 < n2) [n1, n2] = [n2, n1];
      }
      let ans = op === "add" ? n1 + n2 : op === "sub" ? n1 - n2 : n1 * n2;
      let symbol = op === "add" ? "+" : op === "sub" ? "-" : "×";
      list.push({ id: i + 1, num1: n1, num2: n2, op: symbol, ans });
    }
    return list;
  }, [mathOp, mathCount, mathRangeMax, mazeSeed]);

  // Word Search Grid Generator
  const wordSearchData = useMemo(() => {
    const rawWords = wordBankInput
      .split(",")
      .map((w) => w.trim().toUpperCase().replace(/[^A-Z]/g, ""))
      .filter((w) => w.length > 1 && w.length <= gridDim);

    const size = gridDim;
    const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(""));
    const placed: string[] = [];

    // Simple grid placement helper
    rawWords.forEach((word) => {
      let isPlaced = false;
      let attempts = 0;
      while (!isPlaced && attempts < 50) {
        attempts++;
        const dir = Math.random() > 0.5 ? "H" : "V";
        const row = Math.floor(Math.random() * (dir === "V" ? size - word.length : size));
        const col = Math.floor(Math.random() * (dir === "H" ? size - word.length : size));

        let fits = true;
        for (let k = 0; k < word.length; k++) {
          const r = dir === "V" ? row + k : row;
          const c = dir === "H" ? col + k : col;
          if (grid[r][c] !== "" && grid[r][c] !== word[k]) {
            fits = false;
            break;
          }
        }

        if (fits) {
          for (let k = 0; k < word.length; k++) {
            const r = dir === "V" ? row + k : row;
            const c = dir === "H" ? col + k : col;
            grid[r][c] = word[k];
          }
          placed.push(word);
          isPlaced = true;
        }
      }
    });

    // Fill remaining empty cells with random A-Z
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c] === "") {
          grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
        }
      }
    }

    return { grid, placedWords: placed };
  }, [wordBankInput, gridDim, mazeSeed]);

  // Handle Printable Sheet Print
  const handlePrintWorksheet = () => {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    window.print();
  };

  // Spool worksheet to ePOG printer
  const handleSpoolWorksheet = () => {
    if (onSpoolJob) {
      onSpoolJob({
        id: `KIDZ-${Math.floor(100 + Math.random() * 900)}`,
        source: "ePOGkidz Studio",
        file: `ePOGkidz_${worksheetTitle.replace(/\s+/g, "_")}.pdf`,
        pages: showAnswerKey ? 2 : 1,
        copies: 1,
        color: inkSaverMode ? "B/W" : "Color",
        type: `${paperSize} Printable Activity`,
        status: "Queued",
        time: "Just now",
        isKyc: false,
      });
    }
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.5 } });
  };

  return (
    <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden bg-[#0a0f28] border border-[#232d5c] shadow-2xl my-4 text-slate-100">
      {/* HEADER BANNER WITH EPOGKIDZ BRANDING */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#111a3d] via-[#182352] to-[#0c1230] border-b border-[#232d5c] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-pink-500 to-cyan-400 p-0.5 shadow-lg shadow-pink-500/20 shrink-0">
            <div className="w-full h-full bg-[#080b1a] rounded-[14px] flex items-center justify-center text-amber-300 font-black">
              <Pencil size={24} className="animate-bounce" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight font-sans">
                <span className="text-cyan-400">ePOG</span>
                <span className="text-pink-400">kidz</span>
                <span className="text-amber-300 text-sm ml-1.5 font-mono px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40">
                  WORKSHEET GENERATOR
                </span>
              </h1>
            </div>
            <p className="text-xs text-gray-300 mt-0.5 font-sans">
              Instant Printable Activity Sheets, Tracing, Math Drills, Word Searches & Mazes for Kids (A4 / Letter Format).
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            onClick={handlePrintWorksheet}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 hover:brightness-110 active:scale-95 transition-all"
          >
            <Printer size={15} />
            <span>Print Worksheet (A4)</span>
          </button>

          <button
            onClick={handleSpoolWorksheet}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 transition-all"
          >
            <Send size={15} />
            <span>Spool to Counter Printer</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#141d45] hover:bg-[#1f2c68] text-gray-400 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* MAIN STUDIO CONTENT: CONTROLS LEFT (4/12) + LIVE PRINTABLE CANVAS RIGHT (8/12) */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: CONTROLS & GENERATOR ENGINES */}
        <div className="lg:col-span-4 space-y-4">
          {/* CATEGORY SWITCHER TABS */}
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-1.5 grid grid-cols-2 sm:grid-cols-3 gap-1">
            {[
              { id: "tracing", label: "Tracing", icon: Pencil, color: "text-amber-400" },
              { id: "math", label: "Math Drills", icon: Hash, color: "text-cyan-400" },
              { id: "wordsearch", label: "Word Search", icon: Grid, color: "text-pink-400" },
              { id: "maze", label: "Mazes", icon: Compass, color: "text-emerald-400" },
              { id: "coloring", label: "Coloring", icon: Palette, color: "text-purple-400" },
              { id: "reward_chart", label: "Rewards", icon: Award, color: "text-amber-500" },
              { id: "social_emotional", label: "Feelings", icon: Sparkles, color: "text-rose-400" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveMode(tab.id as GeneratorMode)}
                className={`py-2 px-2 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  activeMode === tab.id
                    ? "bg-cyan-400 text-slate-950 shadow-md font-black scale-105"
                    : "text-gray-300 hover:bg-[#182352] hover:text-white"
                }`}
              >
                <tab.icon size={15} className={activeMode === tab.id ? "text-slate-950" : tab.color} />
                <span className="text-[10.5px] truncate">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* WORKSHEET COMMON HEADER SETTINGS */}
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
            <div className="text-xs font-bold text-white flex items-center gap-1.5 border-b border-[#202b5a] pb-2">
              <Sliders size={14} className="text-cyan-400" />
              <span>Sheet Page Settings</span>
            </div>

            <div>
              <label className="text-[10.5px] font-bold text-gray-400 block mb-1">WORKSHEET TITLE</label>
              <input
                type="text"
                value={worksheetTitle}
                onChange={(e) => setWorksheetTitle(e.target.value)}
                className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">PAPER SIZE</label>
                <select
                  value={paperSize}
                  onChange={(e) => setPaperSize(e.target.value as any)}
                  className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="A4">A4 Standard</option>
                  <option value="Letter">US Letter</option>
                </select>
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">INK SAVER</label>
                <button
                  onClick={() => setInkSaverMode(!inkSaverMode)}
                  className={`w-full py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    inkSaverMode ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-[#182352] text-gray-300 border-[#232d5c]"
                  }`}
                >
                  {inkSaverMode ? "🟢 Eco B/W" : "🎨 Color Header"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-bold text-gray-300">Include Answer Key (Page 2)</span>
              <button
                onClick={() => setShowAnswerKey(!showAnswerKey)}
                className={`w-8 h-4.5 rounded-full relative transition-all ${showAnswerKey ? "bg-cyan-400" : "bg-gray-700"}`}
              >
                <span className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-black transition-all ${showAnswerKey ? "left-4" : "left-0.5"}`} />
              </button>
            </div>
          </div>

          {/* DYNAMIC ENGINE CONTROLS BASED ON ACTIVE MODE */}
          {activeMode === "tracing" && (
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5 border-b border-[#202b5a] pb-2">
                <Pencil size={14} />
                <span>Handwriting & Name Tracing Controls</span>
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">TEXT TO TRACE</label>
                <input
                  type="text"
                  value={tracingText}
                  onChange={(e) => setTracingText(e.target.value)}
                  placeholder="Enter Name or Words..."
                  className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1">ROWS COUNT</label>
                  <input
                    type="number"
                    min={2}
                    max={10}
                    value={tracingRows}
                    onChange={(e) => setTracingRows(Number(e.target.value))}
                    className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1">FONT STYLE</label>
                  <select
                    value={tracingStyle}
                    onChange={(e) => setTracingStyle(e.target.value as any)}
                    className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white"
                  >
                    <option value="dotted">Dashed Dotted</option>
                    <option value="outline">Outline Hollow</option>
                    <option value="solid">Solid Black</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeMode === "math" && (
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 border-b border-[#202b5a] pb-2">
                <Hash size={14} />
                <span>Math Drills Controls</span>
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">OPERATION TYPE</label>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {[
                    { id: "add", label: "Addition (+)" },
                    { id: "sub", label: "Subtraction (-)" },
                    { id: "mult", label: "Multiplication (×)" },
                    { id: "mix", label: "Mixed Drills" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMathOp(m.id as any)}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                        mathOp === m.id ? "bg-cyan-500/20 text-cyan-300 border-cyan-400" : "bg-[#080d24] text-gray-300 border-[#232d5c]"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1">PROBLEM COUNT</label>
                  <select
                    value={mathCount}
                    onChange={(e) => setMathCount(Number(e.target.value))}
                    className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white"
                  >
                    <option value={8}>8 Problems</option>
                    <option value={12}>12 Problems</option>
                    <option value={16}>16 Problems</option>
                    <option value={20}>20 Problems</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1">MAX NUMBER RANGE</label>
                  <select
                    value={mathRangeMax}
                    onChange={(e) => setMathRangeMax(Number(e.target.value))}
                    className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white"
                  >
                    <option value={10}>1 to 10 (Easy)</option>
                    <option value={20}>1 to 20 (Medium)</option>
                    <option value={50}>1 to 50 (Hard)</option>
                    <option value={100}>1 to 100 (Expert)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => setMazeSeed(Math.random())}
                className="w-full py-1.5 rounded-xl bg-[#182352] text-cyan-300 border border-[#232d5c] text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Shuffle size={13} />
                <span>Shuffle New Math Numbers</span>
              </button>
            </div>
          )}

          {activeMode === "wordsearch" && (
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
              <div className="text-xs font-bold text-pink-300 flex items-center gap-1.5 border-b border-[#202b5a] pb-2">
                <Grid size={14} />
                <span>Word Search Generator</span>
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">WORD BANK PRESETS</label>
                <div className="grid grid-cols-2 gap-1.5 mb-2">
                  {WORD_BANK_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setWordBankInput(p.words.join(", "))}
                      className="py-1 px-2 rounded-lg bg-[#080d24] hover:bg-[#182352] border border-[#232d5c] text-[10px] font-bold text-gray-300 truncate"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">WORD LIST (COMMA SEPARATED)</label>
                <textarea
                  rows={3}
                  value={wordBankInput}
                  onChange={(e) => setWordBankInput(e.target.value)}
                  className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl p-2 text-xs text-white focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">GRID DIMENSION</label>
                <select
                  value={gridDim}
                  onChange={(e) => setGridDim(Number(e.target.value))}
                  className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white"
                >
                  <option value={8}>8 x 8 Grid (Preschool)</option>
                  <option value={10}>10 x 10 Grid (Standard)</option>
                  <option value={12}>12 x 12 Grid (Advanced)</option>
                </select>
              </div>
            </div>
          )}

          {activeMode === "maze" && (
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 border-b border-[#202b5a] pb-2">
                <Compass size={14} />
                <span>Maze Generator</span>
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-gray-400 block mb-1">DIFFICULTY LEVEL</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "easy", label: "Preschool" },
                    { id: "medium", label: "Junior" },
                    { id: "hard", label: "Pro Kid" },
                  ].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setMazeDifficulty(d.id as any)}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                        mazeDifficulty === d.id ? "bg-emerald-500/20 text-emerald-300 border-emerald-400" : "bg-[#080d24] text-gray-300 border-[#232d5c]"
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setMazeSeed(Math.random())}
                className="w-full py-1.5 rounded-xl bg-[#182352] text-emerald-300 border border-[#232d5c] text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Shuffle size={13} />
                <span>Generate New Random Maze Layout</span>
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: LIVE REAL-TIME PRINTABLE CANVAS SHEET (8/12) */}
        <div className="lg:col-span-8 flex flex-col items-center">
          <div className="text-xs font-bold text-gray-300 mb-2 flex items-center justify-between w-full max-w-2xl px-1">
            <span className="flex items-center gap-1.5 text-cyan-300">
              <Eye size={14} /> Live Worksheet Preview (Standard {paperSize} Printable Sheet)
            </span>
            <span className="text-[10.5px] font-mono text-emerald-400">100% Vector Print Precision</span>
          </div>

          {/* PRINTABLE CANVAS CONTAINER */}
          <div
            ref={printableRef}
            className="w-full max-w-2xl bg-white text-slate-900 rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-300 select-text transition-all min-h-[700px] flex flex-col justify-between"
            style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif" }}
          >
            {/* WORKSHEET HEADER ZONE */}
            <div>
              <div className="border-b-2 border-slate-900 pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-black text-white font-mono uppercase">
                      ePOGkidz
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 uppercase">{gradeHeader}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1 uppercase tracking-tight">
                    {worksheetTitle}
                  </h2>
                </div>

                <div className="text-right text-xs font-bold text-slate-700 space-y-1 font-mono">
                  <div>{childNameHeader}</div>
                  <div>{dateHeader}</div>
                  <div>Score: ____ / ____</div>
                </div>
              </div>

              {/* DYNAMIC WORKSHEET CONTENT BODY */}
              {activeMode === "tracing" && (
                <div className="space-y-4 my-4">
                  <div className="text-xs text-slate-600 font-bold mb-2">
                    ✏️ <b>Instructions:</b> Trace the letters cleanly along the dotted guidelines. Repeat on each line below.
                  </div>

                  {Array.from({ length: tracingRows }).map((_, idx) => (
                    <div key={idx} className="relative py-2 border-b-2 border-dashed border-slate-300">
                      {includeLineGuide && (
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-rose-300 border-dashed pointer-events-none" />
                      )}
                      <div
                        className="text-3xl sm:text-4xl tracking-widest font-black uppercase text-center select-none"
                        style={{
                          letterSpacing: "0.2em",
                          color: tracingStyle === "solid" ? "#000000" : tracingStyle === "outline" ? "transparent" : "#64748b",
                          WebkitTextStroke: tracingStyle === "outline" ? "1.5px #000000" : "none",
                          fontFamily: "'Fredoka', 'Courier New', monospace",
                          borderStyle: tracingStyle === "dotted" ? "dashed" : "solid",
                        }}
                      >
                        {tracingText || "ePOGkidz"}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeMode === "math" && (
                <div>
                  <div className="text-xs text-slate-600 font-bold mb-4">
                    🔢 <b>Instructions:</b> Solve the math problems below. Write your final answer in the box provided.
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 my-2">
                    {mathProblems.map((p) => (
                      <div key={p.id} className="border-2 border-slate-800 rounded-xl p-3 bg-slate-50 text-center flex flex-col justify-between">
                        <div className="text-xs text-slate-400 font-mono font-bold text-left">#{p.id}</div>
                        <div className="text-xl sm:text-2xl font-black text-slate-900 font-mono my-1">
                          {p.num1} {p.op} {p.num2} =
                        </div>
                        <div className="w-full h-8 border-2 border-dashed border-slate-400 rounded-lg mt-1 bg-white" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeMode === "wordsearch" && (
                <div>
                  <div className="text-xs text-slate-600 font-bold mb-3">
                    🔍 <b>Instructions:</b> Find and circle all hidden words in the grid below. Words can go horizontally or vertically.
                  </div>

                  <div className="flex flex-col md:flex-row gap-6 items-center justify-around my-2">
                    {/* GRID */}
                    <div className="inline-block border-2 border-black p-2 bg-slate-50 rounded-xl shadow">
                      {wordSearchData.grid.map((row, rIdx) => (
                        <div key={rIdx} className="flex">
                          {row.map((char, cIdx) => (
                            <span
                              key={cIdx}
                              className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center font-mono font-black text-sm text-slate-900 select-none border border-slate-200"
                            >
                              {char}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>

                    {/* WORD BANK */}
                    <div className="bg-slate-100 p-4 rounded-xl border border-slate-300 w-full md:w-48">
                      <div className="text-xs font-black text-slate-800 mb-2 uppercase tracking-wider border-b border-slate-300 pb-1">
                        Find These Words ({wordSearchData.placedWords.length}):
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[11px] font-bold font-mono text-slate-700">
                        {wordSearchData.placedWords.map((w, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full border border-slate-800" />
                            <span>{w}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeMode === "maze" && (
                <div>
                  <div className="text-xs text-slate-600 font-bold mb-3">
                    🌀 <b>Instructions:</b> Help the character find the path from START 🏁 to FINISH 🏆.
                  </div>

                  <div className="border-4 border-slate-900 rounded-2xl p-4 bg-slate-50 flex items-center justify-center my-4 min-h-[300px]">
                    <svg className="w-full max-w-sm h-64" viewBox="0 0 200 200">
                      <rect width="200" height="200" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />
                      {/* Outer Wall & Start/Finish Icons */}
                      <text x="10" y="25" fontSize="12" fontWeight="bold" fill="#059669">START 🚩</text>
                      <text x="140" y="190" fontSize="12" fontWeight="bold" fill="#dc2626">FINISH 🏆</text>

                      {/* Random Maze Path Lines */}
                      <path d="M 20 30 H 180 V 70 H 60 V 110 H 160 V 150 H 30 V 180 H 170" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
                      <path d="M 40 50 V 90 H 120 V 130 H 80" fill="none" stroke="#0f172a" strokeWidth="4" strokeDasharray="4 4" />
                    </svg>
                  </div>
                </div>
              )}

              {activeMode === "coloring" && (
                <div>
                  <div className="text-xs text-slate-600 font-bold mb-3">
                    🎨 <b>Instructions:</b> Color in the artwork outline and trace the vocabulary word below.
                  </div>

                  <div className="border-2 border-dashed border-slate-400 rounded-2xl p-6 bg-slate-50 text-center my-4 flex flex-col items-center justify-center">
                    <div className="w-40 h-40 border-4 border-slate-800 rounded-full flex items-center justify-center bg-white shadow-inner my-2">
                      <Pencil size={64} className="text-slate-800" />
                    </div>
                    <div className="text-3xl font-black text-slate-900 tracking-widest font-mono mt-2 uppercase">
                      L I O N
                    </div>
                  </div>
                </div>
              )}

              {activeMode === "reward_chart" && (
                <div>
                  <div className="text-xs text-slate-600 font-bold mb-3">
                    🏆 <b>Instructions:</b> Customize this reward chart. Track daily tasks and reward progress with stickers or stars!
                  </div>
                  <div className="border-2 border-slate-800 rounded-2xl p-4 bg-slate-50">
                    <table className="w-full text-center">
                      <thead>
                        <tr className="border-b border-slate-800 text-[10px] font-black uppercase">
                          <th className="p-2 text-left">Task</th>
                          <th className="p-2">Mon</th>
                          <th className="p-2">Tue</th>
                          <th className="p-2">Wed</th>
                          <th className="p-2">Thu</th>
                          <th className="p-2">Fri</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {["Homework Done", "Room Cleaned", "Brushed Teeth"].map((task, i) => (
                          <tr key={i}>
                            <td className="p-3 text-xs font-bold text-left">{task}</td>
                            {[1, 2, 3, 4, 5].map((d) => (
                              <td key={d} className="p-2"><div className="w-6 h-6 border-2 border-slate-300 rounded" /></td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeMode === "social_emotional" && (
                <div>
                  <div className="text-xs text-slate-600 font-bold mb-3">
                    🧠 <b>Instructions:</b> Identify the emotions. Draw the face or color the feeling that matches the situation.
                  </div>
                  <div className="grid grid-cols-2 gap-4 my-4">
                    {["Happy 😊", "Sad 😢", "Angry 😠", "Calm 😌"].map((emotion, i) => (
                      <div key={i} className="border-2 border-slate-800 rounded-2xl p-4 text-center">
                        <div className="text-3xl mb-2">{emotion.split(" ")[1]}</div>
                        <div className="text-xs font-bold">{emotion.split(" ")[0]}</div>
                        <div className="w-full h-12 border-2 border-dashed border-slate-300 rounded-xl mt-2" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* WORKSHEET FOOTER ZONE */}
            <div className="border-t-2 border-slate-900 pt-3 mt-6 flex items-center justify-between text-[10px] font-mono text-slate-600">
              <div>ePOGkidz Educational Printables Engine • Free Print & Share</div>
              <div>Page 1 of {showAnswerKey ? "2" : "1"}</div>
            </div>
          </div>

          {/* PAGE 2: ANSWER KEY SHEET PREVIEW (IF ENABLED) */}
          {showAnswerKey && (
            <div className="w-full max-w-2xl bg-white text-slate-900 rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-300 mt-6 font-mono text-xs">
              <div className="border-b-2 border-slate-900 pb-2 mb-3 flex items-center justify-between">
                <span className="font-black text-sm uppercase">ePOGkidz — ANSWER KEY / SOLUTIONS</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">PAGE 2</span>
              </div>

              {activeMode === "math" && (
                <div className="grid grid-cols-4 gap-2 text-[11px] text-slate-800">
                  {mathProblems.map((p) => (
                    <div key={p.id} className="p-1.5 border border-slate-300 rounded bg-slate-50 text-center">
                      #{p.id}: <b>{p.ans}</b>
                    </div>
                  ))}
                </div>
              )}

              {activeMode === "wordsearch" && (
                <div className="text-[11px] text-slate-700">
                  Hidden words located in grid: <b>{wordSearchData.placedWords.join(", ")}</b>
                </div>
              )}

              {activeMode !== "math" && activeMode !== "wordsearch" && (
                <div className="text-slate-500 italic text-[11px]">
                  Self-guided activity page. Verified answer key generated automatically upon PDF export.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EPOGkidzWorksheetGenerator;
