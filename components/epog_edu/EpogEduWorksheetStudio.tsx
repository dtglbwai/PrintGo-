import React, { useState, useRef } from "react";
import {
  BookOpen, Sparkles, Download, Printer, CheckCircle2,
  Sliders, Palette, Heart, Star, Award, Layers,
  ChevronRight, RefreshCw, Eye, ShieldCheck, Zap,
  Check, Volume2, Play, Eraser, Undo2
} from "lucide-react";
import confetti from "canvas-confetti";

export interface WorksheetItem {
  id: string;
  title: string;
  category: "shapes" | "alphabet" | "math" | "anatomy" | "animals" | "crafts";
  ageGroup: "Ages 2-4 (Level 1)" | "Ages 4-6 (Level 2)" | "Ages 6-9+ (Level 3)";
  levelTier: "easy" | "intermediate" | "advanced";
  description: string;
  learningGoals: string[];
  vocabularyWords: { word: string; phonetic: string; meaning: string }[];
  svgElements: { id: string; name: string; path: string; defaultColor: string }[];
  companionVideoTopic: string;
}

export const EPOG_EDU_WORKSHEETS: WorksheetItem[] = [
  {
    id: "ws-shapes-01",
    title: "Geometric Shapes & Pattern Discovery",
    category: "shapes",
    ageGroup: "Ages 2-4 (Level 1)",
    levelTier: "easy",
    description: "Screen-free calm tracing, coloring, and matching of circles, stars, triangles, and diamonds.",
    learningGoals: ["Visual discrimination", "Fine motor pencil grip", "Shape recognition"],
    vocabularyWords: [
      { word: "Circle", phonetic: "/ˈsɜːr.kəl/", meaning: "A round 2D shape with no corners" },
      { word: "Triangle", phonetic: "/ˈtraɪ.æŋ.ɡəl/", meaning: "A 3-sided polygon with sharp corners" },
      { word: "Star", phonetic: "/stɑːr/", meaning: "A celestial shape with 5 shining points" }
    ],
    svgElements: [
      { id: "shape-circle", name: "Big Circle", path: "M 150 120 m -60, 0 a 60,60 0 1,0 120,0 a 60,60 0 1,0 -120,0", defaultColor: "#fef08a" },
      { id: "shape-star", name: "Magical Star", path: "M 320 80 L 335 120 L 378 120 L 343 145 L 356 186 L 320 160 L 284 186 L 297 145 L 262 120 L 305 120 Z", defaultColor: "#fed7aa" },
      { id: "shape-triangle", name: "Equilateral Triangle", path: "M 150 240 L 210 340 L 90 340 Z", defaultColor: "#bbf7d0" },
      { id: "shape-heart", name: "Loving Heart", path: "M 320 250 C 320 220, 280 220, 280 255 C 280 290, 320 320, 320 340 C 320 320, 360 290, 360 255 C 360 220, 320 220, 320 250 Z", defaultColor: "#fbcfe8" }
    ],
    companionVideoTopic: "ePOG EduPrint Shapes Song & Pronunciation Masterclass"
  },
  {
    id: "ws-anatomy-02",
    title: "Human Body & Internal Organs STEM Map",
    category: "anatomy",
    ageGroup: "Ages 6-9+ (Level 3)",
    levelTier: "advanced",
    description: "Scientific interactive worksheet illustrating the human brain, heart, lungs, and stomach with organ labeling.",
    learningGoals: ["Human biology fundamentals", "STEM organ discovery", "Health and respiration"],
    vocabularyWords: [
      { word: "Brain", phonetic: "/breɪn/", meaning: "The organ inside your head that thinks and controls the body" },
      { word: "Heart", phonetic: "/hɑːrt/", meaning: "A powerful muscle that pumps blood through veins" },
      { word: "Lungs", phonetic: "/lʌŋz/", meaning: "Spongy organs that take in oxygen when breathing" }
    ],
    svgElements: [
      { id: "organ-brain", name: "Cerebral Cortex (Brain)", path: "M 230 110 C 200 90, 160 110, 160 140 C 150 170, 190 190, 210 180 C 230 190, 270 170, 260 140 C 260 110, 220 90, 230 110 Z", defaultColor: "#fbcfe8" },
      { id: "organ-lungs", name: "Respiratory Lungs (Pair)", path: "M 170 210 C 140 210, 130 250, 150 280 C 170 310, 190 280, 190 240 Z M 250 210 C 280 210, 290 250, 270 280 C 250 310, 230 280, 230 240 Z", defaultColor: "#bae6fd" },
      { id: "organ-heart", name: "Cardiac Muscle (Heart)", path: "M 210 240 C 200 225, 185 225, 185 245 C 185 265, 210 285, 210 295 C 210 285, 235 265, 235 245 C 235 225, 220 225, 210 240 Z", defaultColor: "#fca5a5" }
    ],
    companionVideoTopic: "ePOG EduPrint Human Anatomy Tour & Organ Sounds"
  },
  {
    id: "ws-animals-03",
    title: "Safari Wildlife & Habitat Puzzles",
    category: "animals",
    ageGroup: "Ages 4-6 (Level 2)",
    levelTier: "intermediate",
    description: "Explore African savanna animals with dot-to-dot tracking, footprints, and footprint matching.",
    learningGoals: ["Animal kingdom taxonomy", "Ecology & habitats", "Pencil coordination"],
    vocabularyWords: [
      { word: "Elephant", phonetic: "/ˈɛl.ɪ.fənt/", meaning: "The largest land mammal with long ivory tusks and trunk" },
      { word: "Giraffe", phonetic: "/dʒɪˈrɑːf/", meaning: "Tall herbivore with a long neck for reaching canopy leaves" },
      { word: "Lion", phonetic: "/ˈlaɪ.ən/", meaning: "The regal big cat known as the king of the savanna" }
    ],
    svgElements: [
      { id: "animal-lion", name: "Savanna Lion Mane", path: "M 210 140 m -50,0 a 50,50 0 1,0 100,0 a 50,50 0 1,0 -100,0 M 180 130 A 10 10 0 1 1 200 130 M 220 130 A 10 10 0 1 1 240 130 M 210 155 L 205 165 L 215 165 Z", defaultColor: "#fde047" },
      { id: "animal-tree", name: "Acacia Tree Shade", path: "M 205 210 L 215 210 L 215 290 L 205 290 Z M 160 210 Q 210 170 260 210 Z", defaultColor: "#86efac" }
    ],
    companionVideoTopic: "ePOG EduPrint Safari Wildlife Adventure"
  },
  {
    id: "ws-alphabet-04",
    title: "Phonics Alphabet & Letter Lacing Craft",
    category: "alphabet",
    ageGroup: "Ages 2-4 (Level 1)",
    levelTier: "easy",
    description: "Master foundational phonics with uppercase and lowercase bubble letters, cut-out holes, and yarn lacing guides.",
    learningGoals: ["Letter-sound correspondence", "Scissor & thread lacing dexterity", "Early reading"],
    vocabularyWords: [
      { word: "Apple", phonetic: "/ˈæp.əl/", meaning: "Sweet crisp fruit that grows on orchards" },
      { word: "Ball", phonetic: "/bɔːl/", meaning: "Round bouncy toy for kicking and throwing" },
      { word: "Cat", phonetic: "/kæt/", meaning: "Playful whiskered feline pet" }
    ],
    svgElements: [
      { id: "letter-A", name: "Letter A Bubble", path: "M 130 300 L 170 120 L 210 300 L 180 300 L 170 240 L 150 240 L 140 300 Z M 160 180 L 165 210 L 155 210 Z", defaultColor: "#a7f3d0" },
      { id: "letter-apple", name: "Crisp Apple", path: "M 280 200 C 260 170, 240 210, 250 250 C 260 280, 290 280, 300 250 C 310 210, 290 170, 280 200 Z M 280 180 Q 290 160 300 170", defaultColor: "#fca5a5" }
    ],
    companionVideoTopic: "Ola Phonics Alphabet Song & Articulation"
  }
];

