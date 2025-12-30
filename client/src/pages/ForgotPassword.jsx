import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    
    setIsLoading(true);
    setMessage("");

    try {
      // NOTE: Endpoint assumed to exist as per instructions.
      // If backend is missing this, it will 404.
      await api.post("/auth/forgot-password", { email });
      
      setMessage("OTP sent to your email ✅ Redirecting...");
      setTimeout(() => {
        navigate("/reset-password", { state: { email } });
      }, 1500);

    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to send OTP. Implementation pending backend support?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <div className="text-center mb-8">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-2xl">
                🔑
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Forgot Password?</h2>
            <p className="text-slate-500 mt-2">
                Enter your email address and we'll send you a code to reset your password.
            </p>
            <p className="text-amber-600 text-sm mt-3 p-2 bg-amber-50 rounded-lg border border-amber-200">
                💡 <strong>Tip:</strong> If you don't see the email, please check your <strong>Spam</strong> or <strong>Junk</strong> folder.
            </p>
        </div>

        <form onSubmit={handleSendOtp} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:opacity-50 disabled:bg-slate-50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {isLoading ? (
               <>
                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
                 Sending OTP...
               </>
            ) : "Send Reset Code"}
          </button>

          {message && (
            <div className={`mt-4 p-3 rounded-lg text-sm text-center ${message.includes("sent") ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
              {message}
            </div>
          )}
        </form>
        
        <div className="mt-6 text-center text-sm text-slate-500">
          Remember your password? <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium hover:underline">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
