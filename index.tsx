import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, Variants, useScroll, useTransform, MotionValue } from 'framer-motion';
import { 
  ArrowRight, 
  ShoppingBag, 
  Megaphone, 
  Share2, 
  CheckCircle, 
  Mail, 
  Github, 
  Twitter, 
  Instagram, 
  Linkedin,
  Code2,
  Send,
  Menu,
  X,
  Smartphone,
  Phone,
  Globe,
  Zap,
  Loader2,
  AlertCircle,
  Sun,
  Moon
} from 'lucide-react';

// --- Components ---

// Custom Logo Component (124)
const Logo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Blue Shape: '1' and top arch of '2' */}
    <path 
      d="M 22 85 V 32 H 16 V 24 H 22 C 22 10 56 10 56 36 V 48 H 42 V 36 C 42 24 36 24 36 32 V 85 H 22 Z" 
      className="fill-secondary"
    />
    
    {/* Orange Shape: '4' */}
    <rect x="62" y="18" width="14" height="67" className="fill-brand-500" />
    <rect x="30" y="55" width="56" height="12" className="fill-brand-500" />
    <path d="M 30 67 L 62 18 H 76 L 44 67 H 30 Z" className="fill-brand-500" />
  </svg>
);

// Cinematic Portal Ring Animation
const PortalRing = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center z-0">
      
      {/* Core Glow - The warm center */}
      <div className="absolute w-[60vh] h-[60vh] bg-secondary/20 rounded-full blur-[100px] animate-pulse" />

      {/* Primary Ring - The sharp light streak */}
      <div className="absolute w-[80vh] h-[80vh] rounded-full animate-spin-slow opacity-80">
        <div 
          className="w-full h-full rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, #164e63 320deg, #ea580c 360deg)',
            filter: 'blur(15px)',
            maskImage: 'radial-gradient(transparent 60%, black 61%)',
            WebkitMaskImage: 'radial-gradient(transparent 60%, black 61%)'
          }}
        />
      </div>

      {/* Secondary Ring - Counter rotation for complexity */}
      <div className="absolute w-[70vh] h-[70vh] rounded-full animate-reverse-spin opacity-60 mix-blend-multiply dark:mix-blend-screen">
        <div 
          className="w-full h-full rounded-full"
          style={{
            background: 'conic-gradient(from 180deg, transparent 0deg, transparent 200deg, #c2410c 300deg, #fb923c 360deg)',
            filter: 'blur(10px)',
            maskImage: 'radial-gradient(transparent 62%, black 63%)',
            WebkitMaskImage: 'radial-gradient(transparent 62%, black 63%)'
          }}
        />
      </div>

      {/* Outer faint ring */}
      <div className="absolute w-[100vh] h-[100vh] border border-black/5 dark:border-white/5 rounded-full opacity-30 scale-110" />
      
      {/* Bottom fade to integrate with section */}
      <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-zinc-50 dark:from-[#050505] to-transparent z-10" />
    </div>
  );
};

// Exploding Text Character Component
interface ExplodingCharProps {
  char: string;
  progress: MotionValue<number>;
  range: number[]; // Expecting 4 values: [start, startStable, endStable, end]
  randomValues: { x: number; y: number; r: number };
  isDarkMode: boolean;
}

