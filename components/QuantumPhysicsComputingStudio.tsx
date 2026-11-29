import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Atom, Cpu, Play, RotateCcw, Sparkles, Check, Copy, Download,
  Sliders, ShieldCheck, ShieldAlert, Zap, Info, HelpCircle, ChevronRight,
  Eye, RefreshCw, BarChart3, Layers, Lock, Unlock, Radio, Award
} from "lucide-react";
import confetti from "canvas-confetti";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

// ---------------------------------------------------------------------------
// Complex Number Helper for Quantum Statevector Simulation
// ---------------------------------------------------------------------------
interface Complex {
  r: number; // Real part
  i: number; // Imaginary part
}

const cAdd = (a: Complex, b: Complex): Complex => ({ r: a.r + b.r, i: a.i + b.i });
const cSub = (a: Complex, b: Complex): Complex => ({ r: a.r - b.r, i: a.i - b.i });
const cMul = (a: Complex, b: Complex): Complex => ({
  r: a.r * b.r - a.i * b.i,
  i: a.r * b.i + a.i * b.r,
});
const cScale = (a: Complex, s: number): Complex => ({ r: a.r * s, i: a.i * s });
const cMag2 = (a: Complex): number => a.r * a.r + a.i * a.i;
const cMag = (a: Complex): number => Math.sqrt(cMag2(a));
const cPhase = (a: Complex): number => Math.atan2(a.i, a.r);

// Standard Quantum Gate Types
export type QuantumGateType =
  | "H" // Hadamard (Superposition)
  | "X" // Pauli-X (NOT / Bit flip)
  | "Y" // Pauli-Y (Bit + Phase flip)
  | "Z" // Pauli-Z (Phase flip)
  | "S" // S gate (Phase pi/2)
  | "T" // T gate (Phase pi/4)
  | "RX" // Rotation X(theta)
  | "RY" // Rotation Y(theta)
  | "RZ" // Rotation Z(theta)
  | "CX" // CNOT (Controlled-NOT)
  | "CZ" // Controlled-Z
  | "SWAP" // SWAP two qubits
  | "M"; // Measurement

export interface CircuitGate {
  id: string;
  type: QuantumGateType;
  qubit: number; // Target qubit (0 to numQubits - 1)
  controlQubit?: number; // Control qubit for two-qubit gates
  step: number; // Time slice (0 to maxSteps - 1)
  theta?: number; // Rotation angle in radians
}

export interface Props {
  currentLang?: string;
  onClose?: () => void;
}

