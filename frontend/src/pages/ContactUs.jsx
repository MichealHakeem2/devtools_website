import { useState } from "react";
import { Send, Lightbulb, Bug, MessageSquare, Handshake, Clock, Mail } from "lucide-react";

export function ContactUs() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      const API_URL = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${API_URL}/api/guest/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: data.message || "Your message has been sent successfully!" });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({ type: "error", message: data.error || "Failed to send message. Please try again." });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-100 light:text-zinc-900 mb-4 tracking-tight">
          Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Touch</span>
        </h1>
        <p className="text-xl text-zinc-400 light:text-zinc-600 max-w-2xl mx-auto">
          We'd love to hear from you! Send us your feedback, suggestions, or questions.
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-3 lg:gap-12">
        {/* Form Section */}
        <div className="lg:col-span-2 mb-12 lg:mb-0">
          <div className="bg-zinc-900/50 light:bg-white backdrop-blur-md rounded-2xl border border-zinc-800 light:border-zinc-200 p-8 shadow-xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">Contact Form</h2>
              <p className="text-zinc-400 light:text-zinc-600 mt-2">Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>

            {status.message && (
              <div className={`p-4 rounded-xl mb-6 text-sm font-medium ${status.type === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 light:bg-emerald-50 light:text-emerald-700 light:border-emerald-200" : "bg-red-500/10 text-red-400 border border-red-500/20 light:bg-red-50 light:text-red-700 light:border-red-200"}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-zinc-300 light:text-zinc-700">Name <span className="text-indigo-400">*</span></label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 light:bg-zinc-50 border border-zinc-800 light:border-zinc-300 rounded-xl px-4 py-3 text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600 light:placeholder:text-zinc-400"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-300 light:text-zinc-700">Email <span className="text-indigo-400">*</span></label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 light:bg-zinc-50 border border-zinc-800 light:border-zinc-300 rounded-xl px-4 py-3 text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600 light:placeholder:text-zinc-400"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-zinc-300 light:text-zinc-700">Subject <span className="text-zinc-500 light:text-zinc-400 text-xs ml-1">(Optional)</span></label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-zinc-950 light:bg-zinc-50 border border-zinc-800 light:border-zinc-300 rounded-xl px-4 py-3 text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600 light:placeholder:text-zinc-400"
                  placeholder="What's this about?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-300 light:text-zinc-700">Message <span className="text-indigo-400">*</span></label>
                <textarea
                  id="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-zinc-950 light:bg-zinc-50 border border-zinc-800 light:border-zinc-300 rounded-xl px-4 py-3 text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-zinc-600 light:placeholder:text-zinc-400 resize-y"
                  placeholder="Tell us what's on your mind..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto px-8 py-3.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar Information */}
        <div className="space-y-6">
          
          <div className="bg-zinc-900/50 light:bg-white backdrop-blur-md rounded-2xl border border-zinc-800 light:border-zinc-200 p-8 shadow-sm">
            <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-900 mb-6 flex items-center gap-2">
              Why Contact Us?
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-yellow-500/10 light:bg-yellow-500/20 border border-yellow-500/20 light:border-yellow-500/30 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-5 h-5 text-yellow-400 light:text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-200 light:text-zinc-800">Feature Requests</h4>
                  <p className="text-sm text-zinc-400 light:text-zinc-500 mt-1">Suggest new tools or improvements for us to build</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 light:bg-emerald-500/20 border border-emerald-500/20 light:border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                  <Bug className="w-5 h-5 text-emerald-400 light:text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-200 light:text-zinc-800">Bug Reports</h4>
                  <p className="text-sm text-zinc-400 light:text-zinc-500 mt-1">Found a glitch? Help us fix issues you encounter</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 light:bg-blue-500/20 border border-blue-500/20 light:border-blue-500/30 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-blue-400 light:text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-200 light:text-zinc-800">General Feedback</h4>
                  <p className="text-sm text-zinc-400 light:text-zinc-500 mt-1">Share your overall thoughts and ideas</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 light:bg-purple-500/20 border border-purple-500/20 light:border-purple-500/30 flex items-center justify-center flex-shrink-0">
                  <Handshake className="w-5 h-5 text-purple-400 light:text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-200 light:text-zinc-800">Partnership</h4>
                  <p className="text-sm text-zinc-400 light:text-zinc-500 mt-1">Collaborate, advertise, or sponsor the platform</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-zinc-900/50 light:bg-white backdrop-blur-md rounded-2xl border border-zinc-800 light:border-zinc-200 p-6 flex gap-4 items-center shadow-sm">
             <div className="w-12 h-12 rounded-full bg-indigo-500/10 light:bg-indigo-500/20 border border-indigo-500/20 light:border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-indigo-400 light:text-indigo-600" />
             </div>
             <div>
               <h4 className="font-bold text-zinc-100 light:text-zinc-900">Response Time</h4>
               <p className="text-sm text-zinc-400 light:text-zinc-500 mt-1">We typically respond within 24-48 hours during business days.</p>
             </div>
          </div>

          <div className="bg-zinc-900/50 light:bg-white backdrop-blur-md rounded-2xl border border-zinc-800 light:border-zinc-200 p-6 shadow-sm">
             <div className="flex gap-4 items-center mb-2">
               <div className="w-12 h-12 rounded-full bg-zinc-800 light:bg-zinc-100 border border-zinc-700 light:border-zinc-200 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-zinc-300 light:text-zinc-600" />
               </div>
               <div>
                 <h4 className="font-bold text-zinc-100 light:text-zinc-900">Email Us Directly</h4>
                 <p className="text-sm text-zinc-400 light:text-zinc-500">Prefer email? Reach out to us at:</p>
               </div>
             </div>
             <a href="mailto:foremonee@gmail.com" className="block text-indigo-400 light:text-indigo-600 hover:text-indigo-300 light:hover:text-indigo-800 font-medium transition-colors ml-16">
               foremonee@gmail.com
             </a>
          </div>
          
          <p className="text-xs text-center text-zinc-500 light:text-zinc-500 px-4">
            Your privacy is important to us. We'll never share your information with third parties.
          </p>

        </div>
      </div>

      {/* Developer CTA Section */}
      <div className="mt-16 bg-gradient-to-r from-zinc-900 to-zinc-950 light:from-indigo-50 light:to-indigo-100 rounded-3xl border border-zinc-800 light:border-indigo-200 p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 light:bg-indigo-300/30 rounded-full blur-3xl mix-blend-screen light:mix-blend-multiply pointer-events-none"></div>
        
        <div className="relative z-10 max-w-xl text-center md:text-left">
          <h2 className="text-3xl font-bold text-zinc-100 light:text-zinc-900 mb-2">Reach to Developer</h2>
          <p className="text-zinc-400 light:text-zinc-600">
            Direct communication with our engineering team for deep technical inquiries, 
            API integrations, or major architectural collaboration.
          </p>
        </div>
        <div className="relative z-10">
          <button 
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="px-8 py-4 bg-zinc-100 light:bg-white hover:bg-white light:hover:bg-zinc-50 text-black font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 w-full md:w-auto whitespace-nowrap"
          >
            Send Developer Feedback
          </button>
        </div>
      </div>

    </div>
  );
}
