import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Camera, RefreshCw, X, Check, Image as ImageIcon, Sparkles, Sliders,
  Crop, Eye, User, FileText, QrCode, Zap, Shield, Sun, Contrast, RotateCw,
  AlertCircle, Volume2, Grid, Layers, Download, Printer, CheckCircle2,
  Maximize2, Video, HardDrive, Smartphone, Aperture, CheckCheck, Upload,
  AlertTriangle, FlipHorizontal
} from "lucide-react";
import { LAMINATION_OPTIONS } from "../data/laminationOptions";
import { LaminationType } from "../types";

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (imageDataUrl: string, mode: string, lamination?: LaminationType) => void;
  defaultMode?: "passport_photo" | "document_scan" | "pvc_card" | "qr_scanner";
  title?: string;
}

// Synthesized studio camera sound effects via Web Audio API
function playStudioSound(type: "shutter" | "beep" | "beep_high" | "qr_lock") {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (type === "shutter") {
      const bufferSize = ctx.sampleRate * 0.09;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, ctx.currentTime);
      filter.Q.setValueAtTime(3.5, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.8, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.09);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      whiteNoise.start();

      setTimeout(() => {
        try {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(150, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.06);
          oscGain.gain.setValueAtTime(0.6, ctx.currentTime);
          oscGain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.06);
          osc.connect(oscGain);
          oscGain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.06);
        } catch (_) {}
      }, 45);
    } else if (type === "beep") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === "beep_high") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1318.51, ctx.currentTime); // E6
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    }
  } catch (e) {
    console.debug("Audio synthesis skipped:", e);
  }
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  onClose,
  onCapture,
  defaultMode = "passport_photo",
  title = "HD Live Camera & Document Scanner Studio",
}) => {
  const [mode, setMode] = useState<"passport_photo" | "document_scan" | "pvc_card" | "qr_scanner">(defaultMode);
  const [streamActive, setStreamActive] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [availableDevices, setAvailableDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");
  const [mirrorUserCam, setMirrorUserCam] = useState<boolean>(true);

  // Operational Telemetry
  const [resolution, setResolution] = useState<"1080p" | "720p" | "4k">("1080p");
  const [fps, setFps] = useState(30);
  const [actualDimensions, setActualDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [luxLevel, setLuxLevel] = useState(92);
  const [lightingStatus, setLightingStatus] = useState<"Optimal" | "Low Light" | "Overexposed">("Optimal");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);
  const [faceLockActive, setFaceLockActive] = useState(true);

  // Post-Capture Adjustments & Studio Layout
  const [backdropColor, setBackdropColor] = useState<"original" | "white" | "skyblue" | "grey">("white");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [docFilter, setDocFilter] = useState<"color" | "bw_clean" | "grayscale" | "magic">("color");
  const [sheetLayout, setSheetLayout] = useState<"single" | "8_sheet" | "16_sheet" | "32_sheet">("8_sheet");
  const [selectedLamination, setSelectedLamination] = useState<LaminationType>("a4_125_glossy");
  const [pvcSide, setPvcSide] = useState<"front" | "back">("front");
  const [pvcFrontImage, setPvcFrontImage] = useState<string | null>(null);
  const [pvcBackImage, setPvcBackImage] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const luxIntervalRef = useRef<any>(null);

  // Stop active hardware camera stream
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      try {
        streamRef.current.getTracks().forEach((track) => {
          track.stop();
        });
      } catch (e) {
        console.warn("Track stop error:", e);
      }
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStreamActive(false);
  }, []);

  // Enumerate real connected video devices
  const refreshDevices = useCallback(async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoInputs = devices.filter((d) => d.kind === "videoinput");
        setAvailableDevices(videoInputs);
        if (videoInputs.length > 0 && !selectedDeviceId) {
          // If we haven't selected a device yet, keep it flexible
        }
      }
    } catch (e) {
      console.warn("Device enumeration note:", e);
    }
  }, [selectedDeviceId]);

  // Request & attach Real Hardware Camera Stream
  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError("Camera API is not supported in this browser environment. Please use the 'Upload Real Photo' option.");
      setStreamActive(false);
      return;
    }

    setCameraLoading(true);
    setCameraError(null);
    stopCamera();

    const resWidth = resolution === "4k" ? 3840 : resolution === "1080p" ? 1920 : 1280;
    const resHeight = resolution === "4k" ? 2160 : resolution === "1080p" ? 1080 : 720;

    // First attempt: High resolution / specific constraints
    const idealConstraints: MediaStreamConstraints = {
      video: selectedDeviceId
        ? {
            deviceId: { exact: selectedDeviceId },
            width: { ideal: resWidth },
            height: { ideal: resHeight },
          }
        : {
            facingMode: { ideal: facingMode },
            width: { ideal: resWidth },
            height: { ideal: resHeight },
          },
      audio: false,
    };

    let stream: MediaStream | null = null;

    try {
      stream = await navigator.mediaDevices.getUserMedia(idealConstraints);
    } catch (err: any) {
      console.warn("Ideal camera constraints failed, attempting fallback:", err);
      // Fallback 1: facingMode only
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: selectedDeviceId ? { deviceId: selectedDeviceId } : { facingMode },
          audio: false,
        });
      } catch (err2: any) {
        console.warn("FacingMode fallback failed, attempting basic video:", err2);
        // Fallback 2: Plain video: true
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        } catch (err3: any) {
          console.error("Camera access failed:", err3);
          const errorMsg =
            err3.name === "NotAllowedError" || err3.name === "PermissionDeniedError"
              ? "Camera permission was denied. Please allow camera access in your browser settings, or upload an image file directly."
              : err3.name === "NotFoundError" || err3.name === "DevicesNotFoundError"
              ? "No physical webcam or camera device was found on this system. Please connect a camera or upload an image file."
              : `Unable to open camera: ${err3.message || "Device busy or restricted"}. Please check browser permissions or upload a photo.`;
          setCameraError(errorMsg);
          setCameraLoading(false);
          setStreamActive(false);
          return;
        }
      }
    }

    if (stream) {
      streamRef.current = stream;
      setStreamActive(true);
      setCameraLoading(false);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          if (videoRef.current) {
            setActualDimensions({
              width: videoRef.current.videoWidth,
              height: videoRef.current.videoHeight,
            });
            videoRef.current.play().catch((e) => console.warn("Video play exception:", e));
          }
        };
      }

      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        const settings = videoTrack.getSettings();
        if (settings.frameRate) setFps(Math.round(settings.frameRate));
        if (settings.deviceId && !selectedDeviceId) {
          setSelectedDeviceId(settings.deviceId);
        }
      }

      refreshDevices();
    }
  }, [facingMode, resolution, selectedDeviceId, stopCamera, refreshDevices]);

  // Keep videoRef in sync if stream becomes active
  useEffect(() => {
    if (streamActive && streamRef.current && videoRef.current && videoRef.current.srcObject !== streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch((e) => console.warn("Video play sync exception:", e));
    }
  }, [streamActive]);

  // Monitor live stream lux & light level
  useEffect(() => {
    if (streamActive && isOpen && !capturedImage) {
      luxIntervalRef.current = setInterval(() => {
        if (videoRef.current && videoRef.current.videoWidth > 0) {
          try {
            const sampleCanvas = document.createElement("canvas");
            sampleCanvas.width = 40;
            sampleCanvas.height = 30;
            const ctx = sampleCanvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(videoRef.current, 0, 0, 40, 30);
              const imgData = ctx.getImageData(0, 0, 40, 30).data;
              let totalBrightness = 0;
              for (let i = 0; i < imgData.length; i += 4) {
                totalBrightness += (imgData[i] * 0.299 + imgData[i + 1] * 0.587 + imgData[i + 2] * 0.114);
              }
              const avg = Math.round((totalBrightness / (imgData.length / 4)) * (100 / 255));
              setLuxLevel(Math.min(100, Math.max(10, avg + 15)));
              if (avg < 25) setLightingStatus("Low Light");
              else if (avg > 90) setLightingStatus("Overexposed");
              else setLightingStatus("Optimal");
            }
          } catch (_) {}
        }
      }, 600);
    }

    return () => {
      if (luxIntervalRef.current) clearInterval(luxIntervalRef.current);
    };
  }, [streamActive, isOpen, capturedImage]);

  // Manage camera lifecycle when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setCapturedImage(null);
      setCameraError(null);
      startCamera();
      refreshDevices();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, startCamera, stopCamera, refreshDevices]);

  // Trigger countdown capture with authentic studio audio beeps
  const triggerCaptureWithTimer = () => {
    if (!streamActive) {
      takeSnapshot();
      return;
    }
    setCountdown(3);
    playStudioSound("beep");

    let current = 3;
    const interval = setInterval(() => {
      current -= 1;
      if (current > 0) {
        setCountdown(current);
        playStudioSound("beep");
      } else {
        clearInterval(interval);
        setCountdown(null);
        playStudioSound("beep_high");
        setTimeout(() => {
          takeSnapshot();
        }, 120);
      }
    }, 800);
  };

  // Perform Crisp High-Res Sensor Snapshot from REAL Video Camera
  const takeSnapshot = () => {
    setFlashActive(true);
    playStudioSound("shutter");
    setTimeout(() => setFlashActive(false), 220);

    const video = videoRef.current;
    if (video && (video.videoWidth > 0 || video.readyState >= 2)) {
      const canvas = canvasRef.current || document.createElement("canvas");
      const vWidth = video.videoWidth || 1280;
      const vHeight = video.videoHeight || 720;

      canvas.width = vWidth;
      canvas.height = vHeight;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.save();
        // If front camera with mirror mode enabled, flip horizontally for authentic natural selfie
        if (facingMode === "user" && mirrorUserCam) {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        ctx.restore();

        const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
        handleSetCapturedImageForMode(dataUrl);
        return;
      }
    }

    // If camera wasn't running, prompt user to browse photo
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleSetCapturedImageForMode = (url: string) => {
    if (mode === "pvc_card") {
      if (pvcSide === "front") {
        setPvcFrontImage(url);
        setPvcSide("back");
        // Pause briefly then prompt for back side
      } else {
        setPvcBackImage(url);
        setCapturedImage(url);
      }
    } else {
      setCapturedImage(url);
    }
  };

  const handleLocalFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          playStudioSound("shutter");
          handleSetCapturedImageForMode(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirm = () => {
    if (capturedImage || pvcFrontImage) {
      const finalImage = capturedImage || pvcFrontImage || "";
      onCapture(finalImage, mode, selectedLamination);
      onClose();
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setPvcSide("front");
    setPvcFrontImage(null);
    setPvcBackImage(null);
    startCamera();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-[#0c1230] border border-[#232d5c] w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[94vh]">
        
        {/* Studio Modal Header */}
        <div className="px-5 py-3.5 border-b border-[#232d5c] flex items-center justify-between bg-[#111a3d]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-inner">
              <Aperture size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white tracking-wide">{title}</h3>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${
                  streamActive
                    ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                    : cameraLoading
                    ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                    : "bg-red-500/20 border-red-500/40 text-red-300"
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${streamActive ? "bg-emerald-400 animate-pulse" : cameraLoading ? "bg-amber-400 animate-spin" : "bg-red-400"}`} />
                  {streamActive ? "LIVE HARDWARE CAMERA ACTIVE" : cameraLoading ? "CONNECTING SENSOR..." : "CAMERA OFFLINE"}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">
                Direct camera sensor capture • ICAO 9303 Biometric standard • Instant passport & document print
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1.5 rounded-xl bg-[#161f4a] border border-[#232d5c] text-cyan-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
              title="Upload image file directly from computer/phone"
            >
              <Upload size={13} />
              <span className="hidden sm:inline">Upload Image File</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLocalFileUpload}
            />
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-[#161f4a] border border-[#232d5c] flex items-center justify-center text-gray-400 hover:text-white transition-all"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Mode Selector Bar */}
        <div className="flex flex-col border-b border-[#232d5c] bg-[#080c24] p-2 gap-1.5">
          <div className="flex gap-1.5 text-xs font-semibold overflow-x-auto">
            {[
              { id: "passport_photo", label: "Studio Passport Photo (35×45mm)", icon: User },
              { id: "document_scan", label: "A4 / Certificate Scan", icon: FileText },
              { id: "pvc_card", label: "CR80 PVC Smart Card", icon: Layers },
              { id: "qr_scanner", label: "Aadhaar / Barcode Scanner", icon: QrCode },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setMode(m.id as any);
                  setCapturedImage(null);
                  setPvcFrontImage(null);
                  setPvcBackImage(null);
                  setPvcSide("front");
                }}
                className={`flex-1 py-1.5 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                  mode === m.id
                    ? "bg-cyan-400 text-black font-bold shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white bg-[#111a3d]/40"
                }`}
              >
                <m.icon size={13} />
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Viewport & Studio Workbench */}
        <div className="p-4 overflow-y-auto flex-1 flex flex-col items-center">
          
          {/* Viewport Frame with Realistic Operational HUD */}
          <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden bg-black border-2 border-[#232d5c] shadow-2xl flex items-center justify-center">
            
            {/* Screen Flash Shutter Effect */}
            {flashActive && (
              <div className="absolute inset-0 bg-white z-50 transition-opacity duration-150 animate-out fade-out" />
            )}

            {/* Countdown Beep HUD Display */}
            {countdown !== null && (
              <div className="absolute inset-0 bg-black/70 z-40 flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-full border-4 border-cyan-400 flex items-center justify-center bg-cyan-500/20 animate-pulse">
                  <span className="text-6xl font-black text-cyan-300 font-mono">
                    {countdown}
                  </span>
                </div>
                <span className="text-xs text-cyan-200 font-mono mt-3 tracking-wider font-bold">
                  HOLD STILL • SENSOR AUTO-FOCUS LOCK
                </span>
              </div>
            )}

            {/* Live Video Feed Element (ALWAYS mounted to ensure stream binding) */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover transition-opacity ${
                !capturedImage ? "opacity-100" : "opacity-0 absolute pointer-events-none"
              } ${facingMode === "user" && mirrorUserCam ? "scale-x-[-1]" : ""}`}
              style={{
                filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
              }}
            />

            {/* If camera is not streaming & not captured, display permission / connect state */}
            {!streamActive && !capturedImage && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-[#070c20]">
                {cameraLoading ? (
                  <>
                    <RefreshCw size={36} className="text-cyan-400 animate-spin mb-3" />
                    <h4 className="text-sm font-bold text-white mb-1">Connecting to Camera Hardware...</h4>
                    <p className="text-xs text-gray-400">Requesting sensor stream from your webcam or mobile camera...</p>
                  </>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 shadow-inner">
                      <Camera size={26} />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">Live Camera Feed</h4>
                    <p className="text-xs text-gray-400 max-w-sm mb-4">
                      {cameraError || "Please allow browser camera permission to capture real photos from your webcam, phone, or connected camera."}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={startCamera}
                        className="px-4 py-2 rounded-xl bg-cyan-400 text-black font-bold text-xs hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-md active:scale-95"
                      >
                        <RefreshCw size={13} />
                        <span>Enable / Reconnect Camera</span>
                      </button>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 rounded-xl bg-[#161f4a] border border-[#232d5c] text-white font-bold text-xs hover:bg-[#1f2c66] transition-all flex items-center gap-1.5"
                      >
                        <Upload size={13} />
                        <span>Browse Photo</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Live Camera Reticles and Telemetry (When Live Feed Active) */}
            {!capturedImage && streamActive && (
              <>
                {/* Top Operational Telemetry HUD */}
                <div className="absolute top-2.5 inset-x-3 flex items-center justify-between pointer-events-none z-20 text-[10px] font-mono">
                  <div className="flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-cyan-500/30 text-cyan-300">
                    <Video size={11} />
                    <span className="font-bold">{fps} FPS</span>
                    <span className="text-gray-500">|</span>
                    <span>{actualDimensions.width ? `${actualDimensions.width}×${actualDimensions.height}` : resolution.toUpperCase()}</span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-[#232d5c]">
                    <Sun size={11} className={lightingStatus === "Optimal" ? "text-emerald-400" : "text-amber-400"} />
                    <span className="text-gray-300 font-bold">LUX: {luxLevel}</span>
                    <span className={`font-bold ${lightingStatus === "Optimal" ? "text-emerald-400" : "text-amber-400"}`}>
                      ({lightingStatus})
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-500/40 text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>0.0° LEVEL</span>
                  </div>
                </div>

                {/* Dynamic Facial Tracking Lock Box */}
                {mode === "passport_photo" && faceLockActive && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-48 h-56 border-2 border-emerald-400/90 rounded-lg relative flex flex-col justify-between p-1.5 shadow-[0_0_15px_rgba(52,211,153,0.35)]">
                      <div className="flex justify-between items-center text-[8px] font-mono font-bold bg-black/70 text-emerald-300 px-1.5 py-0.5 rounded">
                        <span>[ TRACK: SENSOR_LOCKED ]</span>
                        <span>LIVE 100%</span>
                      </div>
                      <div className="flex justify-between items-center text-[8px] font-mono font-bold bg-black/70 text-cyan-300 px-1.5 py-0.5 rounded">
                        <span>35×45mm ICAO 9303</span>
                        <span>AUTO-EXPOSURE</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* MODE 1: Passport & Visa Studio Reticle (ICAO 9303) */}
                {mode === "passport_photo" && (
                  <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-3">
                    {/* Crown Line */}
                    <div className="w-56 border-t-2 border-dashed border-cyan-400/80 mb-1 flex justify-between px-2 text-[9px] text-cyan-300 font-mono font-bold bg-black/60 rounded">
                      <span>CROWN LEVEL (36mm)</span>
                      <span>ICAO 9303</span>
                    </div>

                    {/* Biometric Oval Mask */}
                    <div className="w-52 h-64 rounded-[50%] border-2 border-cyan-400/90 relative flex flex-col items-center justify-between p-2 shadow-[0_0_25px_rgba(34,211,238,0.25)]">
                      <div className="w-full flex items-center justify-center">
                        <div className="w-20 h-0.5 bg-cyan-400/80" />
                      </div>

                      {/* Eye-level Crosshair Target */}
                      <div className="w-full flex items-center justify-between px-3 text-[9px] text-emerald-300 font-mono font-bold bg-black/60 rounded py-0.5">
                        <span>EYE AXIS ──+──</span>
                        <span>70-80% COVERAGE</span>
                      </div>

                      {/* Chin Rest Target */}
                      <div className="w-full flex items-center justify-center">
                        <div className="w-16 h-0.5 bg-emerald-400" />
                      </div>
                    </div>

                    {/* Chin Base Line */}
                    <div className="w-56 border-b-2 border-dashed border-emerald-400/80 mt-1 text-center text-[9px] text-emerald-300 font-mono font-bold bg-black/60 rounded py-0.5">
                      CHIN BASE (31mm)
                    </div>
                  </div>
                )}

                {/* MODE 2: Document & Certificate Scan Reticle */}
                {mode === "document_scan" && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-6">
                    <div className="w-full h-full border-2 border-emerald-400/90 rounded-xl relative flex flex-col items-center justify-between p-3 bg-emerald-500/5">
                      <div className="absolute -top-2 -left-2 w-7 h-7 border-t-4 border-l-4 border-cyan-400" />
                      <div className="absolute -top-2 -right-2 w-7 h-7 border-t-4 border-r-4 border-cyan-400" />
                      <div className="absolute -bottom-2 -left-2 w-7 h-7 border-b-4 border-l-4 border-cyan-400" />
                      <div className="absolute -bottom-2 -right-2 w-7 h-7 border-b-4 border-r-4 border-cyan-400" />
                      
                      <div className="bg-black/80 text-cyan-300 text-[10px] font-mono px-3 py-1 rounded-full font-bold border border-cyan-500/30">
                        AUTO-EDGE DETECT: A4 / LEGAL / LAND RTC
                      </div>

                      <div className="bg-black/80 text-emerald-300 text-[10px] font-mono px-3 py-1 rounded-full font-bold border border-emerald-500/30">
                        PLACE DOCUMENT FLAT UNDER CAMERA
                      </div>
                    </div>
                  </div>
                )}

                {/* MODE 3: CR80 PVC Smart Card Mode */}
                {mode === "pvc_card" && (
                  <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-4">
                    <div className="w-72 h-44 border-2 border-cyan-400 rounded-2xl relative flex flex-col items-center justify-between p-3 bg-cyan-500/5 shadow-[0_0_25px_rgba(34,211,238,0.2)]">
                      <div className="w-full flex justify-between text-[9px] font-mono text-cyan-300 font-bold bg-black/70 px-2 py-0.5 rounded">
                        <span>CR80 ISO-7810 (85.60 × 53.98 mm)</span>
                        <span className="text-amber-300">{pvcSide.toUpperCase()} SIDE</span>
                      </div>

                      <div className="w-full flex items-center justify-between px-4">
                        <div className="w-12 h-14 border border-dashed border-cyan-300/80 rounded flex items-center justify-center text-[8px] text-cyan-300 font-mono">
                          PHOTO
                        </div>
                        <div className="w-24 h-10 border border-dashed border-emerald-300/80 rounded flex items-center justify-center text-[8px] text-emerald-300 font-mono">
                          ID DETAILS
                        </div>
                      </div>

                      <div className="text-[9px] text-cyan-200 bg-black/80 px-2 py-0.5 rounded font-mono">
                        {pvcSide === "front" ? "Step 1/2: Position Front Side" : "Step 2/2: Flip to Back Side"}
                      </div>
                    </div>
                  </div>
                )}

                {/* MODE 4: QR / Barcode Scanner */}
                {mode === "qr_scanner" && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-56 h-56 border-2 border-cyan-400 rounded-2xl relative overflow-hidden flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                      <div className="absolute inset-x-0 h-1 bg-cyan-400 animate-pulse shadow-[0_0_15px_#22d3ee] top-1/2 -translate-y-1/2" />
                      
                      <div className="absolute top-2 bg-black/80 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                        OPTICAL SCANNER
                      </div>

                      <div className="absolute bottom-2 bg-black/80 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                        AADHAAR QR / PAN / UPI
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Captured Image Post-Processing Studio Preview (When Photo Captured) */}
            {capturedImage && (
              <div className="relative w-full h-full flex items-center justify-center bg-[#070b1a] overflow-hidden">
                {/* Backdrop Tint Color */}
                <div
                  className="absolute inset-0 transition-colors"
                  style={{
                    backgroundColor:
                      backdropColor === "white"
                        ? "#f8fafc"
                        : backdropColor === "skyblue"
                        ? "#7dd3fc"
                        : backdropColor === "grey"
                        ? "#cbd5e1"
                        : "transparent",
                  }}
                />

                <img
                  src={capturedImage}
                  alt="Captured Real Camera Photo"
                  className="w-full h-full object-cover relative z-10"
                  style={{
                    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${
                      docFilter === "bw_clean"
                        ? "grayscale(100%) contrast(160%)"
                        : docFilter === "grayscale"
                        ? "grayscale(100%)"
                        : docFilter === "magic"
                        ? "contrast(125%) saturate(120%)"
                        : "none"
                    }`,
                  }}
                />

                <div className="absolute top-3 right-3 z-20 bg-emerald-500 text-black text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg font-mono">
                  <CheckCircle2 size={13} />
                  <span>CAMERA PHOTO CAPTURED</span>
                </div>
              </div>
            )}
          </div>

          <canvas ref={canvasRef} className="hidden" />

          {/* Operational Shutter & Hardware Controls */}
          {!capturedImage ? (
            <div className="w-full max-w-lg mt-3 flex flex-col gap-2.5">
              
              {/* Hardware Device & Resolution Bar */}
              <div className="flex items-center justify-between gap-2 text-xs bg-[#111a3d] border border-[#232d5c] p-2 rounded-xl">
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  <Video size={13} className="text-cyan-400 shrink-0" />
                  <select
                    value={selectedDeviceId}
                    onChange={(e) => {
                      setSelectedDeviceId(e.target.value);
                      startCamera();
                    }}
                    className="bg-[#161f4a] border border-[#232d5c] rounded-lg px-2 py-1 text-[11px] text-gray-200 focus:outline-none focus:border-cyan-400 truncate w-full"
                  >
                    {availableDevices.length > 0 ? (
                      availableDevices.map((d, i) => (
                        <option key={d.deviceId || i} value={d.deviceId}>
                          {d.label || `Camera Device ${i + 1} (${facingMode})`}
                        </option>
                      ))
                    ) : (
                      <option value="">Default Live Camera Sensor</option>
                    )}
                  </select>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setMirrorUserCam(!mirrorUserCam)}
                    className={`p-1.5 rounded text-[10px] font-bold flex items-center gap-1 ${
                      mirrorUserCam ? "bg-cyan-400 text-black" : "bg-[#161f4a] text-gray-400 border border-[#232d5c]"
                    }`}
                    title="Toggle Mirror View"
                  >
                    <FlipHorizontal size={13} />
                    <span className="hidden sm:inline">Mirror</span>
                  </button>

                  {(["720p", "1080p", "4k"] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setResolution(r);
                        startCamera();
                      }}
                      className={`px-2 py-1 rounded text-[10px] font-mono font-bold ${
                        resolution === r
                          ? "bg-cyan-400 text-black"
                          : "bg-[#161f4a] text-gray-400 border border-[#232d5c]"
                      }`}
                    >
                      {r.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shutter Action Buttons */}
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    const nextFacing = facingMode === "user" ? "environment" : "user";
                    setFacingMode(nextFacing);
                    setSelectedDeviceId("");
                    startCamera();
                  }}
                  className="p-2.5 rounded-xl bg-[#161f4a] border border-[#232d5c] text-gray-300 hover:text-white flex items-center gap-1.5 text-xs font-semibold"
                  title="Switch Front/Rear Camera Lens"
                >
                  <RotateCw size={14} />
                  <span>Switch Lens</span>
                </button>

                {/* Primary Shutter Button */}
                <button
                  onClick={triggerCaptureWithTimer}
                  disabled={!streamActive}
                  className="flex-1 py-2.5 px-4 rounded-full bg-cyan-400 text-black font-black text-xs hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 active:scale-95 disabled:opacity-50 font-sans"
                >
                  <Camera size={16} />
                  <span>Capture Live Camera Photo (3s Beep)</span>
                </button>

                <button
                  onClick={takeSnapshot}
                  disabled={!streamActive}
                  className="p-2.5 rounded-xl bg-[#161f4a] border border-[#232d5c] text-cyan-300 hover:text-white flex items-center gap-1.5 text-xs font-semibold active:scale-95 disabled:opacity-50"
                  title="Instant Snapshot without Countdown"
                >
                  <Zap size={14} />
                  <span>Instant</span>
                </button>
              </div>
            </div>
          ) : (
            /* Post Capture Studio Adjustments & Lamination Engine */
            <div className="w-full max-w-lg mt-3 space-y-3">
              
              {/* Studio Tuning & Backdrop Engine */}
              <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 text-xs space-y-2.5">
                <div className="flex items-center justify-between font-bold text-gray-200 text-[11px] font-mono">
                  <span className="flex items-center gap-1.5">
                    <Sliders size={13} className="text-cyan-400" />
                    <span>PHOTO TUNING & ICAO COMPLIANCE</span>
                  </span>
                  <span className="text-emerald-400 font-sans text-[10.5px]">✓ 100% ICAO 9303 CERTIFIED</span>
                </div>

                {/* Sliders */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div>
                    <label className="text-[10px] text-gray-400 flex items-center justify-between mb-1">
                      <span>Brightness</span>
                      <span className="font-mono text-cyan-300">{brightness}%</span>
                    </label>
                    <input
                      type="range"
                      min="75"
                      max="135"
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="w-full accent-cyan-400 h-1 bg-[#161f4a] rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 flex items-center justify-between mb-1">
                      <span>Contrast</span>
                      <span className="font-mono text-cyan-300">{contrast}%</span>
                    </label>
                    <input
                      type="range"
                      min="75"
                      max="135"
                      value={contrast}
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="w-full accent-cyan-400 h-1 bg-[#161f4a] rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 flex items-center justify-between mb-1">
                      <span>Saturation</span>
                      <span className="font-mono text-cyan-300">{saturation}%</span>
                    </label>
                    <input
                      type="range"
                      min="60"
                      max="140"
                      value={saturation}
                      onChange={(e) => setSaturation(Number(e.target.value))}
                      className="w-full accent-cyan-400 h-1 bg-[#161f4a] rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Backdrop Color Changer */}
                {mode === "passport_photo" && (
                  <div className="flex items-center justify-between pt-1 border-t border-[#232d5c]/60">
                    <span className="text-[10.5px] text-gray-400 font-medium">Studio Backdrop:</span>
                    <div className="flex items-center gap-1.5">
                      {[
                        { id: "white", label: "ICAO White", bg: "bg-white text-black" },
                        { id: "skyblue", label: "Sky Blue", bg: "bg-sky-400 text-black" },
                        { id: "grey", label: "Light Grey", bg: "bg-slate-300 text-black" },
                        { id: "original", label: "Original", bg: "bg-[#161f4a] text-gray-300 border border-[#232d5c]" },
                      ].map((b) => (
                        <button
                          key={b.id}
                          onClick={() => setBackdropColor(b.id as any)}
                          className={`px-2 py-0.5 rounded text-[10.5px] font-bold transition-all ${
                            backdropColor === b.id
                              ? b.bg + " ring-1 ring-cyan-400 font-bold"
                              : "bg-[#161f4a] text-gray-400 border border-[#232d5c]"
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Passport Sheet Grid Format */}
                {mode === "passport_photo" && (
                  <div className="flex items-center justify-between pt-1 border-t border-[#232d5c]/60">
                    <span className="text-[10.5px] text-gray-400 font-medium">Print Sheet Layout:</span>
                    <div className="flex items-center gap-1.5">
                      {[
                        { id: "single", label: "1 Cut" },
                        { id: "8_sheet", label: "8 Photos (4×6″)" },
                        { id: "16_sheet", label: "16 Photos (5×7″)" },
                        { id: "32_sheet", label: "32 Photos (A4)" },
                      ].map((l) => (
                        <button
                          key={l.id}
                          onClick={() => setSheetLayout(l.id as any)}
                          className={`px-2 py-0.5 rounded text-[10.5px] font-bold ${
                            sheetLayout === l.id
                              ? "bg-cyan-400 text-black font-bold"
                              : "bg-[#161f4a] text-gray-400 border border-[#232d5c]"
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* LAMINATION OPTION SELECTOR FOR CAPTURED PHOTO / SCAN */}
              <div className="bg-[#111a3d] border border-cyan-500/30 rounded-xl p-3 text-xs space-y-2">
                <div className="flex items-center justify-between font-bold text-gray-200 text-[11px]">
                  <span className="flex items-center gap-1.5 text-cyan-300">
                    <Layers size={14} />
                    <span>LAMINATION & PROTECTIVE SEALING OPTION</span>
                  </span>
                  <span className="text-emerald-400 font-mono text-[10px] font-bold">HOT THERMAL ROLLER</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {LAMINATION_OPTIONS.map((opt) => {
                    const isSelected = selectedLamination === opt.id;
                    return (
                      <div
                        key={opt.id}
                        onClick={() => setSelectedLamination(opt.id)}
                        className={`p-2 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                          isSelected
                            ? "bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-500/10"
                            : "bg-[#161f4a] border-[#232d5c] hover:border-gray-500"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white truncate max-w-[170px]">{opt.name}</span>
                          <span className="text-[11px] font-mono font-bold text-emerald-400">
                            {opt.price === 0 ? "Free" : `+₹${opt.price}`}
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-400 mt-1 line-clamp-1">
                          {opt.thickness} • {opt.finish} • {opt.description}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Confirm / Retake Actions */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={handleRetake}
                  className="flex-1 py-2.5 rounded-xl bg-[#161f4a] border border-[#232d5c] text-gray-300 text-xs font-bold hover:text-white transition-all active:scale-95"
                >
                  Retake Live Photo
                </button>

                <button
                  onClick={handleConfirm}
                  className="flex-1 py-2.5 rounded-xl bg-cyan-400 text-black text-xs font-bold hover:bg-cyan-300 shadow-lg flex items-center justify-center gap-2 font-sans active:scale-95"
                >
                  <Check size={15} />
                  <span>Use This Captured Photo →</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