interface EpogEduWorksheetStudioProps {
  onSpoolJob?: (jobData: {
    id: string;
    productName: string;
    specs: string;
    qty: number;
    totalAmount: number;
    kioskName?: string;
  }) => void;
  onLaunchCompanionPlayer?: (worksheet: WorksheetItem) => void;
}

export const EpogEduWorksheetStudio: React.FC<EpogEduWorksheetStudioProps> = ({
  onSpoolJob,
  onLaunchCompanionPlayer
}) => {
  // Active worksheet
  const [selectedWs, setSelectedWs] = useState<WorksheetItem>(EPOG_EDU_WORKSHEETS[0]);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");

  // Personalization settings
  const [childName, setChildName] = useState("Aarav Sharma");
  const [gradeClass, setGradeClass] = useState("Kindergarten / UKG");
  const [encouragementMotto, setEncouragementMotto] = useState("Star Explorer 🌟");
  const [printEcoMode, setPrintEcoMode] = useState<"outline_ink_saver" | "full_color">("outline_ink_saver");
  const [paperFormat, setPaperFormat] = useState<"a4" | "a3_mat" | "letter">("a4");
  const [includeAudioQr, setIncludeAudioQr] = useState(true);

  // Live Coloring Canvas state
  const [activeColor, setActiveColor] = useState("#38bdf8");
  const [elementColors, setElementColors] = useState<{ [id: string]: string }>({});
  const [history, setHistory] = useState<{ [id: string]: string }[]>([]);

  // Booklet Compiler state
  const [bookletPages, setBookletPages] = useState<number>(16);
  const [bookletBinding, setBookletBinding] = useState<"saddle_stitch" | "wiro_ring" | "tear_pad">("saddle_stitch");
  const [bookletCopies, setBookletCopies] = useState<number>(1);
  const [showBookletModal, setShowBookletModal] = useState(false);

  // Filtered worksheets
  const filteredWorksheets = EPOG_EDU_WORKSHEETS.filter(ws => {
    if (categoryFilter !== "all" && ws.category !== categoryFilter) return false;
    if (levelFilter !== "all" && ws.levelTier !== levelFilter) return false;
    return true;
  });

  // Handle color fill click on SVG element
  const handleColorFill = (elemId: string) => {
    setHistory(prev => [...prev, elementColors]);
    setElementColors(prev => ({
      ...prev,
      [elemId]: activeColor
    }));
  };

  const handleUndo = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setElementColors(prev);
      setHistory(old => old.slice(0, old.length - 1));
    }
  };

  const handleResetColors = () => {
    setHistory(prev => [...prev, elementColors]);
    setElementColors({});
  };

  // Pricing calculations
  const singleSheetRate = printEcoMode === "outline_ink_saver" ? 3 : 8; // ₹3 B&W outline vs ₹8 full vibrant
  const bookletBaseRate = bookletBinding === "saddle_stitch" ? 85 : bookletBinding === "wiro_ring" ? 140 : 65;
  const bookletTotal = (bookletBaseRate + bookletPages * (printEcoMode === "outline_ink_saver" ? 1.5 : 4)) * bookletCopies;

  // Single sheet direct spool
  const handlePrintSingleWorksheet = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });

    if (onSpoolJob) {
      onSpoolJob({
        id: `OLA-WS-${Math.floor(10000 + Math.random() * 90000)}`,
        productName: `ePOG EduPrint Printable: ${selectedWs.title}`,
        specs: `Personalized for "${childName}", ${paperFormat.toUpperCase()}, ${printEcoMode === "outline_ink_saver" ? "Eco Ink-Saver Outline" : "Full Vibrant Color"}, Audio QR: ${includeAudioQr ? "Yes" : "No"}`,
        qty: 1,
        totalAmount: singleSheetRate
      });
    }
  };

  // Booklet spool
  const handlePrintCurriculumBooklet = () => {
    setShowBookletModal(false);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    if (onSpoolJob) {
      onSpoolJob({
        id: `OLA-BK-${Math.floor(10000 + Math.random() * 90000)}`,
        productName: `ePOG EduPrint ${bookletPages}-Page Activity Workbook`,
        specs: `Student: "${childName}", Binding: ${bookletBinding.toUpperCase()}, ${printEcoMode.toUpperCase()}, 300 GSM Laminated Cover`,
        qty: bookletCopies,
        totalAmount: bookletTotal
      });
    }
  };

  // Color palette swatches
  const PALETTE = [
    "#ef4444", "#f97316", "#f59e0b", "#10b981", "#06b6d4",
    "#3b82f6", "#8b5cf6", "#ec4899", "#78716c", "#0f172a", "#ffffff"
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner: ePOG EduPrint Screen-Free Learning Worksheets & Video Companions */}
      <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#140b2e] via-[#0d0924] to-[#060414] border border-purple-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              EPOG EDUPRINT STANDARDS • SCREEN-FREE INTERACTIVE LEARNING &amp; PRINTABLES
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Educational Printable Worksheets &amp; Companion Pronunciation Studio
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Generate 300 DPI vector worksheets personalized with your child’s name, school, and encouragement badge. Pair every sheet with the <span className="text-purple-300 font-semibold">ePOG EduPrint Interactive Companion Player</span> for British English, American English, and Hindi pronunciation, or bundle into a bound 24-page activity workbook with instant on-spot printing!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowBookletModal(true)}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-purple-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <BookOpen className="w-4 h-4 fill-white" />
              Compile Bound Activity Booklet
            </button>
            {onLaunchCompanionPlayer && (
              <button
                onClick={() => onLaunchCompanionPlayer(selectedWs)}
                className="px-4 py-3 rounded-xl bg-[#1d1242] hover:bg-[#281a5a] border border-purple-500/40 text-purple-200 font-semibold text-sm flex items-center gap-2 transition-colors"
              >
                <Play className="w-4 h-4 text-purple-400 fill-purple-400" />
                Play Companion Audio/Video
              </button>
            )}
          </div>
        </div>

        {/* Feature Badges Matrix */}
        <div className="mt-6 pt-5 border-t border-[#23184d] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-400">
              <Palette className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Interactive Coloring</div>
              <div className="text-[11px] text-gray-400">In-browser SVG paint tool</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Toner-Saver Outline</div>
              <div className="text-[11px] text-gray-400">Saves 70% ink on printout</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Volume2 className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Audio Companion</div>
              <div className="text-[11px] text-gray-400">Phonics &amp; pronunciation</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Star className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Personalized Watermark</div>
              <div className="text-[11px] text-gray-400">Child name &amp; school badge</div>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-[#0e0924] border border-[#23184b]">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-gray-400 font-semibold mr-1">Curriculum:</span>
          {[
            { id: "all", label: "All Topics" },
            { id: "shapes", label: "Shapes & Patterns" },
            { id: "anatomy", label: "STEM Anatomy" },
            { id: "alphabet", label: "Phonics Letters" },
            { id: "animals", label: "Wildlife Animals" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                categoryFilter === tab.id
                  ? "bg-purple-600 text-white shadow-md font-bold"
                  : "bg-[#181138] text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Level Filter */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-gray-400">Tier:</span>
          <select
            value={levelFilter}
            onChange={e => setLevelFilter(e.target.value)}
            className="px-3 py-1.5 bg-[#140d33] border border-[#2d1e5e] rounded-lg text-white focus:outline-none focus:border-purple-400"
          >
            <option value="all">All Difficulty Levels</option>
            <option value="easy">Level 1 (Easy / Ages 2-4)</option>
            <option value="intermediate">Level 2 (Intermediate / Ages 4-6)</option>
            <option value="advanced">Level 3 (Advanced / Ages 6-9+)</option>
          </select>
        </div>
      </div>

      {/* 2-Column Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 4 Columns: Worksheet Selection & Personalization Details */}
        <div className="lg:col-span-4 space-y-5">
          {/* Worksheets Grid List */}
          <div className="p-5 rounded-2xl bg-[#0c0821] border border-[#201547] shadow-xl space-y-3">
            <h3 className="text-xs font-extrabold uppercase text-purple-400 tracking-wider">
              Curated Printables ({filteredWorksheets.length})
            </h3>
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {filteredWorksheets.map(ws => {
                const isSelected = ws.id === selectedWs.id;
                return (
                  <div
                    key={ws.id}
                    onClick={() => {
                      setSelectedWs(ws);
                      setElementColors({});
                    }}
                    className={`p-3 rounded-xl cursor-pointer transition-all border text-left ${
                      isSelected
                        ? "bg-gradient-to-r from-purple-950 to-[#1a1140] border-purple-400 shadow-lg ring-1 ring-purple-400"
                        : "bg-[#100a29] hover:bg-[#160f38] border-[#1d1440]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="px-1.5 py-0.5 rounded bg-purple-900/60 text-purple-300 font-bold">
                        {ws.ageGroup}
                      </span>
                      <span className="text-gray-400 uppercase font-mono">{ws.levelTier}</span>
                    </div>
                    <div className="text-xs font-bold text-white line-clamp-1">{ws.title}</div>
                    <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">{ws.description}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Personalization Engine */}
          <div className="p-5 rounded-2xl bg-[#0c0821] border border-[#201547] shadow-xl space-y-4">
            <h3 className="text-xs font-extrabold uppercase text-purple-400 tracking-wider flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5" />
              Worksheet Personalization
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-gray-400 font-semibold mb-1 block">Child / Student Name</label>
                <input
                  type="text"
                  value={childName}
                  onChange={e => setChildName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#120c30] border border-[#2a1b5c] rounded-xl text-white font-bold focus:outline-none focus:border-purple-400"
                  placeholder="e.g. Aarav Sharma"
                />
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1 block">School / Class / Grade</label>
                <input
                  type="text"
                  value={gradeClass}
                  onChange={e => setGradeClass(e.target.value)}
                  className="w-full px-3 py-2 bg-[#120c30] border border-[#2a1b5c] rounded-xl text-white focus:outline-none focus:border-purple-400"
                  placeholder="e.g. Kindergarten / UKG"
                />
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1 block">Encouragement Motto Badge</label>
                <select
                  value={encouragementMotto}
                  onChange={e => setEncouragementMotto(e.target.value)}
                  className="w-full px-3 py-2 bg-[#120c30] border border-[#2a1b5c] rounded-xl text-white focus:outline-none focus:border-purple-400"
                >
                  <option value="Star Explorer 🌟">Star Explorer 🌟</option>
                  <option value="Curious Thinker 🚀">Curious Thinker 🚀</option>
                  <option value="Creative Artist 🎨">Creative Artist 🎨</option>
                  <option value="Math Champion 🏆">Math Champion 🏆</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1.5 block">Print Toner Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPrintEcoMode("outline_ink_saver")}
                    className={`p-2 rounded-xl border text-center font-bold transition-all ${
                      printEcoMode === "outline_ink_saver"
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                        : "bg-[#100a29] border-[#22164a] text-gray-400"
                    }`}
                  >
                    <div>Eco Line-Art</div>
                    <div className="text-[10px] font-normal text-emerald-400">Saves 70% Toner</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPrintEcoMode("full_color")}
                    className={`p-2 rounded-xl border text-center font-bold transition-all ${
                      printEcoMode === "full_color"
                        ? "bg-purple-500/20 border-purple-400 text-purple-300"
                        : "bg-[#100a29] border-[#22164a] text-gray-400"
                    }`}
                  >
                    <div>Full Vibrant</div>
                    <div className="text-[10px] font-normal text-purple-300">Rich Color Laser</div>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-gray-300">Print Audio QR on Paper:</span>
                <input
                  type="checkbox"
                  checked={includeAudioQr}
                  onChange={e => setIncludeAudioQr(e.target.checked)}
                  className="w-4 h-4 rounded text-purple-500 bg-[#120c30] border-[#2a1b5c]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right 8 Columns: Live Interactive Vector Coloring Canvas & Print Dispatch */}
        <div className="lg:col-span-8 space-y-5">
          {/* Canvas Wrapper */}
          <div className="p-6 rounded-2xl bg-[#0c0821] border border-purple-500/40 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#21164c]">
              <div>
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider font-bold">
                  Vector 300 DPI Rendering
                </span>
                <h3 className="text-base font-extrabold text-white">{selectedWs.title}</h3>
              </div>

              {/* In-Browser Paint Toolbar */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-gray-400 font-semibold mr-1">Paint:</span>
                {PALETTE.map(color => (
                  <button
                    key={color}
                    onClick={() => setActiveColor(color)}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      activeColor === color ? "scale-125 border-white shadow-md ring-2 ring-purple-400" : "border-gray-700 hover:scale-110"
                    }`}
                    title={color}
                  />
                ))}
                <div className="h-5 w-[1px] bg-gray-700 mx-1" />
                <button
                  onClick={handleUndo}
                  className="p-1.5 rounded-lg bg-[#181138] hover:bg-[#23184f] text-gray-300 transition-colors"
                  title="Undo last fill"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleResetColors}
                  className="p-1.5 rounded-lg bg-[#181138] hover:bg-[#23184f] text-gray-300 transition-colors"
                  title="Reset canvas"
                >
                  <Eraser className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Printable Sheet Emulation Preview (A4 ratio) */}
            <div className="p-6 md:p-8 rounded-xl bg-white text-gray-900 shadow-2xl relative border border-gray-300 max-w-xl mx-auto overflow-hidden">
              {/* Worksheet Header */}
              <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-gray-300 mb-4">
                <div className="text-left">
                  <div className="flex items-center gap-1 text-[11px] font-black text-purple-700 uppercase tracking-widest">
                    <Sparkles className="w-3 h-3" />
                    EPOG EDUPRINT • CALM LEARNING SERIES
                  </div>
                  <h4 className="text-sm font-extrabold text-gray-900 leading-tight">
                    {selectedWs.title}
                  </h4>
                  <div className="text-[10px] text-gray-600 font-medium">
                    {selectedWs.ageGroup} • {selectedWs.description}
                  </div>
                </div>

                {includeAudioQr && (
                  <div className="w-12 h-12 bg-gray-100 border border-gray-300 rounded p-1 flex flex-col items-center justify-center text-[7px] text-gray-700 font-mono text-center">
                    <Volume2 className="w-4 h-4 text-purple-600 mb-0.5" />
                    <span>AUDIO QR</span>
                  </div>
                )}
              </div>

              {/* Personalized Student Info Bar */}
              <div className="flex items-center justify-between px-3 py-1.5 rounded bg-purple-50 border border-purple-200 text-[10px] font-semibold text-gray-700 mb-4">
                <span>Student: <strong className="text-purple-900">{childName || "Young Scholar"}</strong></span>
                <span>Class: <strong className="text-gray-900">{gradeClass || "Preschool"}</strong></span>
                <span className="px-1.5 py-0.5 rounded-full bg-purple-200 text-purple-800 text-[9px] font-bold">
                  {encouragementMotto}
                </span>
              </div>

              {/* Interactive SVG Coloring Artwork */}
              <div className="relative bg-gray-50/60 rounded-lg p-4 border border-gray-200 flex items-center justify-center min-h-[300px]">
                <svg
                  viewBox="0 0 450 380"
                  className="w-full h-auto max-h-[320px] select-none cursor-pointer"
                >
                  {selectedWs.svgElements.map(elem => {
                    const fillColor =
                      printEcoMode === "outline_ink_saver"
                        ? elementColors[elem.id] || "transparent"
                        : elementColors[elem.id] || elem.defaultColor;

                    return (
                      <path
                        key={elem.id}
                        id={elem.id}
                        d={elem.path}
                        fill={fillColor}
                        stroke="#1e1b4b"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        onClick={() => handleColorFill(elem.id)}
                        className="transition-colors hover:opacity-80"
                      />
                    );
                  })}
                </svg>

                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-[9px] font-mono pointer-events-none backdrop-blur-sm">
                  Tap any shape to paint
                </div>
              </div>

              {/* Key Vocabulary Bar */}
              <div className="mt-4 pt-3 border-t border-gray-200 grid grid-cols-3 gap-2 text-left">
                {selectedWs.vocabularyWords.map(v => (
                  <div key={v.word} className="p-1.5 rounded bg-gray-50 border border-gray-200">
                    <div className="text-[11px] font-bold text-gray-900">{v.word}</div>
                    <div className="text-[9px] font-mono text-purple-700">{v.phonetic}</div>
                    <div className="text-[8px] text-gray-600 line-clamp-1">{v.meaning}</div>
                  </div>
                ))}
              </div>

              {/* Footer Copyright */}
              <div className="mt-3 pt-2 border-t border-dashed border-gray-300 flex items-center justify-between text-[8px] text-gray-500 font-mono">
                <span>© ePOG EduPrint Learning Systems • Screen-Free Activity Sheet</span>
                <span>Print-Ready 300 DPI Vector Impose</span>
              </div>
            </div>

            {/* Print & Spool Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#201547]">
              <div className="text-xs text-gray-300 text-left">
                <span>Single Sheet Rate: </span>
                <span className="font-extrabold text-white text-sm">₹{singleSheetRate}.00</span>
                <span className="text-gray-400 text-[11px] ml-1">
                  ({printEcoMode === "outline_ink_saver" ? "B&W Outline" : "Vibrant Laser Color"})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintSingleWorksheet}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 transition-all"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print On-Spot (₹{singleSheetRate})
                </button>
                {onLaunchCompanionPlayer && (
                  <button
                    type="button"
                    onClick={() => onLaunchCompanionPlayer(selectedWs)}
                    className="px-4 py-2.5 rounded-xl bg-[#19113d] hover:bg-[#251959] border border-purple-500/40 text-purple-300 font-semibold text-xs flex items-center gap-1.5"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-purple-400" />
                    Pronunciation Audio
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bound Curriculum Activity Workbook Compiler Modal */}
      {showBookletModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0e0924] border border-purple-500/50 rounded-3xl max-w-lg w-full p-6 md:p-8 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-[#241752]">
              <div>
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  ePOG EduPrint Curriculum Compiler
                </span>
                <h3 className="text-lg font-black text-white mt-0.5">
                  Bound Activity Workbook Imposition
                </h3>
              </div>
              <button
                onClick={() => setShowBookletModal(false)}
                className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 hover:text-white flex items-center justify-center text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300">
              Collate multiple personalized worksheets into an official <strong className="text-purple-300">Calm Learning Activity Booklet</strong> for student home practice or preschool classroom distribution.
            </p>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="text-gray-400 font-semibold mb-1 block">Workbook Page Count</label>
                <div className="grid grid-cols-3 gap-2">
                  {[16, 24, 32].map(pages => (
                    <button
                      key={pages}
                      onClick={() => setBookletPages(pages)}
                      className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                        bookletPages === pages
                          ? "bg-purple-600 text-white border-purple-400 shadow"
                          : "bg-[#140e33] border-[#251854] text-gray-400"
                      }`}
                    >
                      <div>{pages} Pages</div>
                      <div className="text-[10px] font-normal text-purple-300">{pages / 4} Sheets Folded</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1 block">Binding Technique</label>
                <select
                  value={bookletBinding}
                  onChange={e => setBookletBinding(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#140e33] border border-[#271959] rounded-xl text-white font-semibold focus:outline-none focus:border-purple-400"
                >
                  <option value="saddle_stitch">Saddle-Stitch Center Staples (Magazine Style)</option>
                  <option value="wiro_ring">Twin-Loop Metal Wiro Spiral (Lay-Flat Desktop)</option>
                  <option value="tear_pad">Tear-Off Activity Pad with Heavy Chipboard Backing</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 font-semibold mb-1 block">Cover Paper</label>
                  <div className="p-2 rounded-xl bg-[#140e33] border border-[#271959] text-gray-200">
                    300 GSM Art Card (Laminated)
                  </div>
                </div>
                <div>
                  <label className="text-gray-400 font-semibold mb-1 block">Copies</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={bookletCopies}
                    onChange={e => setBookletCopies(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 bg-[#140e33] border border-[#271959] rounded-xl text-white text-center font-bold focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              {/* Price Calculation */}
              <div className="p-3.5 rounded-xl bg-[#080517] border border-[#1f1445] flex items-center justify-between">
                <div>
                  <span className="text-gray-400 block text-[11px]">Total Calculated Workbook Price:</span>
                  <span className="text-base font-extrabold text-purple-300">₹{bookletTotal.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={handlePrintCurriculumBooklet}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Spool to Production
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
