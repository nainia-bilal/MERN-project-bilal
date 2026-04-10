import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate("/login");
  };

  const navLinks = [
    { to: "/", label: "🏠 Home", icon: "🏠" },
    { to: "/about", label: "📄 About", icon: "📄" },
    { to: "/contact", label: "✉️ Contact", icon: "✉️" }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass shadow-2xl border-b border-white/30 animate-glow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link 
          to="/" 
          className="text-3xl font-black bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent hover:animate-glow transition-all duration-300 hover:scale-105"
        >
          SaaSApp
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`group relative py-2 font-semibold text-lg transition-all duration-300 hover:text-indigo-200 ${
                isActive(link.to) ? 'text-indigo-200 font-black' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-indigo-400 to-emerald-400 group-hover:w-full transition-all duration-300 origin-left"></span>
            </Link>
          ))}

          {isAuthenticated ? (
            <>
              <div className="glass text-sm px-4 py-2 rounded-2xl backdrop-blur-xl">
                👋 Hi, {user?.name}
              </div>
              <button
                onClick={handleLogout}
                className="btn-danger text-sm"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-primary text-sm">
                🔐 Login
              </Link>
              <Link to="/register" className="btn-primary bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-sm ml-2">
                ➕ Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 rounded-xl glass backdrop-blur-sm hover:bg-white/30 transition-all duration-300"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className={`w-7 h-7 transition-all ${mobileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full glass backdrop-blur-2xl py-6 border-t border-white/20 shadow-2xl animate-slide-down">
            <div className="container mx-auto px-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.to}
                  to={link.to}
                  className={`py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center gap-3 hover:bg-white/20 hover:backdrop-blur-sm animate-stagger ${
                    isActive(link.to) ? 'bg-indigo-500/30 border-2 border-indigo-400/50' : ''
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="text-xl">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <div className="px-6 py-4 bg-indigo-500/20 rounded-2xl backdrop-blur-sm border border-indigo-400/30">
                    <p className="font-bold text-lg">Welcome back, {user?.name}! 👋</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="btn-danger py-3 px-6 mx-6 self-start text-lg"
                  >
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn-primary py-4 px-6 mx-6 self-start text-lg"
                    onClick={() => setMobileOpen(false)}
                  >
                    🔐 Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn-primary bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 py-4 px-6 mx-6 self-start text-lg"
                    onClick={() => setMobileOpen(false)}
                  >
                    ➕ Get Started Free
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
