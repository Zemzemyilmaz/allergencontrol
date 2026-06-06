import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { useLanguage } from "@/contexts/LanguageContext";
import { Camera, CameraOff, Lock, AlertCircle, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  isActive: boolean;
  onStart: () => void;
  onStop: () => void;
}

type CameraState =
  | "idle"
  | "loading"
  | "active"
  | "permission_denied"
  | "not_found"
  | "error";

const SCANNER_ID = "html5qr-scanner-region";

export default function BarcodeScanner({
  onScan,
  isActive,
  onStart,
  onStop,
}: BarcodeScannerProps) {
  const { t } = useLanguage();
  const [cameraState, setCameraState] = useState<CameraState>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [lastDetected, setLastDetected] = useState<string>("");
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const lastScannedRef = useRef<string>("");
  const cooldownRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const detectionCountRef = useRef<number>(0);

  const stopScanner = useCallback(async () => {
    if (scannerRef.current) {
      try {
        const state = scannerRef.current.getState();
        if (state === 2 || state === 3) {
          await scannerRef.current.stop();
        }
        scannerRef.current.clear();
      } catch (err) {
        console.warn("[Scanner] Stop error:", err);
      }
      scannerRef.current = null;
    }
    if (cooldownRef.current) {
      clearTimeout(cooldownRef.current);
    }
    setCameraState("idle");
    setLastDetected("");
    detectionCountRef.current = 0;
  }, []);

  const startScanner = useCallback(async () => {
    setCameraState("loading");
    setErrorMessage("");
    detectionCountRef.current = 0;

    try {
      const scanner = new Html5Qrcode(SCANNER_ID, {
        formatsToSupport: [
          Html5QrcodeSupportedFormats.EAN_13,
          Html5QrcodeSupportedFormats.EAN_8,
          Html5QrcodeSupportedFormats.UPC_A,
          Html5QrcodeSupportedFormats.UPC_E,
          Html5QrcodeSupportedFormats.CODE_128,
          Html5QrcodeSupportedFormats.CODE_39,
          Html5QrcodeSupportedFormats.QR_CODE,
        ],
        verbose: false,
      });
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 30,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
          disableFlip: false,
        },
        (decodedText: string) => {
          // Show detected barcode with debounce
          setLastDetected(decodedText);
          detectionCountRef.current++;

          // Only trigger callback after 2 consecutive detections (avoid false positives)
          if (detectionCountRef.current >= 2 && decodedText !== lastScannedRef.current) {
            lastScannedRef.current = decodedText;
            console.log("[Scanner] Barcode confirmed:", decodedText);
            onScan(decodedText);

            // Reset after successful scan
            cooldownRef.current = setTimeout(() => {
              lastScannedRef.current = "";
              detectionCountRef.current = 0;
              setLastDetected("");
            }, 2000);
          }
        },
        (errorMsg: string) => {
          // Suppress common "not found" errors
          if (!errorMsg.includes("NotFoundException")) {
            console.debug("[Scanner] Frame error:", errorMsg);
          }
        }
      );

      setCameraState("active");
      console.log("[Scanner] Camera started successfully");
      onStart();
    } catch (err: any) {
      console.error("[Scanner] Start error:", err);

      if (err.message?.includes("Permission denied")) {
        setCameraState("permission_denied");
        setErrorMessage(t.permissionDenied);
      } else if (err.message?.includes("not found")) {
        setCameraState("not_found");
        setErrorMessage(t.cameraNotFound);
      } else {
        setCameraState("error");
        setErrorMessage(err.message || t.cameraError);
      }
    }
  }, [onScan, onStart, t]);

  useEffect(() => {
    if (isActive && cameraState === "idle") {
      startScanner();
    } else if (!isActive && cameraState !== "idle") {
      stopScanner();
      onStop();
    }
  }, [isActive, cameraState, startScanner, stopScanner, onStop]);

  return (
    <div className="flex flex-col gap-4">
      {/* Camera viewport - FULL SCREEN CAMERA FEED */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-2xl bg-black transition-all duration-500",
          "aspect-square"
        )}
      >
        {/* Scanner DOM target - shows full camera feed */}
        <div
          id={SCANNER_ID}
          className={cn(
            "w-full h-full",
            cameraState === "active" ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Loading state */}
        {cameraState === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
              <p className="text-white text-sm font-medium">{t.initializingCamera}</p>
            </div>
          </div>
        )}

        {/* Permission denied state */}
        {cameraState === "permission_denied" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/90">
            <div className="flex flex-col items-center gap-4 text-center max-w-xs">
              <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center">
                <Lock className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <p className="text-white font-semibold mb-2">{t.permissionDenied}</p>
                <p className="text-white/60 text-xs">
                  {t.clickLockGrantPermission}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Camera not found state */}
        {cameraState === "not_found" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/90">
            <div className="flex flex-col items-center gap-3 text-center max-w-xs">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500/20 flex items-center justify-center">
                <CameraOff className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="text-white font-semibold">{t.cameraNotFound}</p>
            </div>
          </div>
        )}

        {/* Error state */}
        {cameraState === "error" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/90">
            <div className="flex flex-col items-center gap-3 text-center max-w-xs">
              <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <p className="text-white font-semibold">{t.cameraError}</p>
              {errorMessage && (
                <p className="text-white/40 text-xs font-mono">{errorMessage}</p>
              )}
            </div>
          </div>
        )}

        {/* Active scanner overlay - MINIMAL: just corner guides and detected text */}
        {cameraState === "active" && (
          <>
            {/* Corner guides */}
            <div className="absolute inset-0 pointer-events-none">
              <svg
                className="w-full h-full"
                viewBox="0 0 300 300"
                preserveAspectRatio="none"
              >
                {/* Top-left corner */}
                <line x1="20" y1="0" x2="20" y2="40" stroke="#00ff00" strokeWidth="2" />
                <line x1="0" y1="20" x2="40" y2="20" stroke="#00ff00" strokeWidth="2" />

                {/* Top-right corner */}
                <line x1="280" y1="0" x2="280" y2="40" stroke="#00ff00" strokeWidth="2" />
                <line x1="260" y1="20" x2="300" y2="20" stroke="#00ff00" strokeWidth="2" />

                {/* Bottom-left corner */}
                <line x1="20" y1="260" x2="20" y2="300" stroke="#00ff00" strokeWidth="2" />
                <line x1="0" y1="280" x2="40" y2="280" stroke="#00ff00" strokeWidth="2" />

                {/* Bottom-right corner */}
                <line x1="280" y1="260" x2="280" y2="300" stroke="#00ff00" strokeWidth="2" />
                <line x1="260" y1="280" x2="300" y2="280" stroke="#00ff00" strokeWidth="2" />
              </svg>
            </div>

            {/* Detected barcode display */}
            {lastDetected && (
              <div className="absolute top-4 left-4 right-4 flex justify-center">
                <div className="bg-green-500/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <p className="text-white text-sm font-mono font-bold">
                    {lastDetected}
                  </p>
                </div>
              </div>
            )}

            {/* Scanning hint */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
              <div className="bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
                <p className="text-white text-xs font-medium">
                  {t.pointCameraAtBarcode}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Control buttons */}
      <div className="flex gap-2">
        {cameraState === "active" && (
          <Button
            onClick={() => {
              stopScanner();
              onStop();
            }}
            variant="destructive"
            className="flex-1 gap-2"
          >
            <X className="w-4 h-4" />
            {t.stopCamera}
          </Button>
        )}
        {cameraState === "idle" && (
          <Button
            onClick={startScanner}
            className="flex-1 gap-2"
          >
            <Camera className="w-4 h-4" />
            {t.startCamera}
          </Button>
        )}
        {(cameraState === "error" ||
          cameraState === "not_found" ||
          cameraState === "permission_denied") && (
          <Button
            onClick={startScanner}
            className="flex-1 gap-2"
          >
            <Camera className="w-4 h-4" />
            {t.retryCamera}
          </Button>
        )}
      </div>
    </div>
  );
}
