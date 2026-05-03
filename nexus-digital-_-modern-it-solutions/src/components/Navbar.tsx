import { motion } from 'motion/react';
import { Menu, X, Cpu, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  theme?: 'dark' | 'light';
  toggleTheme?: () => void;
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-4 glass' 
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white/80 rounded-sm"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">Welcome<span className="text-indigo-400">Tech</span></span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          
          <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-2" />

          {toggleTheme && (
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 hover:text-indigo-600 dark:bg-white/5 dark:border-white/10 dark:text-slate-400 dark:hover:text-white transition-all"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          <motion.a
            id="nav-get-started-btn"
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2.5 bg-indigo-600 text-white dark:bg-white dark:text-black text-sm font-semibold rounded-full hover:shadow-lg transition-all"
          >
            Get Started
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 lg:hidden">
          {toggleTheme && (
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg glass dark:text-slate-400 text-slate-600"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}
          <button 
            className="text-slate-900 dark:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden absolute top-full left-0 right-0 glass border-t border-slate-100 dark:border-white/5 py-8 px-6 space-y-6 shadow-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/90"
        >
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-slate-800 dark:text-white hover:text-indigo-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-6 border-t border-slate-100 dark:border-white/10">
            <a 
              href="#contact" 
              onClick={() => setIsOpen(false)} 
              className="block w-full py-4 rounded-2xl bg-indigo-600 text-white font-bold text-lg text-center shadow-lg shadow-indigo-600/20 active:scale-95 transition-all"
            >
              Get Started
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
