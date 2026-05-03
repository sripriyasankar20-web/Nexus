import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 dark:bg-bg-dark bg-white border-t dark:border-white/5 border-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6"
          >
            Start Your <span className="text-gradient">Journey</span>
          </motion.h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mb-8 sm:mb-12">
            Have questions about our courses or need a custom software solution? Reach out to our experts today.
          </p>

          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl glass flex items-center justify-center shrink-0">
                <Mail className="text-indigo-500 w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base text-slate-900 dark:text-white font-bold">Email Us</div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">info@welcometech.in</div>
              </div>
            </div>
            
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl glass flex items-center justify-center shrink-0">
                <Phone className="text-indigo-500 w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base text-slate-900 dark:text-white font-bold">Call Us</div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">+91 97891 91919</div>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl glass flex items-center justify-center shrink-0">
                <MapPin className="text-indigo-500 w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base text-slate-900 dark:text-white font-bold">Visit Us</div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">31, 2nd Floor, Sengunthar Complex, Tiruchengode, Namakkal - 637211</div>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass p-6 sm:p-8 md:p-12 rounded-3xl"
        >
          <form className="space-y-4 sm:space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="john@example.com"
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">Message</label>
              <textarea 
                rows={4}
                required
                placeholder="How can we help?"
                className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              ></textarea>
            </div>

            <button className="w-full py-4 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20">
              Send Message
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>

  );
}
