import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, Play, Shield, Tv, Zap, Globe, Smartphone, 
  ChevronDown, Star, Users, MessageCircle, X, Check, MonitorPlay,
  CreditCard, Clock, Activity, Lock
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [hasDismissedPopup, setHasDismissedPopup] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 14, seconds: 59 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasDismissedPopup) {
        setShowExitIntent(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasDismissedPopup]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const FAQs = [
    {
      q: "Is this service legal?",
      a: "Yes! StreamX provides a private network service that connects you to premium global media servers. We ensure our delivery infrastructure is 100% compliant and secure."
    },
    {
      q: "Does it work on my Smart TV or Phone?",
      a: "Absolutely. Our service is compatible with all major devices including Android TV, Samsung/LG Smart TVs, Firestick, Apple TV, iOS, Android, and PC. Setup takes less than 2 minutes."
    },
    {
      q: "What if the stream buffers?",
      a: "We use Anti-Buffer™ Technology with load-balanced global servers (99.9% uptime). You'll enjoy smooth 4K/HD streaming. We recommend a minimum internet speed of 15 Mbps."
    },
    {
      q: "What is your refund policy?",
      a: "We offer a 7-Day No-Questions-Asked Money-Back Guarantee. If you're not completely satisfied with the quality or channel selection, we will refund your payment instantly."
    },
    {
      q: "How fast is the activation?",
      a: "Activation is fully automated and instant! As soon as your secure payment is processed, your login credentials and setup instructions are sent directly to your email."
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-dark-bg)] text-white font-sans overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-center py-2 px-4 text-sm font-medium border-b border-indigo-500/30">
        <span className="text-blue-200">Flash Sale:</span> Get 55% OFF the 12-Month Plan. Offer ends in <span className="font-mono text-white tracking-widest ml-1">{String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span>
      </div>

      <nav className={"fixed w-full z-40 transition-all duration-300 " + (isScrolled ? "glass-card border-b border-white/5" : "bg-transparent")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00F0FF] to-blue-600 flex items-center justify-center">
                <Play className="w-4 h-4 text-black fill-current" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">Stream<span className="text-[#00F0FF]">X</span></span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">How it Works</a>
              <a href="#faq" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">FAQ</a>
            </div>
            <a href="#pricing" className="hidden md:inline-flex items-center justify-center px-5 py-2 border border-transparent text-sm font-semibold rounded-full text-black bg-[#00F0FF] hover:bg-[#00D5E6] transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)]">
              Get Instant Access
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-[#00F0FF] blur-[120px] rounded-full mix-blend-screen"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold mb-6 uppercase tracking-wider">
                <Activity className="w-3 h-3" />
                Voted #1 Premium Streaming Provider 2026
              </div>
              
              <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                Unlimited Premium TV.<br />
                <span className="text-gradient">Zero Buffering.</span>
              </h1>
              
              <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10">
                Get instant access to 15,000+ live global channels, sports, and VODs in true 4K/HD. Say goodbye to expensive cable bills today.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="#pricing" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-black bg-[#00F0FF] hover:bg-[#00D5E6] transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] scale-100 hover:scale-105 active:scale-95 duration-200">
                  <Play className="w-5 h-5 mr-2 fill-black" />
                  Start Watching Now
                </a>
                <p className="text-xs text-gray-400 sm:hidden mt-2">7-Day Money-Back Guarantee</p>
              </div>

              <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-400 font-medium">
                <div className="flex items-center gap-1.5 hover:text-gray-200 transition-colors">
                  <Lock className="w-4 h-4 text-[#39FF14]" />
                  Secure 256-bit Checkout
                </div>
                <div className="flex items-center gap-1.5 hover:text-gray-200 transition-colors">
                  <Activity className="w-4 h-4 text-[#39FF14]" />
                  99.9% Server Uptime
                </div>
                <div className="flex items-center gap-1.5 hover:text-gray-200 transition-colors">
                  <Users className="w-4 h-4 text-[#39FF14]" />
                  Instant Activation
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16 relative mx-auto max-w-5xl"
            >
              <div className="rounded-2xl border border-white/10 bg-[var(--color-dark-card)] shadow-2xl overflow-hidden aspect-video relative flex">
                <div className="w-48 bg-black/40 border-r border-white/5 p-4 hidden md:block">
                  <div className="space-y-4">
                    <div className="h-8 bg-white/10 rounded w-full"></div>
                    <div className="h-4 bg-white/5 rounded w-3/4"></div>
                    <div className="h-4 bg-white/5 rounded w-5/6"></div>
                    <div className="h-4 bg-white/5 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="flex-1 p-6 flex flex-col">
                  <div className="h-48 w-full bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-xl mb-6 relative overflow-hidden group">
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                           <Play className="w-5 h-5 text-cyan-400 fill-current" />
                        </div>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="aspect-video bg-white/5 rounded-lg border border-white/5"></div>
                    ))}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-bg)] via-[var(--color-dark-bg)]/20 to-transparent z-10 bottom-0 top-[60%]"></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-10 border-y border-white/5 bg-[#0a0d16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-6">Trusted by 10,000+ cord-cutters globally</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="flex justify-center items-center gap-2"><MonitorPlay className="w-6 h-6"/> <span className="font-bold font-display text-xl">Smart TV</span></div>
               <div className="flex justify-center items-center gap-2"><Smartphone className="w-6 h-6"/> <span className="font-bold font-display text-xl">iOS / Android</span></div>
               <div className="flex justify-center items-center gap-2"><MonitorPlay className="w-6 h-6"/> <span className="font-bold font-display text-xl">Firestick</span></div>
               <div className="flex justify-center items-center gap-2"><MonitorPlay className="w-6 h-6"/> <span className="font-bold font-display text-xl">Apple TV</span></div>
            </div>
            
            <div className="mt-10 flex flex-col md:flex-row justify-center gap-6">
              {[
                { name: "Michael T.", text: "Canceled my $120/mo cable. This has every sports channel I need without buffering." },
                { name: "Sarah J.", text: "Set it up on my Firestick in literally 2 minutes. The 4K movies section is huge." },
                { name: "David K.", text: "Best IPTV provider I've used. During the big fight, there was zero lag." }
              ].map((testimonial, i) => (
                <div key={i} className="glass-card p-6 rounded-xl flex-1 text-left max-w-sm mx-auto">
                  <div className="flex text-yellow-400 mb-3">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-sm text-gray-300 italic mb-4">"{testimonial.text}"</p>
                  <p className="text-xs font-bold text-gray-400">— {testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-sm font-semibold text-[#00F0FF] tracking-wide uppercase">Why Choose StreamX</h2>
              <p className="mt-2 text-3xl leading-8 font-display font-extrabold tracking-tight sm:text-4xl">
                The Ultimate Streaming Experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: <Tv className="w-6 h-6 text-[#00F0FF]" />, title: "HD & 4K Channels", desc: "Crystal clear picture quality for over 15,000 live TV channels." },
                { icon: <Zap className="w-6 h-6 text-[#00F0FF]" />, title: "Anti-Buffer Tech", desc: "Powered by multi-CDN technology ensuring stable streams even during peak events." },
                { icon: <Globe className="w-6 h-6 text-[#00F0FF]" />, title: "Global Content", desc: "Catch live sports, PPV events, news, and kids channels from USA, UK, CA & more." },
                { icon: <Smartphone className="w-6 h-6 text-[#00F0FF]" />, title: "All Devices", desc: "Watch on Smart TV, MAG, Firestick, iOS, Android, macOS, and Windows." },
                { icon: <CheckCircle2 className="w-6 h-6 text-[#00F0FF]" />, title: "Easy Setup", desc: "We send you a simple step-by-step guide. You'll be up and running in under 5 minutes." },
                { icon: <MessageCircle className="w-6 h-6 text-[#00F0FF]" />, title: "24/7 Support", desc: "Real human support available via WhatsApp and Email whenever you need assistance." }
              ].map((feature, i) => (
                <div key={i} className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-xl p-8 hover:border-[#00F0FF]/30 transition-colors group">
                  <div className="w-12 h-12 rounded-lg bg-blue-900/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold font-display text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-20 bg-[#0B0F19] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold">Start Watching in 3 Easy Steps</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
               <div className="hidden md:block absolute top-12 left-[16.666%] right-[16.666%] h-[1px] bg-gradient-to-r from-transparent via-[var(--color-dark-border)] to-transparent"></div>

              {[
                { step: "01", icon: <CreditCard className="w-6 h-6 text-black" />, title: "Choose Your Plan", desc: "Select a package that fits your needs. Our secure checkout takes seconds." },
                { step: "02", icon: <Clock className="w-6 h-6 text-black" />, title: "Get Instant Access", desc: "Check your email immediately for your unique login portal credentials." },
                { step: "03", icon: <MonitorPlay className="w-6 h-6 text-black" />, title: "Stream Everywhere", desc: "Follow our simple guide, log in, and enjoy unlimited premium content instantly." }
              ].map((item, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center border border-[var(--color-dark-border)] mb-6 group-hover:border-[#00F0FF]/50 transition-colors shadow-lg relative">
                     <div className="absolute inset-2 rounded-full bg-[#00F0FF] flex items-center justify-center">
                        {item.icon}
                     </div>
                  </div>
                  <h3 className="text-2xl font-bold font-display mb-2">{item.title}</h3>
                  <p className="text-gray-400 max-w-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-4">
                Premium TV at a <span className="text-gradient">Fraction of the Cost</span>
              </h2>
              <p className="text-lg text-gray-400">
                Stop overpaying for limited cable. All plans include 4K Sports, VODs, and Catch-up. 7-Day Money-Back Guarantee included.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
              
              <div className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-2xl p-8 flex flex-col relative h-full transition-transform hover:-translate-y-2 duration-300">
                <h3 className="text-xl font-medium text-gray-300 mb-2">1 Month</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-extrabold font-display">$14.99</span>
                  <span className="text-gray-500">/mo</span>
                </div>
                <div className="border-t border-white/10 pt-6 mb-8 flex-1">
                  <ul className="space-y-4 text-sm text-gray-300">
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> 15,000+ Channels</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> Anti-Buffer Technology</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> 1 Connection</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> Standard Support</li>
                  </ul>
                </div>
                <button className="w-full py-4 px-6 rounded-xl border border-[var(--color-dark-border)] bg-transparent hover:bg-white/5 font-semibold transition-colors mt-auto">
                  Select 1 Month
                </button>
              </div>

              <div className="bg-gradient-to-b from-[#1a2235] to-[#111522] border-2 border-[#00F0FF] rounded-2xl p-8 flex flex-col relative md:-mt-8 md:mb-8 shadow-[0_0_40px_rgba(0,240,255,0.15)] h-full z-20 transition-transform hover:-translate-y-2 duration-300">
                <div className="absolute top-0 inset-x-0 transform -translate-y-1/2 flex justify-center">
                  <span className="bg-[#00F0FF] text-black font-bold px-4 py-1.5 rounded-full text-sm tracking-wide uppercase shadow-lg">
                    Best Value - Save 55%
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#00F0FF] mb-2 mt-4">12 Months</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-extrabold font-display">$79.99</span>
                  <span className="text-gray-400">/year</span>
                </div>
                <span className="text-sm font-medium text-green-400 mb-6 block">Equivalent to $6.66/month</span>
                
                <div className="border-t border-white/10 pt-6 mb-8 flex-1">
                  <ul className="space-y-4 text-sm text-gray-100">
                    <li className="flex gap-3 items-center font-bold text-white"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> Everything in 1 Month, plus:</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> 4K Ultra HD Quality Priority</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> Huge VOD Library (Movies/Series)</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> 2 VIP Connections</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> 24/7 Priority WhatsApp Support</li>
                  </ul>
                </div>
                <button className="w-full py-4 px-6 rounded-xl border border-transparent bg-[#00F0FF] text-black hover:bg-[#00D5E6] font-bold text-lg transition-colors shadow-[0_0_20px_rgba(0,240,255,0.4)] mt-auto focus:outline-none focus:ring-4 focus:ring-cyan-500/50">
                  Get 12 Months
                </button>
              </div>

              <div className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-2xl p-8 flex flex-col relative h-full transition-transform hover:-translate-y-2 duration-300">
                <h3 className="text-xl font-medium text-gray-300 mb-2">3 Months</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-extrabold font-display">$34.99</span>
                  <span className="text-gray-500">/3mo</span>
                </div>
                <span className="text-sm font-medium text-gray-500 mb-6 block">Equivalent to $11.66/month</span>

                <div className="border-t border-white/10 pt-6 mb-8 flex-1">
                  <ul className="space-y-4 text-sm text-gray-300">
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> 15,000+ Channels</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> Anti-Buffer Technology</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> 1 Connection</li>
                    <li className="flex gap-3"><Check className="w-5 h-5 text-[#00F0FF] shrink-0" /> Standard Support</li>
                  </ul>
                </div>
                <button className="w-full py-4 px-6 rounded-xl border border-[var(--color-dark-border)] bg-transparent hover:bg-white/5 font-semibold transition-colors mt-auto">
                  Select 3 Months
                </button>
              </div>

            </div>
            
            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-gray-400">
               <Shield className="w-4 h-4 text-green-400" /> Secure SSL Payment • No hidden fees • Cancel anytime
            </div>
          </div>
        </section>

        <section id="faq" className="py-24 bg-[#0a0d16] border-t border-white/5">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {FAQs.map((faq, i) => (
                <div key={i} className="border border-[var(--color-dark-border)] bg-[var(--color-dark-card)] rounded-lg overflow-hidden">
                  <button 
                    className="w-full px-6 py-4 flex justify-between items-center bg-transparent focus:outline-none"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-semibold text-left text-white">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${openFaq === i ? 'rotate-180 text-[#00F0FF]' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                         <div className="px-6 pb-4 pt-1 border-t border-[var(--color-dark-border)] text-gray-400 text-sm leading-relaxed">
                            {faq.a}
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-900/10"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00F0FF] blur-[150px] rounded-full mix-blend-screen opacity-10 pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Ready to stop paying too much for TV?</h2>
            <p className="text-xl text-gray-300 mb-10">Limited slots available on our premium servers to ensure zero buffering.</p>
            <a href="#pricing" className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold rounded-full text-black bg-[#00F0FF] hover:bg-[#00D5E6] transition-all shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:shadow-[0_0_40px_rgba(0,240,255,0.7)] scale-100 hover:scale-105 active:scale-95 duration-200">
               Get Instant Access
             </a>
             <p className="mt-8 text-sm font-medium text-gray-400 flex items-center justify-center gap-2">
                <Shield className="w-4 h-4 text-green-400" /> 7-Day No-Questions-Asked Guarantee
             </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 bg-black text-center text-gray-500 text-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4">
           <div className="font-display font-bold text-xl text-white tracking-tight mb-4 opacity-50">Stream<span className="text-[#00F0FF]">X</span></div>
           <p className="mb-4 text-xs max-w-xl mx-auto leading-relaxed opacity-60">
             Disclaimer: We do not host, provide, archive, store, or distribute media of any kind, and acts merely as an index (or directory) of media posted by other enthusiasts on the internet, which is completely outside of our control.
           </p>
           <div className="flex justify-center gap-6 mb-6 text-xs">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
           </div>
           <p>&copy; {new Date().getFullYear()} StreamX. All rights reserved.</p>
        </div>
      </footer>

      <AnimatePresence>
        {isScrolled && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 bg-[var(--color-dark-card)]/90 backdrop-blur-md border-t border-white/10 z-40 md:hidden flex justify-between items-center"
          >
             <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Limited Time Offer</p>
                <p className="font-bold font-display text-[#00F0FF]">$6.66<span className="text-xs font-normal text-gray-400">/mo</span></p>
             </div>
             <a href="#pricing" className="px-6 py-2.5 bg-[#00F0FF] text-black font-bold rounded-lg text-sm shadow-[0_0_15px_rgba(0,240,255,0.4)]">Subscribe</a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showExitIntent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/80 backdrop-blur-sm"
               onClick={() => {
                  setShowExitIntent(false);
                  setHasDismissedPopup(true);
               }}
             ></motion.div>
             
             <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="relative w-full max-w-md bg-gradient-to-b from-[#1a2235] to-[#111522] border border-[#00F0FF]/50 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] text-center"
             >
                <button 
                  onClick={() => {
                     setShowExitIntent(false);
                     setHasDismissedPopup(true);
                  }}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white"
                >
                   <X className="w-5 h-5" />
                </button>
                
                <h3 className="text-3xl font-display font-extrabold mb-2 uppercase text-white">Wait! Don't leave empty handed.</h3>
                <p className="text-[#00F0FF] font-bold text-lg mb-6 tracking-wide">Take a 24-Hour Free Trial</p>
                
                <p className="text-gray-300 mb-8 text-sm leading-relaxed">
                   Test our premium servers for 24 hours absolutely free. No credit card required. See the quality for yourself before deciding.
                </p>
                
                <button 
                  onClick={() => {
                     setShowExitIntent(false);
                     setHasDismissedPopup(true);
                  }}
                  className="w-full py-4 px-6 rounded-xl border border-transparent bg-white text-black hover:bg-gray-200 font-bold text-lg transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)] mb-4"
                >
                   Claim Free Trial
                </button>
                <button 
                  onClick={() => {
                     setShowExitIntent(false);
                     setHasDismissedPopup(true);
                  }}
                  className="text-xs text-gray-500 hover:text-gray-300 font-medium underline underline-offset-4"
                >
                   No thanks, I'll pay full price later
                </button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <a href="https://wa.me/" target="_blank" rel="noreferrer" className="fixed bottom-[80px] right-4 md:bottom-8 md:right-8 z-40 w-14 h-14 bg-[#39FF14] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:scale-110 transition-transform">
         <MessageCircle className="w-7 h-7 text-black stroke-[2.5]" />
      </a>
      
    </div>
  );
}

