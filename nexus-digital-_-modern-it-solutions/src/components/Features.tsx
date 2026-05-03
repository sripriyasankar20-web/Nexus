import { motion } from 'motion/react';
import { Rocket, GraduationCap, Laptop, Users, ShieldCheck, HeartPulse } from 'lucide-react';

const features = [
  {
    title: 'Industry Experts',
    desc: 'Learn from developers with 10+ years of real-world software engineering experience.',
    icon: Users
  },
  {
    title: 'Modern Labs',
    desc: 'Access to high-end infrastructure and latest software tools for practical exposure.',
    icon: Laptop
  },
  {
    title: 'Placement Cell',
    desc: 'Specialized training for campus interviews and direct placement in top MNCs.',
    icon: GraduationCap
  },
  {
    title: 'Lifetime Support',
    desc: 'Post-course mentorship and guidance for project development and career growth.',
    icon: HeartPulse
  },
  {
    title: 'Project-Based',
    desc: 'Real-time project development to ensure you are industry-ready from day one.',
    icon: Rocket
  },
  {
    title: 'Certifications',
    desc: 'ISO 9001:2015 certified training ensuring the highest quality of education.',
    icon: ShieldCheck
  }
];

export default function Features() {
  return (
    <section className="py-24 dark:bg-bg-dark bg-slate-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">Why Choose <span className="text-brand-secondary">WelcomeTech</span></h2>
          <div className="h-1 w-20 bg-indigo-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm dark:bg-white/5 dark:border-white/10 dark:shadow-none flex items-center justify-center shrink-0 group-hover:border-indigo-400 group-hover:bg-indigo-400/5 transition-all text-slate-400 group-hover:text-indigo-400">
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 tracking-tight">{feature.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
