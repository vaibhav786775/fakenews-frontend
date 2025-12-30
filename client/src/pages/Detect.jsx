import { useState } from "react";
import api from "../services/api";

function Detect() {
  const [content, setContent] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDetect = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    try {
      setLoading(true);

      const res = await api.post("/news/detect", {
        content,
      });

      setResult(res.data.result);

    } catch (err) {
      setError(err.response?.data?.message || "Detection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-start justify-center p-4 pt-28 md:pt-32">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-2xl border border-slate-100">
        <h2 className="text-3xl font-bold mb-2 text-center text-slate-800">
          Analyze News
        </h2>
        <p className="text-center text-slate-500 mb-8">Paste the article content below to verify its authenticity</p>

        <form onSubmit={handleDetect}>
          <textarea
            rows="8"
            placeholder="Paste news text here..."
            className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base mb-6 placeholder:text-slate-400"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : "Check Authenticity"}
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-200 text-center">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8 p-6 border rounded-xl bg-slate-50 animate-fade-in">
            <h3 className="text-gray-500 uppercase tracking-wide text-xs font-semibold mb-2 text-center">Prediction Result</h3>
            <div className={`p-4 rounded-lg text-center border ${result.prediction === "FAKE" ? "bg-red-100 border-red-200 text-red-800" : "bg-green-100 border-green-200 text-green-800"}`}>
              <p className="text-4xl font-extrabold mb-1">
                {result.prediction}
              </p>
              <p className="font-medium opacity-80">
                Confidence: {(result.confidence * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Detect;
