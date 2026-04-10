import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setLoading(false);
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/50 to-indigo-50/30 relative overflow-hidden">
      {/* Hero */}
      <section className="relative py-28 lg:py-36 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.1),rgba(99,102,241,0.08))]">
        <div className="particles absolute inset-0 opacity-50"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-slate-900 via-gray-900 to-slate-800 bg-clip-text text-transparent drop-shadow-2xl mb-6">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-600 max-w-3xl mx-auto leading-relaxed backdrop-blur-sm">
            We'd love to hear from you. Drop us a message and our team will respond within 24 hours.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 -mt-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Success Message */}
          {submitted && (
            <div className="glass mb-12 p-8 lg:p-12 rounded-3xl shadow-2xl backdrop-blur-xl border border-emerald-400/30 animate-float">
              <div className="flex items-center justify-center gap-4 text-emerald-700 mb-4">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl p-4 flex items-center justify-center animate-pulse-glow">
                  <span className="text-3xl">✓</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-lg">We've received your message and will get back to you within 24 hours.</p>
                </div>
              </div>
            </div>
          )}

          {/* Contact Form */}
          <div className="glass p-8 lg:p-12 xl:p-16 rounded-4xl shadow-2xl backdrop-blur-2xl border border-white/20 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Name */}
                <div>
                  <label className="block text-slate-700 font-semibold text-xl mb-4">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-slate-400">👤</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-16 pr-6 py-5 text-lg border-2 border-slate-200 rounded-3xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/30 bg-white/60 backdrop-blur-sm hover:shadow-xl transition-all duration-300 placeholder-slate-400"
                      placeholder="What's your name?"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-slate-700 font-semibold text-xl mb-4">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-slate-400">📧</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-16 pr-6 py-5 text-lg border-2 border-slate-200 rounded-3xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/30 bg-white/60 backdrop-blur-sm hover:shadow-xl transition-all duration-300 placeholder-slate-400"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-slate-700 font-semibold text-xl mb-4">
                  Subject
                </label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-slate-400">📋</span>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full pl-16 pr-6 py-5 text-lg border-2 border-slate-200 rounded-3xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/30 bg-white/60 backdrop-blur-sm hover:shadow-xl transition-all duration-300 placeholder-slate-400"
                    placeholder="What's this about?"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-slate-700 font-semibold text-xl mb-4">
                  Tell us more
                </label>
                <div className="relative">
                  <span className="absolute left-5 top-6 text-2xl text-slate-400">💬</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full pl-16 pt-10 pr-6 py-5 text-lg border-2 border-slate-200 rounded-3xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/30 bg-white/60 backdrop-blur-sm hover:shadow-xl transition-all duration-300 resize-vertical placeholder-slate-400"
                    placeholder="Share the details - we're all ears!"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:via-teal-600 hover:to-emerald-700 text-white font-black text-xl py-7 px-12 rounded-3xl shadow-2xl hover:shadow-3xl disabled:opacity-60 disabled:cursor-not-allowed transform hover:-translate-y-1 transition-all duration-300 group"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <div className="w-8 h-8 border-3 border-white/30 border-t-white rounded-2xl animate-spin group-hover:animate-spin-faster"></div>
                    <span>Sending your message...</span>
                  </span>
                ) : (
                  <>
                    <span className="flex items-center gap-3">
                      ✉️ Send Message
                    </span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
            {[
              {
                icon: "📧",
                title: "Email Us",
                content: "hello@saasapp.com",
                link: "mailto:hello@saasapp.com"
              },
              {
                icon: "📞",
                title: "Call Us",
                content: "+1 (555) 123-4567",
                link: "tel:+15551234567"
              },
              {
                icon: "🗺️",
                title: "Visit Us",
                content: "123 Developer St, Tech City, CA 94105",
                link: "#"
              }
            ].map((contact, i) => (
              <div 
                key={i} 
                className="glass p-8 lg:p-10 rounded-3xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-white/20 backdrop-blur-xl animate-stagger cursor-pointer group"
                style={{animationDelay: `${i * 100}ms`}}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform backdrop-blur-xl border-2 border-emerald-400/30 shadow-xl">
                  <span>{contact.icon}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 text-center group-hover:text-emerald-600 transition-colors">{contact.title}</h3>
                <p className="text-lg text-slate-700 text-center leading-relaxed">{contact.content}</p>
                <a href={contact.link} className="block mt-6 text-emerald-600 font-bold text-center hover:underline transition-all group-hover:translate-x-2">
                  Get in touch →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
