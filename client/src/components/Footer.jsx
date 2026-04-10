import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-950 border-t border-slate-800/50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent mb-4 block hover:animate-glow">
              SaaSApp
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-sm mb-6">
              Production-ready authentication for modern MERN applications. 
              Built for scale, designed for developers.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              {[
                { icon: "𝕏", href: "https://x.com" },
                { icon: "📘", href: "https://facebook.com" },
                { icon: "📷", href: "https://instagram.com" },
                { icon: "💼", href: "https://linkedin.com" }
              ].map(({ icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="group w-12 h-12 bg-slate-800/50 hover:bg-slate-700/70 rounded-2xl backdrop-blur-xl flex items-center justify-center text-xl transition-all duration-300 hover:scale-110 hover:shadow-xl border border-slate-700/50"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${href}`}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-indigo-400 to-emerald-400 rounded-full animate-pulse"></span>
              Product
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Features", href: "/features" },
                { label: "Pricing", href: "/pricing" },
                { label: "Documentation", href: "/docs" },
                { label: "Changelog", href: "/changelog" }
              ].map((item, i) => (
                <li key={i}>
                  <a href={item.href} className="text-slate-400 hover:text-white font-medium group transition-all duration-300 flex items-center gap-2 hover:translate-x-2">
                    <span className="w-1.5 h-1.5 bg-slate-400 group-hover:bg-indigo-400 rounded-full transition-colors"></span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-emerald-400 rounded-full animate-pulse"></span>
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Careers", href: "/careers" },
                { label: "Press", href: "/press" }
              ].map((item, i) => (
                <li key={i}>
                  <a href={item.href} className="text-slate-400 hover:text-white font-medium group transition-all duration-300 flex items-center gap-2 hover:translate-x-2">
                    <span className="w-1.5 h-1.5 bg-slate-400 group-hover:bg-purple-400 rounded-full transition-colors"></span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-1">
            <h4 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-pulse"></span>
              Newsletter
            </h4>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Get the latest updates on new features, performance improvements, 
              and developer tools.
            </p>
            <div className="glass p-4 rounded-2xl border border-slate-700/50 backdrop-blur-xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-5 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all backdrop-blur-sm hover:shadow-lg"
                />
                <button className="btn-primary px-8 py-3.5 text-sm font-bold whitespace-nowrap shadow-xl hover:shadow-2xl">
                  Subscribe
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              ✅ No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/50 pt-10 mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="glass px-6 py-3 rounded-2xl backdrop-blur-xl border border-slate-700/50 text-sm">
            <Link to="/" className="text-slate-400 hover:text-white font-medium">
              SaaSApp Auth
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-6 justify-center md:justify-end text-sm text-slate-500">
            {[
              "Privacy Policy",
              "Terms of Service",
              "Cookie Policy",
              "Security"
            ].map((item, i) => (
              <Link 
                key={i}
                to={`/${item.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                className="hover:text-slate-300 font-medium transition-colors hover:underline decoration-slate-700/50"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-12 pt-12 border-t border-slate-800/30">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} SaaSApp Auth. Built with ❤️ for developers worldwide. 
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
