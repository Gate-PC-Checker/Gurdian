import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw, Keyboard } from "lucide-react";

interface ScannerResult {
  pcId: string;
  ownerName: string;
  rollNumber: string;
  department: string;
}

export default function Scanner() {
  const navigate = useNavigate();
  const [scanned, setScanned] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualInput, setManualInput] = useState("");

  // Mock scanned result
  const scanResult: ScannerResult = {
    pcId: "CAMPUS-PC-001",
    ownerName: "Abebe Kebede",
    rollNumber: "ETS0001/10",
    department: "Computer Science",
  };

  const handleScan = () => {
    setScanned(true);
    setShowManualEntry(false);
  };

  const handleManualEntry = () => {
    if (manualInput.trim()) {
      setScanned(true);
      setShowManualEntry(false);
      setManualInput("");
    }
  };

  const handleReset = () => {
    setScanned(false);
    setShowManualEntry(false);
    setManualInput("");
  };

  const handleVerify = () => {
    navigate("/results", { state: { scanResult } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex-1">
            SCANNER
          </h1>
          <button
            onClick={() => navigate("/history")}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            History
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 flex flex-col items-center">
        {!scanned ? (
          <div className="w-full max-w-md space-y-6">
            {/* QR Scanner Frame */}
            <div className="relative bg-slate-900 rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-square flex items-center justify-center relative">
                {/* Scanner Camera Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900"></div>

                {/* QR Frame */}
                <div className="relative z-10 w-64 h-64 border-4 border-blue-500 rounded-lg shadow-2xl">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-500"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-blue-500"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-blue-500"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-500"></div>

                  {/* Scanning line animation */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500 to-transparent opacity-20 animate-pulse"></div>
                </div>

                {/* Instruction Text */}
                <div className="absolute bottom-6 left-0 right-0 text-center z-10">
                  <p className="text-white text-sm font-medium">Position QR code within frame</p>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 text-sm mb-1">
                SCAN PC QR CODE
              </h3>
              <p className="text-xs text-slate-600">
                Align QR code within the frame for scanning
              </p>
            </div>

            {/* Scan Button */}
            <button
              onClick={handleScan}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Scan QR Code
            </button>

            {/* Manual Entry Toggle */}
            {!showManualEntry && (
              <button
                onClick={() => setShowManualEntry(true)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Keyboard className="w-4 h-4" />
                Manual Entry
              </button>
            )}

            {/* Manual Entry Form */}
            {showManualEntry && (
              <div className="space-y-3 bg-white p-4 rounded-lg border border-slate-200">
                <label className="block text-sm font-medium text-slate-700">
                  Enter PC ID
                </label>
                <input
                  type="text"
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  placeholder="e.g., CAMPUS-PC-001"
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-slate-900 placeholder-slate-400"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleManualEntry}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-3 rounded-lg transition-all"
                  >
                    Submit
                  </button>
                  <button
                    onClick={() => {
                      setShowManualEntry(false);
                      setManualInput("");
                    }}
                    className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold py-2 px-3 rounded-lg transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full max-w-md space-y-6">
            {/* Owner Info Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-t-blue-600">
              <div className="flex items-start gap-4">
                {/* Profile Picture */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0 text-white text-2xl font-bold">
                  {scanResult.ownerName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    {scanResult.ownerName}
                  </h3>
                  <p className="text-sm text-slate-600">{scanResult.rollNumber}</p>
                  <p className="text-xs text-slate-500 mt-1">{scanResult.department}</p>
                </div>

                {/* Verify Button */}
                <button
                  onClick={handleVerify}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-semibold rounded-lg transition-all whitespace-nowrap"
                >
                  VERIFY
                </button>
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-semibold text-green-700">QR SCANNED</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleVerify}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Proceed to Verification
              </button>
              <button
                onClick={handleReset}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Scan Another QR
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
