import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Laptop, User, Phone, Mail, CheckCircle, XCircle } from "lucide-react";

interface ScanResult {
  pcId: string;
  ownerName: string;
  rollNumber: string;
  department: string;
}

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();
  const [approveDialog, setApproveDialog] = useState(false);
  const [denyDialog, setDenyDialog] = useState(false);
  const [actionComplete, setActionComplete] = useState<"approve" | "deny" | null>(null);

  const scanResult = (location.state?.scanResult as ScanResult) || {
    pcId: "CAMPUS-PC-001",
    ownerName: "Abebe Kebede",
    rollNumber: "ETS0001/10",
    department: "Computer Science",
  };

  // Mock PC details
  const pcDetails = {
    brand: "Dell",
    model: "Latitude 5420",
    serial: "SN123456789",
    status: "ACTIVE",
  };

  const ownerDetails = {
    name: scanResult.ownerName,
    rollNumber: scanResult.rollNumber,
    department: scanResult.department,
    phone: "+251 9 12 345 678",
    email: "abebe@campus.edu",
    photo: `https://ui-avatars.com/api/?name=${scanResult.ownerName.replace(" ", "+")}&size=150&background=random`,
  };

  const handleApprove = () => {
    setApproveDialog(true);
  };

  const handleDeny = () => {
    setDenyDialog(true);
  };

  const confirmApprove = () => {
    setApproveDialog(false);
    setActionComplete("approve");
    setTimeout(() => {
      navigate("/scanner");
    }, 2000);
  };

  const confirmDeny = () => {
    setDenyDialog(false);
    setActionComplete("deny");
    setTimeout(() => {
      navigate("/scanner");
    }, 2000);
  };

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
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex-1">
            PC DETAILS
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 max-w-2xl mx-auto">
        {actionComplete ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            {actionComplete === "approve" ? (
              <>
                <div className="bg-green-100 rounded-full p-6 mb-4">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Approved</h2>
                <p className="text-slate-600 text-center">
                  PC exit has been approved for {scanResult.ownerName}
                </p>
              </>
            ) : (
              <>
                <div className="bg-red-100 rounded-full p-6 mb-4">
                  <XCircle className="w-16 h-16 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Denied</h2>
                <p className="text-slate-600 text-center">
                  PC exit has been denied
                </p>
              </>
            )}
            <p className="text-sm text-slate-500 mt-4">Returning to scanner...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Status Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-semibold text-green-700">
                  {pcDetails.status}
                </span>
              </div>
            </div>

            {/* PC Information Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-t-4 border-t-blue-600">
              <div className="p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Laptop className="w-5 h-5 text-blue-600" />
                  PC INFORMATION
                </h2>

                <div className="space-y-4">
                  <div className="border-l-4 border-l-blue-600 pl-4 py-2">
                    <p className="text-xs text-slate-500 font-semibold mb-1">
                      Model
                    </p>
                    <p className="text-slate-900 font-semibold">
                      {pcDetails.brand} {pcDetails.model}
                    </p>
                  </div>

                  <div className="border-l-4 border-l-blue-600 pl-4 py-2">
                    <p className="text-xs text-slate-500 font-semibold mb-1">
                      PC ID
                    </p>
                    <p className="text-slate-900 font-semibold font-mono">
                      {pcDetails.serial}
                    </p>
                  </div>

                  <div className="border-l-4 border-l-blue-600 pl-4 py-2">
                    <p className="text-xs text-slate-500 font-semibold mb-1">
                      Serial Number
                    </p>
                    <p className="text-slate-900 font-semibold font-mono">
                      {pcDetails.serial}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Owner Details Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-t-4 border-t-purple-600">
              <div className="p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-purple-600" />
                  OWNER DETAILS
                </h2>

                <div className="space-y-4">
                  {/* Profile */}
                  <div className="flex items-center gap-4 pb-4 border-b border-slate-200">
                    <img
                      src={ownerDetails.photo}
                      alt={ownerDetails.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-200"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {ownerDetails.name}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {ownerDetails.rollNumber}
                      </p>
                      <p className="text-xs text-slate-500">{ownerDetails.department}</p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">Phone</p>
                        <p className="text-slate-900 font-medium">
                          {ownerDetails.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">Email</p>
                        <p className="text-slate-900 font-medium text-sm">
                          {ownerDetails.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-t-orange-600">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                VERIFICATION
              </h2>
              <p className="text-slate-600 text-sm mb-6">
                Match ID card with details above before approving
              </p>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={handleApprove}
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span className="hidden sm:inline">APPROVE</span>
                  <span className="sm:hidden">APPROVE</span>
                </button>

                <button
                  onClick={handleDeny}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  <span className="hidden sm:inline">DENY</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Approval Dialog */}
      {approveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 rounded-full p-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">
              Confirm Approval
            </h2>
            <p className="text-center text-slate-600 mb-6">
              Are you sure you want to approve PC exit for {scanResult.ownerName}?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setApproveDialog(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmApprove}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-2 px-4 rounded-lg transition-all"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deny Dialog */}
      {denyDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6">
            <div className="flex justify-center mb-4">
              <div className="bg-red-100 rounded-full p-4">
                <XCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">
              Confirm Denial
            </h2>
            <p className="text-center text-slate-600 mb-6">
              Are you sure you want to deny PC exit for {scanResult.ownerName}?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDenyDialog(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeny}
                className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-2 px-4 rounded-lg transition-all"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
