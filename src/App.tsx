/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Youtube, Instagram, Music2, Mail, Phone, ShieldCheck, LogIn, ExternalLink } from "lucide-react";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (email === "mwachikos@gmail.com" && password === "chikomedia") {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 p-8 rounded-2xl shadow-2xl w-full max-w-md text-center border border-zinc-800"
        >
          <div className="relative inline-block mb-6">
            <img
              src="https://res.cloudinary.com/dluecf4wg/image/upload/v1775835152/IMG_3551.JPG_oyjky8.jpg"
              className="w-28 h-28 rounded-full mx-auto border-4 border-blue-500 object-cover shadow-lg"
              alt="Chiko Mwachiko"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-2 -right-2 bg-blue-500 p-1.5 rounded-full border-4 border-zinc-900">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mb-2 tracking-tight">Secure Access</h2>
          <p className="text-zinc-400 text-sm mb-8">Official Profile of Chiko Mwachiko</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="text-left">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1 block ml-1">Email Address</label>
              <input
                type="email"
                placeholder="mwachikos@gmail.com"
                className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="text-left">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1 block ml-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <AnimatePresence>
              {error && (
                <motion.p 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-red-400 text-sm font-medium"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
            >
              <LogIn className="w-5 h-5" />
              Sign In
            </button>
          </form>
          
          <p className="mt-8 text-zinc-600 text-xs">
            © 2026 Chiko Media. All rights reserved.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-900/40 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto p-6 md:p-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-zinc-800 shadow-2xl relative overflow-hidden"
        >
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-12">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-2 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                  CHIKO MWACHIKO
                </h1>
                <div className="flex items-center gap-2 text-blue-400 font-bold tracking-widest text-sm uppercase">
                  <span className="w-8 h-[2px] bg-blue-400" />
                  CEO, CHIKO MEDIA
                </div>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 text-xl text-zinc-400 leading-relaxed max-w-xl"
              >
                Visionary media executive and creative leader driving innovation in digital storytelling and global media landscapes.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
              className="relative shrink-0"
            >
              <img
                src="https://res.cloudinary.com/dluecf4wg/image/upload/v1775835152/IMG_3551.JPG_oyjky8.jpg"
                className="w-40 h-40 md:w-48 md:h-48 rounded-2xl object-cover border-2 border-zinc-700 shadow-2xl"
                alt="profile"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-4 -left-4 bg-zinc-900 border border-zinc-800 p-3 rounded-xl shadow-xl">
                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Status</div>
                <div className="flex items-center gap-2 text-green-400 text-sm font-bold">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Verified Official
                </div>
              </div>
            </motion.div>
          </div>

          {/* Info Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-zinc-500 text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Mail className="w-5 h-5 text-zinc-400 group-hover:text-blue-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase font-bold">Email</div>
                    <div className="text-zinc-200">mwachikos@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-zinc-400 group-hover:text-blue-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase font-bold">Direct Line</div>
                    <div className="text-zinc-200">+255 653 810 500</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Platforms */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-zinc-500 text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                Official Platforms
              </h2>
              <div className="flex flex-col gap-3">
                <a 
                  href="http://www.youtube.com/@chikomedia2026" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/50 hover:bg-red-600/20 border border-zinc-700 hover:border-red-500/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Youtube className="w-5 h-5 text-red-500" />
                    <span className="font-bold">YouTube</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-red-400" />
                </a>

                <a 
                  href="https://www.tiktok.com/@chikoswahiba" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/50 hover:bg-white/10 border border-zinc-700 hover:border-white/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Music2 className="w-5 h-5 text-white" />
                    <span className="font-bold">TikTok</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-white/50" />
                </a>

                <a 
                  href="https://www.instagram.com/chiqo_appetizer" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/50 hover:bg-pink-600/20 border border-zinc-700 hover:border-pink-500/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-pink-500" />
                    <span className="font-bold">Instagram</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-pink-400" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* AI Assistant Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-16 pt-12 border-t border-zinc-800"
          >
            <div className="bg-zinc-800/30 p-6 rounded-2xl flex items-center gap-6 border border-zinc-700/50">
              <div className="relative shrink-0">
                <img
                  src="https://res.cloudinary.com/dluecf4wg/image/upload/v1775835152/IMG_3551.JPG_oyjky8.jpg"
                  className="w-16 h-16 rounded-full border-2 border-blue-500/50"
                  alt="ai"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-zinc-900 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                </div>
              </div>
              <div>
                <h3 className="text-blue-400 font-bold text-sm mb-1">Chiko AI Assistant</h3>
                <p className="text-zinc-300 italic">"Hello, I am Chiko AI. Welcome to the official digital headquarters of Chiko Media. How can I assist you today?"</p>
              </div>
            </div>
          </motion.div>

          {/* Footer Logo */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-zinc-600 text-xs font-medium tracking-widest">
              © 2026 CHIKO MEDIA. ALL RIGHTS RESERVED.
            </p>
            <img
              src="https://res.cloudinary.com/dluecf4wg/image/upload/v1775835195/Chiko_Media_Slogan_02_logo_clean_hliqzh.png"
              className="w-24 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              alt="Chiko Media Logo"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
