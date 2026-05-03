import { Cpu, Twitter, Linkedin, Github, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="dark:bg-bg-dark bg-white pt-16 pb-12 border-t dark:border-white/5 border-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Grid - Single column on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-12 mb-16 text-center sm:text-left">
          
          {/* Logo & Description Section */}
          <div className="flex flex-col items-center sm:items-start space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Cpu className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-black text-2xl tracking-tight text-slate-900 dark:text-white uppercase">
                Welcome<span className="text-indigo-500">Tech</span>
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs mx-auto sm:mx-0">
              Welcome Software Solutions Pvt Ltd is Your Partner in Professional IT Excellence. Leading Training Institute in Tiruchengode.
            </p>
            {/* Social Icons - Stacked below description on mobile */}
            <div className="flex items-center justify-center sm:justify-start gap-4">
              {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-11 h-11 rounded-xl glass border border-slate-100 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-indigo-500 hover:border-indigo-500/50 transition-all shadow-sm active:scale-90"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Courses Section */}
          <div className="flex flex-col">
            <h4 className="text-slate-900 dark:text-white font-bold mb-8 text-sm uppercase tracking-[0.2em]">Courses</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-600 dark:text-slate-400">
              {['Full Stack Development', 'UI/UX Design', 'Python & AI', 'Tally Prime'].map(item => (
                <li key={item}>
                  <a href="#" className="hover:text-indigo-500 transition-colors inline-block">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Section */}
          <div className="flex flex-col">
            <h4 className="text-slate-900 dark:text-white font-bold mb-8 text-sm uppercase tracking-[0.2em]">Solutions</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-600 dark:text-slate-400">
              {['Web Systems', 'Mobile Apps', 'ERP Development', 'Cloud Services'].map(item => (
                <li key={item}>
                  <a href="#" className="hover:text-indigo-500 transition-colors inline-block">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Section */}
          <div className="flex flex-col">
            <h4 className="text-slate-900 dark:text-white font-bold mb-8 text-sm uppercase tracking-[0.2em]">Location</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-loose mx-auto sm:mx-0 max-w-[220px] sm:max-w-none">
              31, 2nd Floor, Sengunthar Complex,<br />
              Tiruchengode, Namakkal - 637211.<br />
              Tamil Nadu, India.
            </p>
          </div>
        </div>

        {/* Bottom Section: Copyright & Links */}
        <div className="pt-12 border-t dark:border-white/5 border-slate-100 flex flex-col items-center justify-center gap-8">
          <p className="text-slate-500 dark:text-slate-400 text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-center max-w-xs sm:max-w-none leading-relaxed">
            &copy; {new Date().getFullYear()} WELCOME SOFTWARE SOLUTIONS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-10 text-slate-500 dark:text-slate-400 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-indigo-500 transition-all hover:tracking-[0.3em]">Twitter</a>
            <a href="#" className="hover:text-indigo-500 transition-all hover:tracking-[0.3em]">Inquiries</a>
          </div>
        </div>
      </div>
    </footer>

  );
}
