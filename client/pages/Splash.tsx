import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex flex-col items-center justify-center text-white">
      <div className="flex flex-col items-center gap-6">
        {/* App Icon */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full p-8 shadow-2xl">
          <Shield className="w-24 h-24 text-white" />
        </div>

        {/* App Name and Tagline */}
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight">PC GUARDIAN</h1>
          <p className="text-xl text-slate-300 mt-2">Campus Security Check</p>
        </div>

        {/* Loading Spinner */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-slate-700"></div>
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 animate-spin"></div>
          </div>
          <p className="text-slate-300 text-sm font-medium">Loading...</p>
        </div>
      </div>
    </div>
  );
}
