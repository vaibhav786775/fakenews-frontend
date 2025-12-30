import { useEffect, useState } from "react";
import api from "../services/api";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get("/news/history");
        setHistory(res.data.history);
      } catch (err) {
        setError("Failed to load history");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20 text-slate-500">
        Loading history...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 pt-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-slate-800">
          Prediction History
        </h2>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200">
            {error}
          </div>
        )}

        {history.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-lg">No predictions yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item._id}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
              >
                <p className="text-slate-800 mb-4 line-clamp-2 font-medium">
                  {item.content}
                </p>

                <div className="flex flex-wrap justify-between items-center text-sm border-t border-slate-50 pt-4 mt-2">
                  <div className="flex items-center space-x-4">
                    <span
                      className={`px-3 py-1 rounded-full font-bold text-xs tracking-wide uppercase ${
                        item.prediction === "FAKE"
                          ? "bg-red-100 text-red-700 border border-red-200"
                          : "bg-green-100 text-green-700 border border-green-200"
                      }`}
                    >
                      {item.prediction}
                    </span>
                    <span className="text-slate-500 font-medium bg-slate-50 px-2 py-0.5 rounded">
                      {(item.confidence * 100).toFixed(1)}% Confidence
                    </span>
                  </div>

                  <span className="text-slate-400 text-xs mt-2 sm:mt-0">
                    {new Date(item.createdAt).toLocaleString(undefined, {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
