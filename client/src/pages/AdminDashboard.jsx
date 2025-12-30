import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/admin/stats");
        setStats(res.data);
      } catch (err) {
        setError("Admin access denied or failed to load data");
      }
    };

    fetchStats();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20">
        <div className="bg-red-50 text-red-600 px-6 py-4 rounded-xl border border-red-200 shadow-sm max-w-md text-center">
          <p className="font-semibold">{error}</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20 text-slate-500">
        Loading admin dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 pt-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
          Admin Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard
            title="Total Predictions"
            value={stats.totalPredictions}
            color="bg-blue-600"
            icon={
              <svg className="w-8 h-8 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            }
          />
          <StatCard
            title="Fake News Detected"
            value={stats.fake}
            color="bg-red-500"
            icon={
              <svg className="w-8 h-8 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            }
          />
          <StatCard
            title="Real News Verified"
            value={stats.real}
            color="bg-green-500"
            icon={
              <svg className="w-8 h-8 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            }
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Distribution Chart */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="w-2 h-6 bg-purple-500 rounded-full mr-3"></span>
              Analytics Distribution
            </h3>
            <div className="space-y-6">
               <Bar 
                  label="Fake News" 
                  value={stats.fake} 
                  total={stats.totalPredictions} 
                  color="bg-red-500" 
                  bg="bg-red-50"
                  textColor="text-red-700"
               />
               <Bar 
                  label="Real News" 
                  value={stats.real} 
                  total={stats.totalPredictions} 
                  color="bg-green-500" 
                  bg="bg-green-50"
                  textColor="text-green-700"
               />
            </div>
          </div>

          {/* User Stats Placeholder (can be expanded) */}
           <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl shadow-lg text-white">
            <h3 className="text-xl font-bold mb-4 opacity-90">System Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-slate-300">Server Status</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30">Operational</span>
              </div>
              <div className="flex justify-between items-center bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                 <span className="text-slate-300">Database Connection</span>
                 <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30">Connected</span>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-slate-400">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, color, icon }) {
  return (
    <div className={`${color} text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group`}>
       <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500 transform origin-top-right">
          <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">{icon}</svg>
       </div>
       <div className="relative z-10 flex flex-col h-full justify-between">
         <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium opacity-90">{title}</h3>
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              {icon}
            </div>
         </div>
         <p className="text-4xl font-extrabold tracking-tight">{value}</p>
       </div>
    </div>
  );
}

function Bar({ label, value, total, color, bg = "bg-gray-100", textColor="text-gray-700" }) {
  const percentage = total === 0 ? 0 : (value / total) * 100;

  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className={`font-semibold ${textColor}`}>{label}</span>
        <span className="text-slate-500 font-medium">{percentage.toFixed(1)}%</span>
      </div>
      <div className={`w-full ${bg} rounded-full h-3 overflow-hidden`}>
        <div
          className={`${color} h-full rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

export default AdminDashboard;
