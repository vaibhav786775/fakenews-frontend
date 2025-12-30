import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api"; // Ensure api service is imported

function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const location = useLocation(); // Hook to trigger re-renders on route change
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync auth state whenever location changes (login/logout/nav)
  useEffect(() => {
    const checkAdminRole = async () => {
      const currentToken = localStorage.getItem("token");
      if (currentToken) {
        try {
          // Fetch profile to get role since JWT doesn't have it
          const res = await api.get("/auth/profile");
          if (res.data?.user?.role === 'admin') {
            setIsAdmin(true);
          } else {
            setIsAdmin(false);
          }
        } catch (e) {
          setIsAdmin(false);
          // Optional: if profile fetch fails (401), might want to logout, 
          // but better to just deny admin access to avoid loops.
        }
      } else {
        setIsAdmin(false);
      }
    };
    
    checkAdminRole();
    
    // Auto-close mobile menu on route change
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsMobileMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
           <span className="text-blue-600">⚖️</span>
           Fake News <span className="text-blue-600">Detector</span>
        </Link>
        
        {/* Mobile Hamburger */}
        <button 
           className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {!token ? (
            <>
              <Link to="/login" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                Login
              </Link>
              <Link 
                to="/register" 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-all shadow-md hover:shadow-lg"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/detect" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                Detect
              </Link>
              <Link to="/history" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                History
              </Link>
              {isAdmin && (
                <Link to="/admin" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                  Admin Dashboard
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="ml-4 px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 font-medium transition-all"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg p-4 flex flex-col space-y-4 animate-fade-in-down">
          {!token ? (
            <>
              <Link to="/login" className="text-slate-600 py-2 border-b border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="text-blue-600 font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/detect" className="text-slate-600 py-2 border-b border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>
                Detect Content
              </Link>
              <Link to="/history" className="text-slate-600 py-2 border-b border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>
                History
              </Link>
              {isAdmin && (
                <Link to="/admin" className="text-slate-600 py-2 border-b border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>
                  Admin Dashboard
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="text-red-600 font-medium py-2 text-left"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