const ExplodingChar: React.FC<ExplodingCharProps> = ({ char, progress, range, randomValues, isDarkMode }) => {
  // Map progress to opacity: 0 -> 1 -> 1 -> 0
  // It enters, locks at opacity 1, then exits
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const blur = useTransform(progress, range, [10, 0, 0, 10]);
  
  // Map progress to position/rotation: scattered -> original -> original -> scattered
  // This creates the "snap and lock" effect where values stay at 0 in the middle
  const x = useTransform(progress, range, [randomValues.x, 0, 0, -randomValues.x]);
  const y = useTransform(progress, range, [randomValues.y, 0, 0, -randomValues.y]);
  const rotate = useTransform(progress, range, [randomValues.r, 0, 0, -randomValues.r]);
  
  // Adjust colors based on theme
  const color = useTransform(
    progress, 
    range, 
    isDarkMode 
      ? ["#71717a", "#ffffff", "#ffffff", "#71717a"] 
      : ["#a1a1aa", "#09090b", "#09090b", "#a1a1aa"]
  ); 

  return (
    <motion.span 
      style={{ opacity, filter: useTransform(blur, b => `blur(${b}px)`), x, y, rotate, color, display: 'inline-block' }}
      className="origin-center font-bold"
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
};

const phrases = [
  "One Move.",
  "Infinite Impact.",
  "Start at One.",
  "Scale to Infinity."
];

// Scroll Bound Hero Text
const ScrollHeroText = ({ scrollYProgress, isDarkMode }: { scrollYProgress: MotionValue<number>, isDarkMode: boolean }) => {
  const phraseData = useMemo(() => {
    return phrases.map(text => {
      return text.split('').map(() => ({
        x: (Math.random() - 0.5) * 800,
        y: (Math.random() - 0.5) * 800,
        r: (Math.random() - 0.5) * 180
      }));
    });
  }, []);

  // Define ranges for each phrase [start, startStable, endStable, end]
  const phraseRanges = [
    [-0.10, 0.00, 0.20, 0.30], // Phrase 1: Visible on load, snaps out 0.2-0.3
    [0.20, 0.30, 0.45, 0.55], // Phrase 2: Snaps in 0.2-0.3, holds, snaps out 0.45-0.55
    [0.45, 0.55, 0.70, 0.80], // Phrase 3: Snaps in 0.45-0.55, holds, snaps out 0.7-0.8
    [0.70, 0.80, 0.95, 1.10]  // Phrase 4: Snaps in 0.7-0.8, holds until near end
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {phrases.map((text, phraseIndex) => {
        const range = phraseRanges[phraseIndex];

        return (
          <div key={phraseIndex} className="absolute inset-0 flex items-center justify-center px-4 pointer-events-none">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-center tracking-tighter leading-tight flex flex-wrap justify-center gap-x-2 gap-y-0 max-w-5xl drop-shadow-2xl">
              {text.split(" ").map((word, wIndex) => (
                <span key={wIndex} className="flex whitespace-nowrap">
                   {word.split("").map((char, cIndex) => {
                     let globalCharIndex = 0;
                     for(let i=0; i<wIndex; i++) globalCharIndex += text.split(" ")[i].length;
                     globalCharIndex += cIndex;

                     const randoms = phraseData[phraseIndex][globalCharIndex] || { x:0, y:0, r:0 };
                     
                     return (
                       <ExplodingChar 
                          key={cIndex} 
                          char={char} 
                          progress={scrollYProgress} 
                          range={range}
                          randomValues={randoms}
                          isDarkMode={isDarkMode}
                       />
                     );
                   })}
                </span>
              ))}
            </h1>
          </div>
        );
      })}
    </div>
  );
};

// Service Modal Component
const ServiceModal = ({ service, onClose }: { service: any, onClose: () => void }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 dark:bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white dark:bg-[#0A0A0A] border border-zinc-200 dark:border-white/10 w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 md:p-12 relative overflow-hidden">
           {/* Background Glow */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] pointer-events-none" />

           <div className="relative z-10">
             <div className="w-16 h-16 bg-brand-500 rounded-2xl flex items-center justify-center text-white mb-8 shadow-[0_0_30px_rgba(234,88,12,0.2)]">
                {React.cloneElement(service.icon, { className: "w-8 h-8" })}
             </div>
             
             <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">{service.title}</h3>
             <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-10">
               {service.longDescription}
             </p>
             
             <div className="mb-10">
               <h4 className="text-xs font-bold text-brand-500 uppercase tracking-widest mb-4">What we deliver</h4>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                 {service.features.map((feature: string, idx: number) => (
                   <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/5">
                     <CheckCircle className="w-4 h-4 text-brand-500 flex-shrink-0" />
                     <span className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">{feature}</span>
                   </div>
                 ))}
               </div>
             </div>
             
             <div className="pt-8 border-t border-zinc-200 dark:border-white/5 flex flex-col sm:flex-row gap-4 justify-end items-center">
                <button 
                  onClick={onClose} 
                  className="text-zinc-500 hover:text-black dark:hover:text-white font-medium text-sm transition-colors"
                >
                  Close
                </button>
                <button 
                  className="w-full sm:w-auto bg-black dark:bg-white text-white dark:text-black hover:bg-brand-500 dark:hover:bg-brand-500 px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg hover:shadow-brand-500/25" 
                  onClick={() => {
                      onClose();
                      const contactSection = document.getElementById('contact');
                      if (contactSection) {
                          contactSection.scrollIntoView({ behavior: 'smooth' });
                      }
                  }}
                >
                  Get The Blueprint
                </button>
             </div>
           </div>
        </div>
      </motion.div>
    </motion.div>
  );
};


const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Shopify Development',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Toggle Effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Use FormData for better compatibility with FormSubmit
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("service", formData.service);
      data.append("message", formData.message);
      
      // FormSubmit Configuration
      data.append("_subject", `One 2 Four Lead: ${formData.service} - ${formData.name}`);
      data.append("_template", "table");
      data.append("_captcha", "false"); 
      data.append("_honey", ""); 

      const response = await fetch("https://formsubmit.co/ajax/mohab_intdes@hotmail.com", {
        method: "POST",
        headers: { 
          'Accept': 'application/json'
        },
        body: data
      });

      if (response.ok) {
        setSubmitStatus('success');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1]; 

  const services = [
    {
      title: "Shopify Ecommerce",
      description: "Custom, high-converting stores tailored to your brand.",
      longDescription: "We build bespoke Shopify Plus experiences that drive sales and elevate your brand. From custom theme development to complex app integrations, we ensure your store is fast, reliable, and uniquely yours.",
      features: ["Custom Theme Development", "Headless Commerce", "Migration Services", "Conversion Optimization"],
      icon: <ShoppingBag className="w-6 h-6" />,
      colSpan: "col-span-1 md:col-span-2",
      bg: "bg-white dark:bg-dark-card"
    },
    {
      title: "Web Design",
      description: "Pixel-perfect layouts.",
      longDescription: "We craft immersive digital journeys that captivate audiences. Our design philosophy blends aesthetics with usability, ensuring every pixel serves a purpose in telling your brand's story.",
      features: ["UI/UX Design", "Design Systems", "Prototyping", "Motion Graphics"],
      icon: <Code2 className="w-6 h-6" />,
      colSpan: "col-span-1",
      bg: "bg-zinc-50 dark:bg-[#0F0F0F]"
    },
    {
      title: "Marketing",
      description: "Data-driven growth.",
      longDescription: "Data-driven strategies that amplify your reach. We don't just run ads; we build comprehensive growth ecosystems that nurture leads and convert visitors into loyal customers.",
      features: ["SEO/SEM", "Content Strategy", "Email Marketing", "Analytics & Reporting"],
      icon: <Megaphone className="w-6 h-6" />,
      colSpan: "col-span-1",
      bg: "bg-zinc-50 dark:bg-[#0F0F0F]"
    },
    {
      title: "Social Media",
      description: "Cohesive branding across all platforms.",
      longDescription: "Building communities, not just followers. We create authentic connections through curated content and strategic engagement that resonates with your target audience across all platforms.",
      features: ["Content Creation", "Community Management", "Influencer Partnerships", "Trend Analysis"],
      icon: <Share2 className="w-6 h-6" />,
      colSpan: "col-span-1 md:col-span-2",
      bg: "bg-white dark:bg-dark-card"
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-dark-bg text-zinc-900 dark:text-white selection:bg-brand-500 selection:text-black font-sans transition-colors duration-300">
      
      {/* Floating Navigation (Dark Glass) */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className={`
            relative w-full max-w-5xl rounded-full transition-all duration-500
            ${scrolled ? 'bg-white/80 dark:bg-black/60 backdrop-blur-xl border-zinc-200 dark:border-white/10 shadow-2xl' : 'bg-transparent border-transparent'}
            border py-3 px-6 md:px-8
          `}
        >
          <div className="flex items-center justify-between">
            <div 
              className="flex-shrink-0 cursor-pointer flex items-center gap-3 group" 
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            >
              <Logo className="w-9 h-9 group-hover:scale-105 transition-transform" />
              <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white hidden sm:block">
                One 2 Four
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {['Services', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="px-5 py-2 rounded-full text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300"
                >
                  {item}
                </button>
              ))}
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors mr-2"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button 
                onClick={() => scrollToSection('contact')}
                className="ml-2 bg-black dark:bg-white text-white dark:text-black hover:bg-brand-500 dark:hover:bg-brand-400 px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-brand-500/30 transform hover:-translate-y-0.5 active:scale-95"
              >
                Get The Blueprint
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-full bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-white hover:bg-black/10 dark:hover:bg-white/20 focus:outline-none transition-colors"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: easeOutExpo }}
                className="absolute top-full left-0 right-0 mt-2 mx-0 p-2 bg-white dark:bg-[#0F0F0F] border border-zinc-200 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col gap-1 md:hidden"
              >
                {['Services', 'About', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 px-4 py-3 rounded-xl text-base font-medium w-full text-left transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>

      {/* Hero Section with Scroll Animation & Portal Ring */}
      <section ref={heroRef} className="relative h-[300vh] bg-zinc-50 dark:bg-dark-bg transition-colors duration-300">
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center">
          
          {/* Cinematic Background */}
          <PortalRing />

          {/* Text Content */}
          <div className="relative z-10 w-full px-4">
             <ScrollHeroText scrollYProgress={heroScrollProgress} isDarkMode={isDarkMode} />
             
             {/* CTA Buttons */}
             <motion.div 
               style={{ opacity: useTransform(heroScrollProgress, [0, 0.1], [1, 0]), pointerEvents: useTransform(heroScrollProgress, (v) => v > 0.1 ? 'none' : 'auto') }}
               className="absolute top-32 left-0 right-0 flex justify-center mt-12"
             >
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="group inline-flex items-center justify-center px-12 py-6 text-xl font-bold rounded-full text-white bg-brand-500 hover:bg-brand-400 transition-all duration-300 transform hover:scale-105 shadow-[0_0_40px_rgba(234,88,12,0.3)]"
                >
                  Get The Blueprint
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </button>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Bento Grid Services Section - Dark Mode */}
      <section id="services" className="py-32 bg-white dark:bg-[#020202] relative rounded-t-[3rem] shadow-[0_-20px_60px_rgba(234,88,12,0.05)] -mt-12 z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-900 dark:text-white mb-6">
                Expertise simply <br/> <span className="text-brand-500 text-glow">delivered.</span>
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium leading-relaxed">
                We strip away the complexity and deliver pure, high-performance digital experiences.
              </p>
            </div>
            <div className="hidden md:block">
               <div className="w-20 h-20 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center animate-spin-slow">
                 <Logo className="w-10 h-10" />
               </div>
            </div>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                onClick={() => setSelectedService(service)}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: easeOutExpo }}
                whileHover={{ scale: 1.02 }}
                className={`${service.colSpan} ${service.bg} p-8 md:p-10 rounded-[2.5rem] border border-zinc-200 dark:border-white/5 shadow-xl dark:shadow-none group cursor-pointer transition-all hover:border-brand-500/30 hover:shadow-[0_0_40px_rgba(234,88,12,0.1)] flex flex-col justify-between min-h-[300px] overflow-hidden relative`}
              >
                {/* Abstract Glow */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 ease-out" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl flex items-center justify-center text-zinc-500 dark:text-zinc-300 mb-6 group-hover:bg-brand-500 group-hover:text-white group-hover:border-brand-500 transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight mb-2">{service.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 flex items-center text-sm font-bold text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  Discover <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About/Stats Section - Deep Black Immersive */}
      <section id="about" className="py-32 bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white relative overflow-hidden mx-2 md:mx-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
            >
              <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter mb-8 leading-tight">
                Scale Beyond <br/>
                <span className="text-brand-500 text-glow">Limits.</span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-xl md:text-2xl font-medium leading-relaxed max-w-lg">
                Growth isn't linear; it's exponential. We take your brand from step one to step four, creating the momentum that carries you to the infinite.
              </p>
              <p className="text-zinc-500 dark:text-zinc-500 mb-10 text-lg leading-relaxed max-w-lg">
                 No slow climbs. No ceilings. Just aggressive, compounding growth.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Shopify Plus Partners",
                  "Award Winning Design",
                  "Brand Identity Curation",
                  "Exponential Growth"
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="flex items-center space-x-3 p-3 rounded-2xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-default"
                  >
                    <CheckCircle className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <span className="text-zinc-700 dark:text-zinc-200 font-medium text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: easeOutExpo }}
              className="relative"
            >
               {/* GOLD STATS BOX - Updated Gradient */}
               <div className="bg-gradient-to-br from-brand-500 to-brand-700 rounded-[2.5rem] p-12 text-white relative overflow-hidden shadow-[0_0_60px_rgba(234,88,12,0.2)]">
                  {/* Subtle Background Animation */}
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-1/4 -right-1/4 w-[120%] h-[120%] bg-secondary/30 rounded-full blur-[80px]" 
                  />
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.2, 1],
                      x: [0, 20, 0],
                      opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-1/4 -left-1/4 w-[100%] h-[100%] bg-brand-200/20 rounded-full blur-[60px]" 
                  />

                  <div className="grid grid-cols-2 gap-12 relative z-10">
                    {[
                      { value: "50+", label: "Launches" },
                      { value: "98%", label: "Happy Clients" },
                      { value: "5y", label: "Experience" },
                      { value: "24h", label: "Support" }
                    ].map((stat, index) => (
                      <motion.div 
                        key={index}
                        whileHover={{ scale: 1.05, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="text-left cursor-default"
                      >
                        <div className="text-6xl font-bold mb-1 tracking-tighter">{stat.value}</div>
                        <div className="text-white/80 font-semibold text-sm uppercase tracking-wider">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative overflow-hidden bg-zinc-50 dark:bg-dark-bg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter mb-6 text-zinc-900 dark:text-white">Don't Just Grow.<br/>Explode.</h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto text-xl font-medium">
              Start your journey with a team that cares about the details.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Info Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
              className="bg-brand-500 rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[400px]"
            >
              <div>
                <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">Get in touch</h3>
                <p className="text-white/80 font-medium mb-10">We're ready when you are.</p>
                
                <div className="space-y-6">
                   <a href="mailto:one2fouragency@outlook.com" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300 flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <span className="text-xl md:text-2xl font-bold text-white tracking-tight break-all">one2fouragency@outlook.com</span>
                   </a>
                   <a href="tel:+201111931300" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300 flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <span className="text-xl md:text-2xl font-bold text-white tracking-tight">+20 111 193 1300</span>
                   </a>
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0">
                        <Globe className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-xl font-bold text-white tracking-tight">Remote / Worldwide</span>
                   </div>
                </div>
              </div>

              <div className="mt-12">
                <p className="text-sm font-bold text-white/50 uppercase tracking-widest mb-4">Connect</p>
                <div className="flex gap-4">
                   {[
                     { Icon: Twitter, href: "https://x.com/momax2o" },
                     { Icon: Linkedin, href: "https://www.linkedin.com/in/mohabismail/" },
                     { Icon: Instagram, href: "https://www.instagram.com/momax2o/" }
                   ].map(({Icon, href}, i) => (
                     <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                       <Icon className="w-5 h-5 text-white" />
                     </a>
                   ))}
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
              className="bg-white dark:bg-[#0A0A0A] p-10 rounded-[2.5rem] border border-zinc-200 dark:border-white/5 shadow-2xl overflow-hidden relative"
            >
              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center h-full text-center py-20"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Message Sent!</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-xs mx-auto mb-8">
                      Thanks {formData.name}, we've received your inquiry and will be in touch shortly.
                      <br/>
                      <span className="text-xs text-zinc-500 mt-2 block opacity-70">
                        (Please check your Spam/Junk folder if you don't see our email)
                      </span>
                    </p>
                    <button 
                      onClick={() => {
                        setSubmitStatus('idle');
                        setFormData({ name: '', email: '', service: 'Shopify Development', message: '' });
                      }}
                      className="px-6 py-3 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-white/10 dark:hover:bg-white/20 text-black dark:text-white font-medium transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6" 
                    onSubmit={handleSubmit}
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 ml-1">Name</label>
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-5 py-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all font-medium placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 ml-1">Email</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-5 py-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all font-medium placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                          placeholder="jane@example.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 ml-1">Service</label>
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-5 py-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all font-medium appearance-none"
                      >
                        <option className="bg-white dark:bg-zinc-900" value="Shopify Development">Shopify Development</option>
                        <option className="bg-white dark:bg-zinc-900" value="Web Design">Web Design</option>
                        <option className="bg-white dark:bg-zinc-900" value="Marketing">Marketing</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 ml-1">Message</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="w-full bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl px-5 py-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all font-medium placeholder:text-zinc-400 dark:placeholder:text-zinc-600 resize-none"
                        placeholder="Tell us about your vision..."
                      ></textarea>
                    </div>
                    
                    {submitStatus === 'error' && (
                       <div className="flex items-center gap-2 text-red-500 dark:text-red-400 bg-red-100 dark:bg-red-400/10 p-4 rounded-xl text-sm font-medium">
                          <AlertCircle className="w-5 h-5 flex-shrink-0" />
                          <span>Something went wrong. Please try again or email us directly.</span>
                       </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-black dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-black font-bold py-5 rounded-2xl transition-all flex items-center justify-center group transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Get The Blueprint
                          <Send className="ml-2 w-4 h-4 text-brand-500" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-100 dark:bg-black py-12 text-center border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <Logo className="w-6 h-6" />
            <span className="font-bold text-zinc-900 dark:text-white tracking-tight">One 2 Four.</span>
          </div>
          <p className="text-zinc-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} One 2 Four Agency. Crafted for Infinite Impact.
          </p>
        </div>
      </footer>

      {/* Service Modal Portal */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);