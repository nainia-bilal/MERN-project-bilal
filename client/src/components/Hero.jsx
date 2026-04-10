import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Hero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative gradient-hero py-28 md:py-36 lg:py-44 overflow-hidden">
      {/* Particle Overlay */}
      <div className="particles absolute inset-0"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-indigo-400/20 rounded-2xl blur-xl animate-float lg:block hidden"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-emerald-400/20 rounded-full blur-2xl animate-float-slow lg:block hidden"></div>
      <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-purple-400/30 rounded-xl animate-pulse-glow lg:block hidden"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="animate-stagger">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-white via-indigo-100 to-emerald-100 bg-clip-text text-transparent drop-shadow-2xl mb-6 leading-tight">
            Modern Auth
            <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-glow">
              Made Simple
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl mb-12 max-w-3xl mx-auto leading-relaxed text-white/95 font-light drop-shadow-lg">
            Build production-ready MERN authentication with pixel-perfect design, 
            bulletproof security, and developer-friendly APIs.
          </p>

          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Link
                to="/register"
                className="btn-primary text-xl shadow-2xl animate-pulse-glow"
              >
                🚀 Start Free Trial
              </Link>
              <Link
                to="/login"
                className="btn-secondary text-xl backdrop-blur-xl hover:backdrop-blur-2xl"
              >
                🔐 Sign In
              </Link>
            </div>
          )}

          {isAuthenticated && (
            <div className="glass p-8 rounded-3xl max-w-2xl mx-auto animate-float-slow">
              <div className="flex items-center justify-center gap-4 text-2xl mb-4">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl backdrop-blur-sm flex items-center justify-center animate-pulse-glow">
                  🎉
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Welcome Back!
                </span>
              </div>
              <p className="text-lg text-indigo-100 font-medium">
                Ready to build something amazing? Your features await below 👇
              </p>
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-white to-transparent rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
