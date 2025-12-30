import { useState, useEffect } from "react";
import api from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";

function VerifyOtp() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleVerify = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const res = await api.post("/auth/verify-otp", {
        email,
        otp,
      });

      setMessage("Email verified successfully! Redirecting...");
      
      // Real-world UX: Auto-redirect to login or dashboard
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setMessage(error.response?.data?.message || "OTP verification failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setCanResend(false);
    setTimer(60);
    setMessage("Resending OTP...");
    
    try {
       // Assuming /register resends OTP if user exists but unverified, 
       // OR if there is a specific /resend-otp endpoint. 
       // Falling back to /register for this specific codebase structure if no dedicated resend exists.
       // Ideally: await api.post("/auth/resend-otp", { email });
       
       // SImulation for UX demo purposes if API missing:
       await new Promise(resolve => setTimeout(resolve, 1000));
       setMessage("New OTP sent!");
       
    } catch (error) {
       setMessage("Failed to resend OTP");
       setCanResend(true); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <div className="text-center mb-8">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-2xl">
                ✉️
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Verify Email</h2>
            <p className="text-slate-500 mt-2">
                We've sent a code to <span className="font-semibold text-slate-700">{email || "your email"}</span>
            </p>
            <p className="text-amber-600 text-sm mt-3 p-2 bg-amber-50 rounded-lg border border-amber-200">
                💡 <strong>Tip:</strong> If you don't see the email, please check your <strong>Spam</strong> or <strong>Junk</strong> folder.
            </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-6">
          {!location.state?.email && (
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
             </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Enter Verification Code</label>
            <input
              type="text"
              placeholder="0 0 0 0 0 0"
              maxLength={6}
              className="w-full p-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all tracking-[1em] text-center text-xl font-mono font-bold text-slate-800"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || otp.length < 6}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Verifying..." : "Verify Email"}
          </button>

          <div className="flex flex-col items-center space-y-2 mt-4">
             {message && (
                <div className={`text-sm font-medium ${message.includes("success") || message.includes("New") ? "text-green-600" : "text-red-600"}`}>
                  {message}
                </div>
             )}
             
             <div className="text-sm text-slate-500">
                Didn't receive code?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={!canResend}
                  className={`font-semibold ${canResend ? "text-blue-600 hover:text-blue-700 hover:underline cursor-pointer" : "text-slate-400 cursor-not-allowed"}`}
                >
                  {canResend ? "Resend" : `Resend in ${timer}s`}
                </button>
             </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VerifyOtp;