export const QuantumPhysicsComputingStudio: React.FC<Props> = ({
  currentLang = "en",
  onClose,
}) => {
  // Navigation & Subsystems
  const [activeTab, setActiveTab] = useState<
    "circuit_composer" | "bloch_sphere" | "qkd_cryptography" | "bell_entanglement" | "physics_lab"
  >("circuit_composer");

  // Quantum Circuit Parameters
  const [numQubits, setNumQubits] = useState<number>(3);
  const maxSteps = 8;
  const [circuit, setCircuit] = useState<CircuitGate[]>([
    { id: "g1", type: "H", qubit: 0, step: 0 },
    { id: "g2", type: "CX", qubit: 1, controlQubit: 0, step: 1 },
    { id: "g3", type: "M", qubit: 0, step: 2 },
    { id: "g4", type: "M", qubit: 1, step: 2 },
  ]);

  // Selected Gate for Palette Placement
  const [selectedPaletteGate, setSelectedPaletteGate] = useState<QuantumGateType>("H");
  const [activeRotationAngle, setActiveRotationAngle] = useState<number>(Math.PI / 4);

  // Simulation Results
  const [shots, setShots] = useState<number>(1024);
  const [measurementCounts, setMeasurementCounts] = useState<Record<string, number>>({});
  const [isRunningSim, setIsRunningSim] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 3D Bloch Sphere View Options
  const [blochQubit, setBlochQubit] = useState<number>(0);
  const [blochRotX, setBlochRotX] = useState<number>(20);
  const [blochRotY, setBlochRotY] = useState<number>(-35);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // QKD BB84 Cryptography State
  const [qkdNumBits, setQkdNumBits] = useState<number>(16);
  const [qkdEvePresent, setQkdEvePresent] = useState<boolean>(false);
  const [qkdResults, setQkdResults] = useState<any>(null);

  // Physics Lab Parameters
  const [barrierHeight, setBarrierHeight] = useState<number>(5.0); // eV
  const [particleEnergy, setParticleEnergy] = useState<number>(3.5); // eV
  const [barrierWidth, setBarrierWidth] = useState<number>(1.0); // nm

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // ---------------------------------------------------------------------------
  // 1. Quantum Statevector Simulator Engine
  // ---------------------------------------------------------------------------
  const stateVector = useMemo(() => {
    const dim = 1 << numQubits;
    // Initial ground state |0...0> = [1, 0, 0, ...]
    let state: Complex[] = Array.from({ length: dim }, (_, i) => ({
      r: i === 0 ? 1 : 0,
      i: 0,
    }));

    // Sort gates by time step
    const sorted = [...circuit]
      .filter((g) => g.qubit < numQubits && (g.controlQubit === undefined || g.controlQubit < numQubits))
      .sort((a, b) => a.step - b.step);

    for (const gate of sorted) {
      if (gate.type === "M") continue; // Measurement handled in shot sampling

      const nextState: Complex[] = Array.from({ length: dim }, () => ({ r: 0, i: 0 }));
      const targetBit = 1 << (numQubits - 1 - gate.qubit);

      if (gate.type === "CX" && gate.controlQubit !== undefined) {
        const controlBit = 1 << (numQubits - 1 - gate.controlQubit);
        for (let i = 0; i < dim; i++) {
          if ((i & controlBit) !== 0) {
            // Control is 1, flip target bit
            const flipped = i ^ targetBit;
            nextState[flipped] = state[i];
          } else {
            // Control is 0, leave unchanged
            nextState[i] = state[i];
          }
        }
      } else if (gate.type === "CZ" && gate.controlQubit !== undefined) {
        const controlBit = 1 << (numQubits - 1 - gate.controlQubit);
        for (let i = 0; i < dim; i++) {
          if ((i & controlBit) !== 0 && (i & targetBit) !== 0) {
            // Both are 1: Phase flip (-1)
            nextState[i] = cScale(state[i], -1);
          } else {
            nextState[i] = state[i];
          }
        }
      } else if (gate.type === "SWAP" && gate.controlQubit !== undefined) {
        const otherBit = 1 << (numQubits - 1 - gate.controlQubit);
        for (let i = 0; i < dim; i++) {
          const b1 = (i & targetBit) !== 0;
          const b2 = (i & otherBit) !== 0;
          if (b1 !== b2) {
            const swapped = i ^ targetBit ^ otherBit;
            nextState[swapped] = state[i];
          } else {
            nextState[i] = state[i];
          }
        }
      } else {
        // Single Qubit Unitary Gates
        const invSqrt2 = 1 / Math.SQRT2;
        for (let i = 0; i < dim; i++) {
          if ((i & targetBit) === 0) {
            const i0 = i;
            const i1 = i | targetBit;
            const v0 = state[i0];
            const v1 = state[i1];

            switch (gate.type) {
              case "H": // Hadamard
                nextState[i0] = cScale(cAdd(v0, v1), invSqrt2);
                nextState[i1] = cScale(cSub(v0, v1), invSqrt2);
                break;
              case "X": // NOT
                nextState[i0] = v1;
                nextState[i1] = v0;
                break;
              case "Y": // Y = [0 -i; i 0]
                nextState[i0] = { r: v1.i, i: -v1.r };
                nextState[i1] = { r: -v0.i, i: v0.r };
                break;
              case "Z": // Z = [1 0; 0 -1]
                nextState[i0] = v0;
                nextState[i1] = cScale(v1, -1);
                break;
              case "S": // S = [1 0; 0 i]
                nextState[i0] = v0;
                nextState[i1] = { r: -v1.i, i: v1.r };
                break;
              case "T": // T = [1 0; 0 e^(i*pi/4)]
                nextState[i0] = v0;
                nextState[i1] = cMul(v1, { r: invSqrt2, i: invSqrt2 });
                break;
              case "RX": {
                const halfAngle = (gate.theta ?? Math.PI / 4) / 2;
                const cosHalf = Math.cos(halfAngle);
                const sinHalf = Math.sin(halfAngle);
                nextState[i0] = cSub(cScale(v0, cosHalf), { r: -sinHalf * v1.i, i: sinHalf * v1.r });
                nextState[i1] = cSub(cScale(v1, cosHalf), { r: -sinHalf * v0.i, i: sinHalf * v0.r });
                break;
              }
              case "RZ": {
                const halfAngle = (gate.theta ?? Math.PI / 4) / 2;
                nextState[i0] = cMul(v0, { r: Math.cos(-halfAngle), i: Math.sin(-halfAngle) });
                nextState[i1] = cMul(v1, { r: Math.cos(halfAngle), i: Math.sin(halfAngle) });
                break;
              }
              default:
                nextState[i0] = v0;
                nextState[i1] = v1;
            }
          }
        }
      }
      state = nextState;
    }
    return state;
  }, [circuit, numQubits]);

  // Run Monte Carlo Measurement Sampling
  const runSimulation = () => {
    setIsRunningSim(true);
    setTimeout(() => {
      const dim = 1 << numQubits;
      const probabilities = stateVector.map(cMag2);

      // Cumulative distribution
      const cumProb: number[] = [];
      let sum = 0;
      for (const p of probabilities) {
        sum += p;
        cumProb.push(sum);
      }

      const counts: Record<string, number> = {};
      for (let s = 0; s < shots; s++) {
        const r = Math.random();
        let idx = 0;
        while (idx < dim - 1 && r > cumProb[idx]) {
          idx++;
        }
        const bitstring = idx.toString(2).padStart(numQubits, "0");
        counts[bitstring] = (counts[bitstring] || 0) + 1;
      }

      setMeasurementCounts(counts);
      setIsRunningSim(false);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
      playIndianLanguageVoiceAnnouncement(
        `Quantum circuit simulation executed with ${shots} shots across ${numQubits} qubits.`,
        currentLang.slice(0, 2)
      );
      showToast(`✓ Quantum Circuit Executed (${shots} Shots)!`);
    }, 400);
  };

  // Run on first load
  useEffect(() => {
    runSimulation();
  }, [numQubits]);

  // ---------------------------------------------------------------------------
  // 2. Interactive 3D Bloch Sphere Vector Canvas
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const radius = 110;

    // Calculate density matrix reduction for single blochQubit
    // Compute Bloch coordinates (x, y, z) = (Tr(rho X), Tr(rho Y), Tr(rho Z))
    let px = 0, py = 0, pz = 0;
    const dim = 1 << numQubits;
    const targetBit = 1 << (numQubits - 1 - blochQubit);

    for (let i = 0; i < dim; i++) {
      if ((i & targetBit) === 0) {
        const i0 = i;
        const i1 = i | targetBit;
        const a = stateVector[i0];
        const b = stateVector[i1];

        // rho_00 = |a|^2, rho_11 = |b|^2
        // z = rho_00 - rho_11
        pz += cMag2(a) - cMag2(b);
        // x = 2 Re(a* b)
        px += 2 * (a.r * b.r + a.i * b.i);
        // y = 2 Im(a* b)
        py += 2 * (a.r * b.i - a.i * b.r);
      }
    }

    // Clamp coordinates to unit sphere
    const norm = Math.sqrt(px * px + py * py + pz * pz);
    if (norm > 1.001) {
      px /= norm;
      py /= norm;
      pz /= norm;
    }

    // 3D Rotation Projection
    const radX = (blochRotX * Math.PI) / 180;
    const radY = (blochRotY * Math.PI) / 180;

    const project = (x3: number, y3: number, z3: number) => {
      // Rotate around Y
      const xRotY = x3 * Math.cos(radY) + z3 * Math.sin(radY);
      const zRotY = -x3 * Math.sin(radY) + z3 * Math.cos(radY);
      // Rotate around X
      const yRotX = y3 * Math.cos(radX) - zRotY * Math.sin(radX);
      const zRotX = y3 * Math.sin(radX) + zRotY * Math.cos(radX);
      return {
        x: cx + xRotY * radius,
        y: cy - yRotX * radius,
        depth: zRotX,
      };
    };

    // Draw Bloch Sphere Outer Glow
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.1);
    grad.addColorStop(0, "rgba(34, 211, 238, 0.15)");
    grad.addColorStop(0.8, "rgba(14, 165, 233, 0.05)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.1, 0, Math.PI * 2);
    ctx.fill();

    // Draw Latitude & Longitude Circles
    ctx.strokeStyle = "rgba(71, 85, 105, 0.5)";
    ctx.lineWidth = 1;

    // Equator circle (z = 0)
    ctx.beginPath();
    for (let angle = 0; angle <= Math.PI * 2; angle += 0.1) {
      const pt = project(Math.cos(angle), Math.sin(angle), 0);
      if (angle === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    // Prime meridian circle (x = 0)
    ctx.beginPath();
    for (let angle = 0; angle <= Math.PI * 2; angle += 0.1) {
      const pt = project(0, Math.cos(angle), Math.sin(angle));
      if (angle === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    // Coordinate Axes (X in red, Y in green, Z in blue)
    const pCenter = project(0, 0, 0);

    // Z-axis (North Pole |0>, South Pole |1>)
    const pZPos = project(0, 0, 1.25);
    const pZNeg = project(0, 0, -1.25);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pZNeg.x, pZNeg.y);
    ctx.lineTo(pZPos.x, pZPos.y);
    ctx.stroke();

    // X-axis (|+> and |->)
    const pXPos = project(1.25, 0, 0);
    const pXNeg = project(-1.25, 0, 0);
    ctx.strokeStyle = "#f43f5e";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pXNeg.x, pXNeg.y);
    ctx.lineTo(pXPos.x, pXPos.y);
    ctx.stroke();

    // Y-axis (|+i> and |-i>)
    const pYPos = project(0, 1.25, 0);
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pCenter.x, pCenter.y);
    ctx.lineTo(pYPos.x, pYPos.y);
    ctx.stroke();

    // Labels for Quantum Poles
    ctx.font = "bold 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("|0⟩ (Z+)", pZPos.x + 5, pZPos.y - 4);
    ctx.fillText("|1⟩ (Z-)", pZNeg.x + 5, pZNeg.y + 12);
    ctx.fillStyle = "#f43f5e";
    ctx.fillText("|+⟩ (X)", pXPos.x + 5, pXPos.y);
    ctx.fillStyle = "#10b981";
    ctx.fillText("|+i⟩ (Y)", pYPos.x + 5, pYPos.y);

    // State Vector Arrow (Gold / Amber Ray)
    const pState = project(px, py, pz);
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(pCenter.x, pCenter.y);
    ctx.lineTo(pState.x, pState.y);
    ctx.stroke();

    // Arrowhead point
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(pState.x, pState.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [blochQubit, blochRotX, blochRotY, stateVector, numQubits]);

  // ---------------------------------------------------------------------------
  // 3. QKD BB84 Quantum Key Distribution Simulation
  // ---------------------------------------------------------------------------
  const runBB84Simulation = () => {
    // 1. Alice creates random bitstring and random bases (0: +, 1: x)
    const aliceBits: number[] = [];
    const aliceBases: ("+" | "x")[] = [];
    for (let i = 0; i < qkdNumBits; i++) {
      aliceBits.push(Math.random() > 0.5 ? 1 : 0);
      aliceBases.push(Math.random() > 0.5 ? "+" : "x");
    }

    // 2. If Eve is present, she intercepts and measures in random bases
    const eveBases: ("+" | "x")[] = [];
    const eveBits: number[] = [];
    let transmittedBits = [...aliceBits];

    if (qkdEvePresent) {
      for (let i = 0; i < qkdNumBits; i++) {
        const eBase = Math.random() > 0.5 ? "+" : "x";
        eveBases.push(eBase);
        // If Eve picks wrong basis, photon collapses randomly!
        if (eBase !== aliceBases[i]) {
          transmittedBits[i] = Math.random() > 0.5 ? 1 : 0;
        }
        eveBits.push(transmittedBits[i]);
      }
    }

    // 3. Bob measures in random bases
    const bobBases: ("+" | "x")[] = [];
    const bobBits: number[] = [];
    for (let i = 0; i < qkdNumBits; i++) {
      const bBase = Math.random() > 0.5 ? "+" : "x";
      bobBases.push(bBase);
      if (bBase === aliceBases[i]) {
        bobBits.push(transmittedBits[i]);
      } else {
        bobBits.push(Math.random() > 0.5 ? 1 : 0);
      }
    }

    // 4. Sifted Key matching (where Alice & Bob bases match)
    const siftedAlice: number[] = [];
    const siftedBob: number[] = [];
    let errors = 0;

    for (let i = 0; i < qkdNumBits; i++) {
      if (aliceBases[i] === bobBases[i]) {
        siftedAlice.push(aliceBits[i]);
        siftedBob.push(bobBits[i]);
        if (aliceBits[i] !== bobBits[i]) {
          errors++;
        }
      }
    }

    const qber = siftedAlice.length > 0 ? (errors / siftedAlice.length) * 100 : 0;
    const isSecure = qber < 11.0; // Standard BB84 threshold

    setQkdResults({
      aliceBits,
      aliceBases,
      bobBases,
      bobBits,
      siftedAlice,
      siftedBob,
      qber: qber.toFixed(1),
      isSecure,
      keyHex: siftedAlice.join(""),
    });

    if (isSecure) {
      showToast("✓ Quantum Key Established Securely (QBER < 11%)");
    } else {
      showToast("🚨 Eavesdropper Detected! Quantum Bit Error Rate High!");
    }
  };

  useEffect(() => {
    runBB84Simulation();
  }, [qkdNumBits, qkdEvePresent]);

  // ---------------------------------------------------------------------------
  // 4. Quantum Preset Circuit Loaders
  // ---------------------------------------------------------------------------
  const loadPreset = (presetName: string) => {
    if (presetName === "bell") {
      setNumQubits(2);
      setCircuit([
        { id: "p1", type: "H", qubit: 0, step: 0 },
        { id: "p2", type: "CX", qubit: 1, controlQubit: 0, step: 1 },
        { id: "p3", type: "M", qubit: 0, step: 2 },
        { id: "p4", type: "M", qubit: 1, step: 2 },
      ]);
      showToast("Loaded Bell State Entanglement (|Φ⁺⟩ = (|00⟩ + |11⟩)/√2)");
    } else if (presetName === "ghz") {
      setNumQubits(3);
      setCircuit([
        { id: "p1", type: "H", qubit: 0, step: 0 },
        { id: "p2", type: "CX", qubit: 1, controlQubit: 0, step: 1 },
        { id: "p3", type: "CX", qubit: 2, controlQubit: 1, step: 2 },
        { id: "p4", type: "M", qubit: 0, step: 3 },
        { id: "p5", type: "M", qubit: 1, step: 3 },
        { id: "p6", type: "M", qubit: 2, step: 3 },
      ]);
      showToast("Loaded 3-Qubit GHZ State (|000⟩ + |111⟩)/√2");
    } else if (presetName === "grover") {
      setNumQubits(2);
      setCircuit([
        // Initialization in uniform superposition
        { id: "p1", type: "H", qubit: 0, step: 0 },
        { id: "p2", type: "H", qubit: 1, step: 0 },
        // Oracle for |11> (Controlled-Z)
        { id: "p3", type: "CZ", qubit: 1, controlQubit: 0, step: 1 },
        // Diffusion Operator (H -> X -> CZ -> X -> H)
        { id: "p4", type: "H", qubit: 0, step: 2 },
        { id: "p5", type: "H", qubit: 1, step: 2 },
        { id: "p6", type: "X", qubit: 0, step: 3 },
        { id: "p7", type: "X", qubit: 1, step: 3 },
        { id: "p8", type: "CZ", qubit: 1, controlQubit: 0, step: 4 },
        { id: "p9", type: "X", qubit: 0, step: 5 },
        { id: "p10", type: "X", qubit: 1, step: 5 },
        { id: "p11", type: "H", qubit: 0, step: 6 },
        { id: "p12", type: "H", qubit: 1, step: 6 },
      ]);
      showToast("Loaded Grover's 2-Qubit Search Algorithm (Target: |11⟩)");
    } else if (presetName === "teleportation") {
      setNumQubits(3);
      setCircuit([
        // State prep on Q0
        { id: "p1", type: "RY", qubit: 0, step: 0, theta: Math.PI / 3 },
        // Entangle Q1 and Q2
        { id: "p2", type: "H", qubit: 1, step: 1 },
        { id: "p3", type: "CX", qubit: 2, controlQubit: 1, step: 2 },
        // Bell measurement on Q0 and Q1
        { id: "p4", type: "CX", qubit: 1, controlQubit: 0, step: 3 },
        { id: "p5", type: "H", qubit: 0, step: 4 },
        // Conditional correction on Q2
        { id: "p6", type: "CX", qubit: 2, controlQubit: 1, step: 5 },
        { id: "p7", type: "CZ", qubit: 2, controlQubit: 0, step: 6 },
      ]);
      showToast("Loaded Quantum Teleportation Protocol");
    }
  };

  // Add/remove gate at (qubit, step)
  const handleCellClick = (q: number, s: number) => {
    // Check if cell has existing gate
    const existingIdx = circuit.findIndex((g) => g.qubit === q && g.step === s);
    if (existingIdx >= 0) {
      setCircuit((prev) => prev.filter((_, idx) => idx !== existingIdx));
      return;
    }

    const newGate: CircuitGate = {
      id: `g_${Date.now()}_${Math.random()}`,
      type: selectedPaletteGate,
      qubit: q,
      step: s,
    };

    if (selectedPaletteGate === "CX" || selectedPaletteGate === "CZ" || selectedPaletteGate === "SWAP") {
      // Connect to adjacent qubit as control
      newGate.controlQubit = q === 0 ? 1 : q - 1;
    }
    if (selectedPaletteGate === "RX" || selectedPaletteGate === "RY" || selectedPaletteGate === "RZ") {
      newGate.theta = activeRotationAngle;
    }

    setCircuit((prev) => [...prev, newGate]);
  };

  return (
    <div className="w-full bg-[#080b1e] border border-[#232d5c] rounded-3xl p-4 sm:p-7 shadow-2xl space-y-6 font-sans relative overflow-hidden text-slate-100">
      {/* Background Quantum Atmospheric Glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#0f1738] border border-cyan-400 text-cyan-200 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Sparkles size={14} className="text-cyan-400 animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. MASTER HEADER                                                          */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1f2854] relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 flex items-center justify-center text-slate-950 font-black shadow-xl shadow-cyan-500/20 border border-white/20">
              <Atom size={28} className="animate-spin text-white" style={{ animationDuration: "12s" }} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Quantum Physics Computing Studio & Simulator
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  STATEVECTOR & BLOCH 3D
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  BB84 QUANTUM QKD
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Full quantum computing workbench: multi-qubit visual circuit composer, unitary matrix statevector engine, 3D Bloch sphere vector, Bell entanglement, Grover search, and BB84 quantum cryptography.
              </p>
            </div>
          </div>
        </div>

        {/* Global Action Bar */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={runSimulation}
            disabled={isRunningSim}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95"
          >
            <Play size={14} className={isRunningSim ? "animate-spin" : ""} />
            <span>Run {shots} Shots</span>
          </button>

          <button
            onClick={() => {
              setCircuit([]);
              setMeasurementCounts({});
              showToast("Cleared Quantum Circuit Canvas");
            }}
            className="px-3 py-2 rounded-xl bg-[#141d44] hover:bg-[#1f2a63] border border-[#2a3875] text-gray-300 hover:text-white font-bold text-xs flex items-center gap-1.5"
          >
            <RotateCcw size={13} />
            <span>Clear</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#141b3d] hover:bg-[#1f2858] border border-[#232d5c] text-gray-300 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-SYSTEM NAVIGATION TABS                                             */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {[
          { id: "circuit_composer", label: "🎛️ Quantum Circuit Composer", icon: Cpu },
          { id: "bloch_sphere", label: "🌐 3D Bloch Sphere Visualizer", icon: Atom },
          { id: "qkd_cryptography", label: "🛡️ BB84 Quantum Cryptography", icon: ShieldCheck },
          { id: "bell_entanglement", label: "🔗 Bell State & Entanglement", icon: Radio },
          { id: "physics_lab", label: "🔬 Quantum Tunneling & Physics Lab", icon: Sparkles },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-lg shadow-cyan-500/20"
                  : "bg-[#0b102b] border border-[#1e2752] text-gray-400 hover:text-white hover:border-gray-500"
              }`}
            >
              <TabIcon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 3. TAB 1: QUANTUM CIRCUIT COMPOSER & HISTOGRAM WORKBENCH                  */}
      {/* ========================================================================= */}
      {activeTab === "circuit_composer" && (
        <div className="space-y-5 animate-fadeIn">
          {/* Top Controls: Preset Algorithms & Qubit Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0b102b] p-3 rounded-2xl border border-[#232d5c]">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="font-mono text-gray-400 font-bold">Algorithms:</span>
              <button
                onClick={() => loadPreset("bell")}
                className="px-2.5 py-1 rounded-lg bg-[#141f4d] hover:bg-[#1d2c6e] border border-[#283b7a] text-cyan-300 font-bold text-[11px]"
              >
                Bell State EPR
              </button>
              <button
                onClick={() => loadPreset("ghz")}
                className="px-2.5 py-1 rounded-lg bg-[#141f4d] hover:bg-[#1d2c6e] border border-[#283b7a] text-cyan-300 font-bold text-[11px]"
              >
                3-Qubit GHZ
              </button>
              <button
                onClick={() => loadPreset("grover")}
                className="px-2.5 py-1 rounded-lg bg-[#141f4d] hover:bg-[#1d2c6e] border border-[#283b7a] text-amber-300 font-bold text-[11px]"
              >
                Grover Search
              </button>
              <button
                onClick={() => loadPreset("teleportation")}
                className="px-2.5 py-1 rounded-lg bg-[#141f4d] hover:bg-[#1d2c6e] border border-[#283b7a] text-purple-300 font-bold text-[11px]"
              >
                Teleportation
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-gray-400 font-bold">Register:</span>
                {[1, 2, 3, 4, 5].map((q) => (
                  <button
                    key={q}
                    onClick={() => setNumQubits(q)}
                    className={`px-2 py-0.5 rounded-lg font-black transition-all ${
                      numQubits === q
                        ? "bg-cyan-400 text-slate-950 shadow-md"
                        : "bg-[#141d44] text-gray-400 hover:text-white"
                    }`}
                  >
                    {q}Q
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Gate Palette Bar */}
          <div className="bg-[#0b102b] p-3 rounded-2xl border border-[#232d5c] space-y-2">
            <div className="text-[11px] font-mono text-gray-400 font-bold uppercase flex items-center justify-between">
              <span>Select Gate to Place on Grid (Click Wire Below to Add / Remove):</span>
              <span className="text-cyan-400">Current Tool: [{selectedPaletteGate}]</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
              {[
                { type: "H", label: "H", name: "Hadamard (Superposition)", color: "from-blue-600 to-cyan-500" },
                { type: "X", label: "X", name: "Pauli-X (NOT)", color: "from-rose-600 to-red-500" },
                { type: "Y", label: "Y", name: "Pauli-Y", color: "from-emerald-600 to-teal-500" },
                { type: "Z", label: "Z", name: "Pauli-Z (Phase Flip)", color: "from-indigo-600 to-blue-500" },
                { type: "S", label: "S", name: "Phase (π/2)", color: "from-amber-600 to-yellow-500" },
                { type: "T", label: "T", name: "Phase (π/4)", color: "from-orange-600 to-amber-500" },
                { type: "RX", label: "Rx", name: "Rotation X(θ)", color: "from-pink-600 to-rose-500" },
                { type: "RY", label: "Ry", name: "Rotation Y(θ)", color: "from-teal-600 to-emerald-500" },
                { type: "RZ", label: "Rz", name: "Rotation Z(θ)", color: "from-purple-600 to-indigo-500" },
                { type: "CX", label: "CX", name: "CNOT Entangle", color: "from-fuchsia-600 to-purple-600" },
                { type: "CZ", label: "CZ", name: "Controlled-Z", color: "from-violet-600 to-purple-500" },
                { type: "SWAP", label: "⤭", name: "SWAP Qubits", color: "from-sky-600 to-cyan-500" },
                { type: "M", label: "⟨M⟩", name: "Measurement", color: "from-slate-700 to-zinc-600" },
              ].map((g) => {
                const isSelected = selectedPaletteGate === g.type;
                return (
                  <button
                    key={g.type}
                    onClick={() => setSelectedPaletteGate(g.type as QuantumGateType)}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs font-black transition-all flex items-center gap-1.5 shrink-0 ${
                      isSelected
                        ? "bg-cyan-400 text-slate-950 scale-105 shadow-md shadow-cyan-500/30"
                        : "bg-[#121c45] text-gray-300 hover:text-white border border-[#23316e]"
                    }`}
                    title={g.name}
                  >
                    <span>{g.label}</span>
                    <span className="text-[10px] opacity-80 hidden sm:inline">{g.type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Quantum Circuit Wire Grid */}
          <div className="bg-[#050818] border-2 border-[#1f2854] rounded-3xl p-5 overflow-x-auto shadow-2xl">
            <div className="min-w-[640px] space-y-4">
              {Array.from({ length: numQubits }).map((_, qIdx) => (
                <div key={qIdx} className="flex items-center gap-3">
                  {/* Qubit Label */}
                  <div className="w-16 shrink-0 flex items-center justify-between font-mono text-xs font-black text-cyan-300 bg-[#0e153b] px-2 py-1.5 rounded-lg border border-[#232d5c]">
                    <span>q[{qIdx}]</span>
                    <span className="text-gray-500 text-[10px]">|0⟩</span>
                  </div>

                  {/* Wire Track with Clickable Time Slices */}
                  <div className="flex-1 flex items-center relative py-4">
                    {/* Horizontal Line Wire */}
                    <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#253268]" />

                    {/* Step Slots */}
                    <div className="w-full grid grid-cols-8 gap-2 relative z-10">
                      {Array.from({ length: maxSteps }).map((_, stepIdx) => {
                        const gateAtSlot = circuit.find((g) => g.qubit === qIdx && g.step === stepIdx);
                        const isControl = circuit.some((g) => g.controlQubit === qIdx && g.step === stepIdx);

                        return (
                          <div
                            key={stepIdx}
                            onClick={() => handleCellClick(qIdx, stepIdx)}
                            className={`h-11 rounded-xl border flex items-center justify-center transition-all cursor-pointer relative ${
                              gateAtSlot
                                ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-mono font-black border-white/40 shadow-lg shadow-cyan-500/20 scale-105"
                                : isControl
                                ? "bg-purple-600/40 border-purple-400 text-purple-200"
                                : "border-dashed border-gray-700/50 hover:border-cyan-400/80 hover:bg-[#121c45]/50"
                            }`}
                          >
                            {gateAtSlot ? (
                              <div className="text-center">
                                <span className="text-xs font-black">{gateAtSlot.type}</span>
                                {gateAtSlot.controlQubit !== undefined && (
                                  <span className="text-[9px] block text-slate-900 font-bold">
                                    •q{gateAtSlot.controlQubit}
                                  </span>
                                )}
                              </div>
                            ) : isControl ? (
                              <div className="w-2.5 h-2.5 bg-purple-400 rounded-full" />
                            ) : (
                              <span className="text-[9px] font-mono text-gray-600 group-hover:text-cyan-400">
                                +
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dual Bottom Deck: Dirac Statevector & Measurement Histogram */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Deck: Statevector Mathematical Complex Amplitudes (6 Cols) */}
            <div className="lg:col-span-6 bg-[#0b102b] border border-[#232d5c] rounded-2xl p-4.5 space-y-3 shadow-xl">
              <div className="flex items-center justify-between pb-2 border-b border-[#1b2550]">
                <span className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1.5">
                  <Atom size={14} className="text-cyan-400" />
                  <span>Statevector Wavefunction |Ψ⟩ (2^{numQubits} = {1 << numQubits} States)</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">Norm: 1.0000</span>
              </div>

              <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1 font-mono text-xs">
                {stateVector.map((amp, idx) => {
                  const prob = cMag2(amp);
                  const phase = cPhase(amp);
                  const bitstring = idx.toString(2).padStart(numQubits, "0");

                  return (
                    <div
                      key={idx}
                      className={`p-2 rounded-xl border flex items-center justify-between transition-colors ${
                        prob > 0.001
                          ? "bg-[#101b44] border-cyan-500/40 text-cyan-200"
                          : "bg-[#070c24] border-[#182350] text-gray-500"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-black text-amber-300">|{bitstring}⟩</span>
                        <span className="text-[11px] text-gray-400">
                          {amp.r.toFixed(3)} {amp.i >= 0 ? "+" : "-"} {Math.abs(amp.i).toFixed(3)}i
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-20 bg-gray-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-cyan-400 h-full rounded-full transition-all"
                            style={{ width: `${prob * 100}%` }}
                          />
                        </div>
                        <span className="font-bold text-[11px] text-right w-12 text-white">
                          {(prob * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Deck: Measurement Sampling Histogram (6 Cols) */}
            <div className="lg:col-span-6 bg-[#0b102b] border border-[#232d5c] rounded-2xl p-4.5 space-y-3 shadow-xl">
              <div className="flex items-center justify-between pb-2 border-b border-[#1b2550]">
                <span className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1.5">
                  <BarChart3 size={14} className="text-amber-400" />
                  <span>Monte Carlo Measurement ({shots} Shots)</span>
                </span>
                <span className="text-[10px] font-mono text-cyan-400">Classical Register</span>
              </div>

              {Object.keys(measurementCounts).length === 0 ? (
                <div className="h-44 flex flex-col items-center justify-center text-gray-500 text-xs font-mono">
                  <RotateCcw size={20} className="mb-2 animate-spin text-gray-600" />
                  <span>Press "Run {shots} Shots" to sample circuit outputs</span>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1 font-mono text-xs">
                  {Object.entries(measurementCounts)
                    .sort(([, a], [, b]) => Number(b) - Number(a))
                    .map(([bits, count]) => {
                      const numCount = Number(count);
                      const pct = ((numCount / shots) * 100).toFixed(1);
                      return (
                        <div key={bits} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-bold text-cyan-300">|{bits}⟩</span>
                            <span className="text-gray-400">
                              {count} shots ({pct}%)
                            </span>
                          </div>
                          <div className="w-full bg-[#080d24] h-2.5 rounded-full overflow-hidden border border-[#1b2550]">
                            <div
                              className="bg-gradient-to-r from-amber-400 to-orange-500 h-full rounded-full transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB 2: 3D BLOCH SPHERE INTERACTIVE VISUALIZER                          */}
      {/* ========================================================================= */}
      {activeTab === "bloch_sphere" && (
        <div className="space-y-5 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* 3D Canvas Box (7 Cols) */}
            <div className="lg:col-span-7 bg-[#050818] border-2 border-[#1f2854] rounded-3xl p-6 flex flex-col items-center justify-center relative shadow-2xl">
              <div className="absolute top-4 left-5 text-xs font-mono text-gray-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Bloch Vector for Qubit <b>q[{blochQubit}]</b></span>
              </div>

              <canvas
                ref={canvasRef}
                width={360}
                height={320}
                className="max-w-full cursor-grab active:cursor-grabbing"
              />

              {/* Rotation Sliders underneath */}
              <div className="w-full max-w-sm mt-3 grid grid-cols-2 gap-3 text-xs font-mono text-gray-400">
                <div>
                  <label className="block text-[10px] mb-1">Azimuth Rotation (Yaw): {blochRotY}°</label>
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    value={blochRotY}
                    onChange={(e) => setBlochRotY(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] mb-1">Elevation (Pitch): {blochRotX}°</label>
                  <input
                    type="range"
                    min={-90}
                    max={90}
                    value={blochRotX}
                    onChange={(e) => setBlochRotX(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
              </div>
            </div>

            {/* Explanatory Info & Qubit Picker (5 Cols) */}
            <div className="lg:col-span-5 bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-4 shadow-xl">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Atom size={16} className="text-cyan-400" />
                <span>Geometrical Qubit Representation</span>
              </h3>

              <p className="text-xs text-gray-300 leading-relaxed">
                The <b>Bloch Sphere</b> is the fundamental geometrical visualization of a 2-level quantum system. Any pure single-qubit state can be written as:
              </p>

              <div className="bg-[#070c24] p-3 rounded-xl border border-[#1e2752] font-mono text-xs text-cyan-300 text-center">
                |Ψ⟩ = cos(θ/2) |0⟩ + e^(iφ) sin(θ/2) |1⟩
              </div>

              <div className="space-y-2 text-xs">
                <div className="font-bold text-gray-300">Select Qubit to Inspect:</div>
                <div className="flex items-center gap-2">
                  {Array.from({ length: numQubits }).map((_, q) => (
                    <button
                      key={q}
                      onClick={() => setBlochQubit(q)}
                      className={`px-3 py-1.5 rounded-xl font-mono font-bold transition-all ${
                        blochQubit === q
                          ? "bg-amber-400 text-slate-950 font-black shadow-md shadow-amber-500/20"
                          : "bg-[#141d44] text-gray-300 hover:text-white"
                      }`}
                    >
                      q[{q}]
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#080d26] rounded-xl border border-[#1b2550] text-[11px] font-mono text-gray-400 space-y-1">
                <div>• <b>North Pole |0⟩</b>: Ground state (Z = +1)</div>
                <div>• <b>South Pole |1⟩</b>: Excited state (Z = -1)</div>
                <div>• <b>Equator (|+⟩, |+i⟩)</b>: Balanced Superposition (50/50 probability)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB 3: BB84 QUANTUM KEY DISTRIBUTION (QKD) CRYPTOGRAPHY               */}
      {/* ========================================================================= */}
      {activeTab === "qkd_cryptography" && (
        <div className="space-y-5 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#1b2552]">
              <div>
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <ShieldCheck size={18} className="text-emerald-400" />
                  <span>BB84 Quantum Key Distribution (QKD) Protocol</span>
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Unconditionally secure cryptographic key exchange leveraging Heisenberg's Uncertainty Principle and the No-Cloning Theorem.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQkdEvePresent((prev) => !prev)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-1.5 ${
                    qkdEvePresent
                      ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                      : "bg-[#141d44] text-gray-300 border border-[#232d5c]"
                  }`}
                >
                  <Unlock size={13} />
                  <span>{qkdEvePresent ? "🚨 Eve Eavesdropping ON" : "🛡️ Channel Secure (No Eve)"}</span>
                </button>

                <button
                  onClick={runBB84Simulation}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs flex items-center gap-1"
                >
                  <RefreshCw size={13} />
                  <span>Regenerate Key</span>
                </button>
              </div>
            </div>

            {/* QKD Simulation Table */}
            {qkdResults && (
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-[#1f2854] text-gray-400 text-[10.5px]">
                        <th className="py-2 pr-3">Party</th>
                        <th className="py-2">Quantum Photon Stream (Bits & Bases)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#182350]">
                      <tr>
                        <td className="py-2.5 font-bold text-cyan-300">Alice (Sender)</td>
                        <td className="py-2.5 space-x-1.5">
                          {qkdResults.aliceBits.map((b: number, idx: number) => (
                            <span
                              key={idx}
                              className="inline-block px-1.5 py-0.5 rounded bg-[#101b44] text-cyan-300 border border-cyan-500/30 font-bold"
                            >
                              {b} ({qkdResults.aliceBases[idx]})
                            </span>
                          ))}
                        </td>
                      </tr>

                      {qkdEvePresent && (
                        <tr className="bg-rose-950/20">
                          <td className="py-2.5 font-bold text-rose-400">Eve (Interception)</td>
                          <td className="py-2.5 text-rose-300 text-[11px]">
                            ⚠️ Eavesdropper measuring in random bases collapses state vector! QBER will breach 11% threshold.
                          </td>
                        </tr>
                      )}

                      <tr>
                        <td className="py-2.5 font-bold text-emerald-300">Bob (Receiver)</td>
                        <td className="py-2.5 space-x-1.5">
                          {qkdResults.bobBits.map((b: number, idx: number) => {
                            const match = qkdResults.aliceBases[idx] === qkdResults.bobBases[idx];
                            return (
                              <span
                                key={idx}
                                className={`inline-block px-1.5 py-0.5 rounded border font-bold ${
                                  match
                                    ? "bg-emerald-950/40 text-emerald-300 border-emerald-500/40"
                                    : "bg-gray-900 text-gray-600 border-gray-800"
                                }`}
                              >
                                {b} ({qkdResults.bobBases[idx]})
                              </span>
                            );
                          })}
                        </td>
                      </tr>

                      <tr>
                        <td className="py-2.5 font-bold text-amber-300">Sifted Shared Key</td>
                        <td className="py-2.5 text-amber-300 font-black tracking-widest">
                          {qkdResults.siftedAlice.length > 0
                            ? qkdResults.siftedAlice.join(" ")
                            : "No matching bases in this sample"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Security Verdict Banner */}
                <div
                  className={`p-4 rounded-2xl border flex items-center justify-between text-xs ${
                    qkdResults.isSecure
                      ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-200"
                      : "bg-rose-500/10 border-rose-500/40 text-rose-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {qkdResults.isSecure ? (
                      <ShieldCheck size={24} className="text-emerald-400 shrink-0" />
                    ) : (
                      <ShieldAlert size={24} className="text-rose-400 shrink-0" />
                    )}
                    <div>
                      <div className="font-black text-sm">
                        {qkdResults.isSecure
                          ? "✓ Quantum Channel Tamper-Proof & Verified"
                          : "🚨 Eavesdropper Detected on Quantum Channel!"}
                      </div>
                      <div className="text-[11px] font-mono opacity-90">
                        Quantum Bit Error Rate (QBER): <b>{qkdResults.qber}%</b> (Threshold: 11.0%) • Shared
                        Key Entropy: {qkdResults.siftedAlice.length} Bits
                      </div>
                    </div>
                  </div>

                  {qkdResults.isSecure && (
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText?.(qkdResults.keyHex);
                        showToast("Copied Quantum Key to Clipboard!");
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1 shrink-0"
                    >
                      <Copy size={13} />
                      <span>Copy OTP Key</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB 4: BELL STATE ENTANGLEMENT & CHSH INEQUALITY                       */}
      {/* ========================================================================= */}
      {activeTab === "bell_entanglement" && (
        <div className="space-y-5 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="text-base font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
              <Radio size={18} className="text-cyan-400" />
              <span>Quantum Entanglement & CHSH Bell Inequality Test</span>
            </h3>

            <p className="text-xs text-gray-300 leading-relaxed">
              When two qubits are prepared in the <b>Bell State |Φ⁺⟩ = (|00⟩ + |11⟩)/√2</b>, measuring one qubit instantly determines the state of the other across arbitrary spatial separation, violating Einstein's local hidden variable hypothesis.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#070c24] rounded-2xl border border-[#1e2752] space-y-2 font-mono text-xs">
                <div className="text-cyan-300 font-bold">Classical Local Realism Limit (Bell's Theorem):</div>
                <div className="text-lg font-black text-rose-400">|S| ≤ 2.000</div>
                <div className="text-[11px] text-gray-400">
                  Any local classical theory cannot exceed correlation threshold of 2.
                </div>
              </div>

              <div className="p-4 bg-[#070c24] rounded-2xl border border-[#1e2752] space-y-2 font-mono text-xs">
                <div className="text-emerald-300 font-bold">Quantum Mechanical Maximum (Tsirelson's Bound):</div>
                <div className="text-lg font-black text-emerald-400">|S| = 2√2 ≈ 2.828</div>
                <div className="text-[11px] text-gray-400">
                  Experimentally proves non-locality and spooky action at a distance!
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB 5: QUANTUM TUNNELING & PHYSICS LAB CALCULATOR                       */}
      {/* ========================================================================= */}
      {activeTab === "physics_lab" && (
        <div className="space-y-5 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="text-base font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
              <Sparkles size={18} className="text-amber-400" />
              <span>Quantum Tunneling & Wavepacket Transmission Calculator</span>
            </h3>

            <p className="text-xs text-gray-300">
              Calculate the transmission probability <b>T</b> for a microscopic particle (electron) incident on a finite rectangular potential barrier of height <b>V₀</b> and width <b>a</b> when <b>E &lt; V₀</b>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div>
                <label className="block text-gray-400 mb-1">Barrier Height V₀: {barrierHeight} eV</label>
                <input
                  type="range"
                  min={4.0}
                  max={10.0}
                  step={0.1}
                  value={barrierHeight}
                  onChange={(e) => setBarrierHeight(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Particle Energy E: {particleEnergy} eV</label>
                <input
                  type="range"
                  min={1.0}
                  max={barrierHeight - 0.1}
                  step={0.1}
                  value={particleEnergy}
                  onChange={(e) => setParticleEnergy(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Barrier Width a: {barrierWidth} nm</label>
                <input
                  type="range"
                  min={0.1}
                  max={2.5}
                  step={0.1}
                  value={barrierWidth}
                  onChange={(e) => setBarrierWidth(Number(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </div>
            </div>

            {/* Calculated Tunneling Coefficient */}
            {(() => {
              // kappa = sqrt(2 m (V0 - E)) / hbar
              // For electron: kappa (nm^-1) ≈ 5.12 * sqrt(V0 - E in eV)
              const deltaE = Math.max(0.01, barrierHeight - particleEnergy);
              const kappa = 5.12 * Math.sqrt(deltaE);
              const transmission = Math.exp(-2 * kappa * barrierWidth);

              return (
                <div className="p-4 rounded-2xl bg-[#070c24] border border-[#1f2854] flex items-center justify-between font-mono text-xs flex-wrap gap-3">
                  <div>
                    <span className="text-gray-400 block">Decay Constant κ:</span>
                    <span className="text-base font-black text-cyan-300">{kappa.toFixed(2)} nm⁻¹</span>
                  </div>

                  <div>
                    <span className="text-gray-400 block">Quantum Tunneling Probability T:</span>
                    <span className="text-base font-black text-amber-300">
                      {transmission < 1e-4 ? transmission.toExponential(3) : (transmission * 100).toFixed(3) + "%"}
                    </span>
                  </div>

                  <div>
                    <span className="text-gray-400 block">Classical Probability:</span>
                    <span className="text-base font-black text-rose-400">0.000% (Forbidden)</span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
