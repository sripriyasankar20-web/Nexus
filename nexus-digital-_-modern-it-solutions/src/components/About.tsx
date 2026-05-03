import { motion } from 'motion/react';
import { CheckCircle2, Award, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-bg-dark relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative px-4 sm:px-0"
        >
          {/* Main Photo Placeholder */}
          <div className="relative z-10 w-full aspect-[4/3] sm:aspect-square rounded-[2rem] sm:rounded-[3rem] overflow-hidden glass shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
              alt="Team collaboration" 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60" />
          </div>

          {/* Floating Experience Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-2 sm:-bottom-10 sm:-right-10 z-20 glass px-6 sm:px-8 py-4 sm:py-6 rounded-2xl flex items-center gap-4 shadow-xl scale-90 sm:scale-100"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-indigo-600 flex items-center justify-center">
              <Award className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">10+ Years</div>
              <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-widest">Experience</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 text-indigo-500 font-bold text-sm uppercase tracking-[0.2em]">
            <Zap className="w-4 h-4" /> Who we are
          </div>
          
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight">
            Leading the Way in <span className="text-gradient">IT Training</span>
          </h2>
          
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            Welcome Software Solutions Pvt Ltd, located in Tiruchengode, is a premier IT training institute and software development company. We are committed to nurturing talent and providing high-quality software solutions to businesses across the region.
          </p>

          <ul className="space-y-4">
            {[
              'ISO 9001:2015 Certified Institution',
              'Hands-on Practical Training Sessions',
              'Experienced Software Architects as Trainers',
              '100% Placement Assistance with MNCs'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>

          <button className="px-8 py-4 rounded-full glass text-slate-900 dark:text-white font-bold hover:bg-indigo-600 hover:text-white transition-all shadow-lg">
            More About Us
          </button>
        </motion.div>
      </div>
    </section>

  );
}
