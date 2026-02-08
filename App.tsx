import React, { useState, useEffect } from 'react';
import { ASSETS, PAYMENT_METHODS, APP_NAME } from './constants';
import PaymentCard from './components/PaymentCard';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    // If a theme is saved, respect it; otherwise, default to false (light mode)
    if (saved) return saved === 'dark';
    return false; 
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  const CONTACT_LINK = "https://m.me/gtsofficial2026";
  const TELEGRAM_LINK = "https://t.me/GTS247";
  const FACEBOOK_LINK = "https://www.facebook.com/gtsofficial2026/";

  const STEPS = [
    { 
      number: "01", 
      title: "Choose & Copy", 
      desc: "Select your preferred wallet and copy the account number or scan the QR code.", 
      icon: "fa-copy",
      color: "from-red-600 to-red-800"
    },
    { 
      number: "02", 
      title: "Transfer Funds", 
      desc: "Open your payment app and transfer the exact amount for your order.", 
      icon: "fa-horse-head",
      color: "from-yellow-500 to-orange-600"
    },
    { 
      number: "03", 
      title: "Confirm Order", 
      desc: "Send the transfer screenshot to our official messenger for instant verification.", 
      icon: "fa-envelope-open-text",
      color: "from-red-500 to-rose-700"
    }
  ];

  const SOCIAL_LINKS = [
    { id: 'facebook', icon: "fa-facebook", link: FACEBOOK_LINK, color: "#1877F2", label: "Facebook" },
    { id: 'telegram', icon: "fa-telegram", link: TELEGRAM_LINK, color: "#24A1DE", label: "Telegram" },
    { id: 'messenger', icon: "fa-facebook-messenger", link: CONTACT_LINK, color: "#0084FF", label: "Messenger" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdfe] dark:bg-brand-dark transition-colors duration-500 selection:bg-red-100 overflow-x-hidden cny-pattern">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 group cursor-pointer">
            <div className="bg-white p-1 rounded-xl shadow-md border border-red-100 dark:border-red-900/30 w-11 h-11 flex items-center justify-center shrink-0 ring-2 ring-red-50 dark:ring-red-900/20 group-hover:rotate-12 transition-transform duration-300 overflow-hidden relative">
              <div className="absolute inset-0 bg-red-600 opacity-5 group-hover:opacity-10 transition-opacity"></div>
              {logoError ? (
                <i className="fa-solid fa-horse text-red-600 text-lg"></i>
              ) : (
                <img 
                  src={ASSETS.LOGO} 
                  alt="GTS Logo" 
                  className="h-full w-full object-cover"
                  onError={() => setLogoError(true)}
                />
              )}
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="font-black text-xl tracking-tight text-gray-900 dark:text-white leading-none">
                GTS <span className="text-red-600">OFFICIAL</span>
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-all overflow-hidden relative"
              aria-label="Toggle Theme"
            >
              <div className={`transition-all duration-500 absolute ${darkMode ? 'rotate-[360deg] scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}>
                <i className="fa-solid fa-sun text-lg"></i>
              </div>
              <div className={`transition-all duration-500 absolute ${darkMode ? 'rotate-0 scale-100 opacity-100' : 'rotate-[-360deg] scale-0 opacity-0'}`}>
                <i className="fa-solid fa-moon text-lg"></i>
              </div>
            </button>

            <a 
              href={CONTACT_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2.5 shimmer-btn text-white rounded-xl text-xs font-black transition-all active:scale-95 shadow-lg shadow-red-200 dark:shadow-none border border-red-400/20"
            >
              Support
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-16 px-6 relative overflow-hidden text-center bg-gradient-to-b from-red-50/60 dark:from-red-950/20 to-transparent">
        {/* Animated Horse Silhouette (Large Screens Only) */}
        <div className="hidden lg:block absolute top-1/2 left-[15%] -translate-y-1/2 opacity-[0.05] dark:opacity-[0.08] pointer-events-none animate-gallop">
          <i className="fa-solid fa-horse text-[350px] text-red-600"></i>
        </div>
        <div className="hidden lg:block absolute top-1/2 right-[15%] -translate-y-1/2 opacity-[0.05] dark:opacity-[0.08] pointer-events-none animate-gallop" style={{ animationDelay: '2s' }}>
          <i className="fa-solid fa-horse text-[350px] text-red-600 scale-x-[-1]"></i>
        </div>

        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] dark:opacity-[0.1] pointer-events-none">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(#d00000 0.5px, transparent 0.5px)', backgroundSize: '30px 30px'}}></div>
        </div>

        <div className="container mx-auto relative z-10 flex flex-col items-center">
          {/* Traditional Knot Decoration */}
          <div className="text-red-600 text-3xl mb-4 animate-bounce">
            <i className="fa-solid fa-horse animate-gallop"></i>
          </div>

          <div className="animate-float mb-8 p-1.5 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl dark:shadow-red-900/20 border-4 border-red-600/20 dark:border-red-900/30 overflow-hidden w-28 h-28 md:w-36 md:h-36 relative">
             <div className="absolute inset-0 border-2 border-dashed border-red-200 dark:border-red-900/40 rounded-[2rem] m-2"></div>
             <img 
              src={ASSETS.LOGO} 
              alt="GTS Official Logo" 
              className="w-full h-full object-cover rounded-[2rem]"
              onError={(e) => (e.currentTarget.src = 'https://ui-avatars.com/api/?name=GTS&background=d00000&color=fff&bold=true')}
            />
          </div>

          <div className="animate-scale-in inline-flex items-center gap-1.5 px-4 py-1.5 mb-8 rounded-full bg-red-100/80 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-[10px] font-black uppercase tracking-widest border border-red-200/50 dark:border-red-800/30 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
            Year of the Horse Celebration
          </div>
          
          <h1 className="animate-slide-up stagger-1 text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tight leading-[1.05]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500">Prosperous Direct</span> <br/>
            Secure Payments
          </h1>
          
          <div className="font-chinese text-red-600 text-2xl mb-6 dark:text-red-500">
             恭喜发财 • 马到成功
          </div>
          
          <p className="animate-slide-up stagger-2 max-w-[320px] md:max-w-lg mx-auto text-sm md:text-lg text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
            Fast as a galloping horse. Secure payments for the Lunar New Year. Direct to our official accounts.
          </p>

          {/* User Requested Safety Message */}
          <div className="mt-4 animate-slide-up stagger-3 px-6 py-2 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-sm border border-red-100 dark:border-red-900/20 shadow-sm">
            <p className="text-red-600 dark:text-red-400 font-black text-lg md:text-xl">
              လူလိမ်ခံရချင်းမှ ကင်းဝေးကျပါစေ
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-5 pb-24 relative">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PAYMENT_METHODS.map((method, idx) => (
            <div key={method.id} className="w-full">
              <PaymentCard method={method} index={idx} />
            </div>
          ))}
        </div>

        {/* Instruction Note */}
        <div className="mt-16 max-w-2xl mx-auto animate-slide-up stagger-4">
          <div className="bg-red-50 dark:bg-red-950/20 border-2 border-dashed border-red-200 dark:border-red-900/40 rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left shadow-lg">
            <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-xl shadow-red-200 dark:shadow-none animate-pulse">
              <i className="fa-solid fa-shield-halved text-2xl"></i>
            </div>
            <div>
              <p className="text-red-700 dark:text-red-400 font-black text-xl md:text-2xl leading-tight">
                Note မှာ Ph Service or Payment ဘဲရေးပေးပါ
              </p>
              {/* User Requested Safety Message */}
              <p className="text-red-600/80 dark:text-red-400/70 font-bold text-base md:text-lg mt-2 mb-3">
                လူလိမ်ခံရချင်းမှ ကင်းဝေးကျပါစေ
              </p>
              <div className="flex items-center gap-2 mt-2 justify-center md:justify-start border-t border-red-200/50 dark:border-red-900/30 pt-3">
                <span className="h-px w-8 bg-red-300 dark:bg-red-800"></span>
                <p className="text-red-600/60 dark:text-red-500/40 text-[10px] font-black uppercase tracking-[0.2em]">
                  Important Payment Instruction
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Guide */}
        <section className="mt-32 max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up stagger-3">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tighter">FESTIVE PAYMENT STEPS</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-red-600 to-yellow-500 mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-red-100 dark:border-red-900/20 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative z-10">
              {STEPS.map((step, i) => (
                <div 
                  key={i} 
                  className={`animate-slide-up stagger-${i+4} bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-xl shadow-red-100 dark:shadow-none border border-red-50 dark:border-red-950 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-red-200 dark:hover:border-red-900 group`}
                >
                  <div className="mb-6 relative">
                    <div className={`w-20 h-20 rounded-[2rem] bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-3xl shadow-lg shadow-red-200 dark:shadow-none group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <i className={`fa-solid ${step.icon}`}></i>
                    </div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-red-600 dark:bg-red-700 text-white rounded-full flex items-center justify-center font-black text-xs border-4 border-white dark:border-slate-900 shadow-md">
                      {step.number}
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3 tracking-tight group-hover:text-red-600 transition-colors">{step.title}</h3>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 leading-relaxed px-4">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16 text-center animate-slide-up stagger-5">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-red-50 dark:bg-red-950/20 rounded-2xl border border-red-100 dark:border-red-900/30 text-red-700 dark:text-red-400 font-bold text-sm">
              <i className="fa-solid fa-lock text-red-600"></i>
              Safe and prosperous transactions, always.
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-24 pb-14 px-6 relative overflow-hidden border-t border-red-900/30">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600 opacity-[0.05] blur-[120px] rounded-full"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <div className="flex flex-col items-center mb-12">
            <div className="animate-float w-20 h-20 bg-white dark:bg-slate-900 rounded-[2rem] flex items-center justify-center shadow-2xl overflow-hidden mb-8 border-4 border-red-600/20 p-1 relative">
               <div className="absolute top-0 right-0 p-1"><i className="fa-solid fa-bahai text-red-600 text-[10px]"></i></div>
              <img src={ASSETS.LOGO} alt="GTS Logo" className="h-full w-full object-cover rounded-[1.5rem]" />
            </div>
            <h4 className="font-black text-3xl tracking-tighter uppercase mb-2">GTS OFFICIAL</h4>
            <p className="text-red-400 text-xs font-black uppercase tracking-[0.25em] mb-10 opacity-80 font-chinese text-lg">马到成功 • 万事如意</p>
            
            <div className="flex gap-8 mb-16">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.id} 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center text-gray-400 transition-all duration-500 border border-white/5 hover:border-red-500/30 hover:-translate-y-3"
                >
                  <div className="absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-all duration-500 z-0 scale-90 group-hover:scale-100" style={{ backgroundColor: social.color, boxShadow: `0 10px 30px -5px ${social.color}88` }}></div>
                  <i className={`fa-brands ${social.icon} text-3xl relative z-10 group-hover:text-white group-hover:scale-110 transition-all duration-500`}></i>
                  
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:-bottom-8 transition-all duration-500 pointer-events-none">
                    <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap shadow-lg" style={{ backgroundColor: social.color }}>
                      {social.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          
          <div className="h-px bg-red-900/20 w-full mb-12"></div>
          
          <div className="flex flex-col items-center gap-6">
            <p className="text-gray-500 text-[11px] font-bold uppercase tracking-[0.2em]">
              &copy; {new Date().getFullYear()} {APP_NAME}
            </p>
            <p className="text-red-600/60 text-[10px] font-black uppercase tracking-[0.1em]">
              လူလိမ်ခံရချင်းမှ ကင်းဝေးကျပါစေ
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;