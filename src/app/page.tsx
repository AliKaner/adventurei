"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sword, Shield, Map as MapIcon, Users, ChevronRight, Play } from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <main className="relative flex flex-col items-center justify-between overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center px-4">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="Adventure Hero Background"
            fill
            priority
            className="object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0a0a0a]/80 to-[#0a0a0a]" />
        </div>

        {/* Content */}
        <motion.div 
          className="relative z-10 text-center max-w-4xl"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Beta Access Now Open</span>
          </motion.div>
          
          <motion.h1 
            variants={fadeIn}
            className="text-6xl md:text-8xl font-bold mb-6 tracking-tight text-glow"
          >
            Adventurei
          </motion.h1>
          
          <motion.p 
            variants={fadeIn}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Forge your legend in a world where magic and steel collide. Explore untamed wilderness, 
            conquer ancient dungeons, and build your legacy.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group relative px-8 py-4 bg-primary text-black font-bold rounded-xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(245,158,11,0.4)]">
              <span className="relative z-10 flex items-center gap-2">
                Start Your Quest <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
            <button className="px-8 py-4 glass text-white font-bold rounded-xl transition-all hover:bg-white/10 flex items-center gap-2">
              <Play className="w-5 h-5 fill-current" /> Watch Trailer
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Elements (Decorative) */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-8 text-gray-400 opacity-50">
          <div className="flex flex-col items-center gap-2">
            <div className="w-px h-12 bg-gray-700" />
            <span className="text-xs uppercase tracking-[0.2em] vertical-text">Scroll</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative w-full py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Unleash Your Potential</h2>
            <p className="text-gray-400">Master the arts of combat, magic, and exploration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sword, title: "Combat Mastery", desc: "Dynamic real-time combat system with hundreds of weapons." },
              { icon: Shield, title: "Deep Strategy", desc: "Build your character's skills and adapt to any challenge." },
              { icon: MapIcon, title: "Vast World", desc: "Seamless open world with diverse biomes and secrets." },
              { icon: Users, title: "Multiplayer", desc: "Join forces with other heroes or compete in the arena." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl glass hover:bg-white/5 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative w-full py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 translate-y-24" />
        <div className="relative z-10 max-w-4xl mx-auto glass p-12 md:p-20 rounded-[3rem] text-center border-white/10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to begin?</h2>
          <p className="text-xl text-gray-300 mb-10">The realm of Adventurei awaits your arrival. Forge your destiny today.</p>
          <button className="px-12 py-5 bg-white text-black font-black text-xl rounded-2xl hover:scale-105 transition-transform">
            Join the Adventure
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 px-4 border-t border-white/5 bg-[#050505]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-bold text-glow">Adventurei</div>
          <div className="flex gap-8 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
          <div className="text-gray-500 text-xs">
            © 2026 Adventurei Studios. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
