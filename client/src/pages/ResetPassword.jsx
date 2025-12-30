import { useState, useEffect } from "react";
import api from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleReset = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    
    setIsLoading(true);
    setMessage("");

    try {
      // NOTE: Endpoint assumed to exist.
      await api.post("/auth/reset-password", {
        email,
        otp,
        newPassword
      });

      setMessage("Password reset successful ✅ Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
       console.error("Reset Error:", error);
       setMessage(error.response?.data?.message || "Failed to reset password. Implementation pending backend support?");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleResend = async () => {
    setCanResend(false);
    setTimer(60);
    setMessage("Resending OTP...");
    try {
       // Mock or assumed endpoint
       await api.post("/auth/forgot-password", { email });
       setMessage("New OTP sent!");
    } catch (e) {
       setMessage("Failed to resend.");
       setCanResend(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <h2 className="text-3xl font-bold mb-2 text-center text-slate-800">Set New Password</h2>
        <p className="text-center text-slate-500 mb-8">
           Enter the code sent to <span className="font-semibold text-slate-700">{email}</span>
        </p>

        <form onSubmit={handleReset} className="space-y-4">
          
          {/* Email field if missing from state */}
          {!location.state?.email && (
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
             </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Verification Code</label>
            <input
              type="text"
              placeholder="0 0 0 0 0 0"
              maxLength={6}
              className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all tracking-[0.5em] text-center text-lg font-mono font-bold"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
            <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-10"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={isLoading}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? "Resetting..." : "Reset Password"}
          </button>

          <div className="flex flex-col items-center space-y-2 mt-4">
             {message && (
                <div className={`text-sm font-medium ${message.includes("successful") || message.includes("New") ? "text-green-600" : "text-red-600"}`}>
                  {message}
                </div>
             )}
             
             <button
                type="button"
                onClick={handleResend}
                disabled={!canResend}
                className={`text-sm font-semibold ${canResend ? "text-blue-600 hover:underline cursor-pointer" : "text-slate-400 cursor-not-allowed"}`}
              >
                {canResend ? "Resend Code" : `Resend code in ${timer}s`}
              </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
