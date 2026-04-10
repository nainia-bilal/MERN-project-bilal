import Hero from "../components/Hero";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      {/* Features Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-b from-slate-50/50 to-indigo-50/30">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 to-slate-700 bg-clip-text text-transparent mb-6">
              Everything You Need
            </h2>
            <p className="text-xl lg:text-2xl text-slate-600 font-light leading-relaxed max-w-2xl mx-auto">
              Production-ready authentication with beautiful design, enterprise-grade security, 
              and zero-configuration setup.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {/* Security */}
            <div className="group glass p-10 rounded-3xl shadow-2xl hover:shadow-3xl border border-white/30 backdrop-blur-xl hover:-translate-y-4 transition-all duration-500 animate-stagger hover:bg-gradient-to-br hover:from-indigo-500/5">
              <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center text-3xl shadow-2xl group-hover:scale-110 transition-transform duration-300">
                🔐
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-6 text-center group-hover:text-indigo-600 transition-colors">Ironclad Security</h3>
              <p className="text-lg text-slate-600 leading-relaxed text-center max-w-md mx-auto">
                JWT tokens • bcrypt hashing • Rate limiting • CSRF protection • Session management
              </p>
            </div>

            {/* Performance */}
            <div className="group glass p-10 rounded-3xl shadow-2xl hover:shadow-3xl border border-white/30 backdrop-blur-xl hover:-translate-y-4 transition-all duration-500 animate-stagger hover:bg-gradient-to-br hover:from-emerald-500/5 delay-100">
              <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center text-3xl shadow-2xl group-hover:scale-110 transition-transform duration-300 animate-pulse-glow">
                ⚡
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-6 text-center group-hover:text-emerald-600 transition-colors">Lightning Fast</h3>
              <p className="text-lg text-slate-600 leading-relaxed text-center max-w-md mx-auto">
                Optimized middleware • Cached tokens • Streaming responses • 
                Minimal bundle size • Blazing auth flows
              </p>
            </div>

            {/* Developer Experience */}
            <div className="group glass p-10 rounded-3xl shadow-2xl hover:shadow-3xl border border-white/30 backdrop-blur-xl hover:-translate-y-4 transition-all duration-500 animate-stagger hover:bg-gradient-to-br hover:from-purple-500/5 delay-200">
              <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center text-3xl shadow-2xl group-hover:scale-110 transition-transform duration-300">
                👨‍💻
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-6 text-center group-hover:text-purple-600 transition-colors">Developer First</h3>
              <p className="text-lg text-slate-600 leading-relaxed text-center max-w-md mx-auto">
                TypeScript ready • Zero config • Full docs • Copy-paste hooks • 
                Battle-tested patterns
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-20 lg:py-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16 text-center text-white">
            <div className="animate-pulse-glow">
              <div className="text-5xl lg:text-6xl font-black mb-2">10K+</div>
              <div className="text-xl font-semibold opacity-90">Happy Developers</div>
            </div>
            <div>
              <div className="text-5xl lg:text-6xl font-black mb-2 animate-float">99.9%</div>
              <div className="text-xl font-semibold opacity-90">Uptime SLA</div>
            </div>
            <div>
              <div className="text-5xl lg:text-6xl font-black mb-2">0ms</div>
              <div className="text-xl font-semibold opacity-90">Cold Starts</div>
            </div>
            <div className="animate-pulse-glow">
              <div className="text-5xl lg:text-6xl font-black mb-2">🔥</div>
              <div className="text-xl font-semibold opacity-90">Production Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="glass max-w-2xl mx-auto p-12 lg:p-20 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/30 animate-float-slow">
            <div className="text-5xl mb-8 animate-bounce">🚀</div>
            <h2 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-gray-900 to-slate-700 bg-clip-text text-transparent mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg mx-auto">
              Join 10K+ developers using our production-ready auth solution. 
              Zero config, full control.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link className="btn-primary text-xl px-12 py-6 shadow-2xl">
                Start Building
              </Link>
              <Link className="btn-secondary text-xl px-12 py-6">
                Watch Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
