import { motion } from 'motion/react';
import { Layout, Smartphone, Palette, Code, Terminal, PencilRuler, BookOpen, Rocket } from 'lucide-react';

const services = [
  {
    title: 'Full Stack Dev',
    desc: 'Comprehensive training in modern web technologies like React, Node.js, and MongoDB.',
    icon: Code,
    color: 'from-indigo-500/20 text-indigo-400 hover:border-indigo-500/50'
  },
  {
    title: 'Software Solutions',
    desc: 'Custom software development, ERP systems, and enterprise mobile applications.',
    icon: Layout,
    color: 'from-purple-500/20 text-purple-400 hover:border-purple-500/50'
  },
  {
    title: 'UI/UX Design',
    desc: 'Professional UI/UX courses covering Figma, user research, and prototyping.',
    icon: PencilRuler,
    color: 'from-orange-500/20 text-orange-400 hover:border-orange-500/50'
  },
  {
    title: 'AI & Data Science',
    desc: 'Advanced training in Python, Machine Learning, and Data Analytics.',
    icon: Terminal,
    color: 'from-emerald-500/20 text-emerald-400 hover:border-emerald-500/50'
  },
  {
    title: 'IT Certification',
    desc: 'Industrial-grade certifications in MS Office, Tally Prime, and Digital Marketing.',
    icon: BookOpen,
    color: 'from-blue-500/20 text-blue-400 hover:border-blue-500/50'
  },
  {
    title: 'Placement Cell',
    desc: 'Dedicated career support with interview prep and direct recruitment ties.',
    icon: Rocket,
    color: 'from-pink-500/20 text-pink-400 hover:border-pink-500/50'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 dark:bg-bg-dark bg-white border-t dark:border-white/5 border-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Our <span className="text-gradient">Expertise</span></h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm md:text-base">From professional IT training to enterprise-grade software development, we bridge the gap between education and industry.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className={`p-6 glass group ${service.color} transition-all hover:shadow-2xl hover:shadow-indigo-500/10 cursor-default`}
            >
              <div className="w-10 h-10 dark:bg-white/5 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-xs">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
