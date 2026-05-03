import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-50 dark:bg-bg-dark transition-colors duration-300">
      {/* Background Orbs */}
      <div className="bg-glow-orb top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-400/20 dark:bg-indigo-600/10"></div>
      <div className="bg-glow-orb bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-400/20 dark:bg-purple-600/10"></div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 dark:bg-white/5 dark:border-white/10 text-xs font-semibold text-indigo-500 mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          WELCOME SOFTWARE SOLUTIONS
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-8"
        >
          Empowering Your <br className="hidden sm:block" />
          <span className="text-gradient">Digital Future</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 sm:mb-12 leading-relaxed px-4"
        >
          Leading IT Training & Software Solutions provider in Tiruchengode. We specialize in professional training and premium digital transformations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6"
        >
          <a id="hero-explore-btn" href="#services" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/20 border border-indigo-400/50 hover:bg-indigo-700 transition-all text-center">
            Explore Courses
          </a>
          <a id="hero-contact-btn" href="#contact" className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white rounded-xl font-semibold backdrop-blur-md hover:bg-slate-50 dark:hover:bg-white/10 transition-all text-center shadow-sm dark:shadow-none">
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
