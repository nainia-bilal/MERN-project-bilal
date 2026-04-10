export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/50 to-emerald-50/30">
      {/* Hero Section */}
      <section className="relative gradient-hero py-28 lg:py-36">
        <div className="particles absolute inset-0"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-white via-indigo-100 to-white bg-clip-text text-transparent drop-shadow-2xl mb-6 animate-stagger">
            About SaaSApp
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-white/95 max-w-3xl mx-auto leading-relaxed backdrop-blur-sm">
            The authentication platform built for modern development teams.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-24">
            <h2 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
              Our Mission
            </h2>
            <p className="text-xl lg:text-2xl text-slate-600 leading-relaxed">
              Deliver the world's most secure, scalable, and developer-friendly authentication platform. 
              Eliminate complexity while maintaining enterprise-grade security.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="glass p-10 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/30 animate-stagger">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl animate-pulse-glow">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-slate-900 mb-3">Zero Friction Auth</h3>
                    <p className="text-xl text-slate-600 leading-relaxed">
                      Copy-paste implementation with full TypeScript support. 
                      Works with any stack, scales to any size.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass p-10 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/30 animate-stagger delay-200">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl animate-pulse-glow">
                    <span className="text-2xl">🛡️</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-slate-900 mb-3">Enterprise Security</h3>
                    <p className="text-xl text-slate-600 leading-relaxed">
                      Battle-tested encryption, comprehensive audit logs, 
                      and compliance-ready by design.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              {[
                { num: "10K+", label: "Active Users", color: "from-indigo-500" },
                { num: "50+", label: "Team Members", color: "from-emerald-500" },
                { num: "99.9%", label: "Uptime", color: "from-purple-500" },
                { num: "1M+", label: "Auth Calls", color: "from-orange-500" }
              ].map((stat, i) => (
                <div key={i} className="glass p-8 rounded-2xl text-center backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-stagger" style={{animationDelay: `${i * 100}ms`}}>
                  <div className={`text-4xl font-black bg-gradient-to-r ${stat.color} to-purple-600 bg-clip-text text-transparent mb-3 animate-glow`}>
                    {stat.num}
                  </div>
                  <p className="text-lg font-semibold text-slate-700">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-slate-900/5 to-indigo-900/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
              Built by Experts
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Our team combines decades of experience in authentication, 
              security, and full-stack development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Founder & CEO",
                image: "👩‍💼",
                bio: "15+ years building scalable auth systems at FAANG companies"
              },
              {
                name: "Mike Rodriguez",
                role: "CTO",
                image: "👨‍💻",
                bio: "Ex-Head of Security at Stripe, passionate about developer tools"
              },
              {
                name: "Emma Patel",
                role: "Head of Design",
                image: "👩‍🎨",
                bio: "Award-winning designer creating intuitive developer experiences"
              }
            ].map((member, i) => (
              <div key={i} className="glass p-8 rounded-3xl text-center backdrop-blur-xl border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4 group animate-stagger" style={{animationDelay: `${i * 150}ms`}}>
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-slate-100 to-indigo-100 rounded-3xl flex items-center justify-center text-6xl shadow-2xl group-hover:scale-110 transition-transform duration-300">
                  {member.image}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{member.name}</h3>
                <p className="text-lg font-semibold text-slate-700 mb-4">{member.role}</p>
                <p className="text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
