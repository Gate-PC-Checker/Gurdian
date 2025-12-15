import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function History() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/scanner")}
            className="text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            HISTORY
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Scan History
          </h2>
          <p className="text-slate-600 mb-8">
            Your scan history will appear here
          </p>
          <button
            onClick={() => navigate("/scanner")}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
          >
            Back to Scanner
          </button>
        </div>
      </div>
    </div>
  );
}
