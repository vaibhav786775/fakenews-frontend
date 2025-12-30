import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <div className="flex-grow flex items-center justify-center px-4 pt-20 pb-12">
        <div className="max-w-4xl w-full text-center space-y-8">
          
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
            <span className="text-4xl">⚖️</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Verify News Credibility <br />
            <span className="text-blue-600">Powered by AI</span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Don't let misinformation mislead you. Our advanced AI algorithms analyze news articles in real-time to detect fake content with high accuracy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link 
              to="/register" 
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1"
            >
              Get Started Free
            </Link>
            <Link 
              to="/login" 
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 text-lg font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all shadow-sm hover:shadow-md"
            >
              Login
            </Link>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-left">
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Real-time Analysis</h3>
              <p className="text-slate-500">Get instant results on the authenticity of any news article or snippet.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">High Accuracy</h3>
              <p className="text-slate-500">Powered by state-of-the-art machine learning models trained on vast datasets.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Secure & Private</h3>
              <p className="text-slate-500">Your history is private and secure. Verify content without tracking concerns.</p>
            </div>
          </div>

        </div>
      </div>
      
      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm">
        © {new Date().getFullYear()} Fake News Detector. All rights reserved.
      </footer>
    </div>
  );
}

export default LandingPage;
