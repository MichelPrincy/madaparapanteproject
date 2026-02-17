import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { 
  Wind, MapPin, Phone, Instagram, Facebook, Menu, X, ChevronDown, 
  Cloud, ShieldCheck, Users, Send, Sun, Bird, 
  ArrowLeft, Calendar // <--- Ajoutez ceux-ci
} from 'lucide-react';

import ContactForm from './ContactForm';
import FullGallery from './FullGallery';
import Gallery from './Gallery';


// --- COMPOSANTS D'AMBIANCE & UTILITAIRES ---

// 1. Barre de progression avec un petit parapente
const ParagliderProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="fixed top-0 left-0 right-0 h-2 z-[60] pointer-events-none">
      <motion.div className="h-full bg-gradient-to-r from-mada-sky to-mada-sun origin-left" style={{ scaleX }} />
      <motion.div 
        className="absolute top-0 -mt-2 text-mada-sun drop-shadow-lg"
        style={{ left: useTransform(scrollYProgress, [0, 1], ["0%", "98%"]) }}
      >
        <Wind size={32} className="rotate-12 text-orange-500 fill-yellow-400" />
      </motion.div>
    </div>
  );
};

// 2. Nuages flottants en arrière-plan (Effet atmosphérique)
const FloatingClouds = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: "120vw", opacity: [0, 0.4, 0] }}
          transition={{ 
            duration: 25 + Math.random() * 20, 
            repeat: Infinity, 
            delay: i * 5, 
            ease: "linear" 
          }}
          className="absolute text-white/20"
          style={{ top: `${10 + Math.random() * 60}%` }}
        >
          <Cloud size={100 + Math.random() * 100} />
        </motion.div>
      ))}
    </div>
  );
};

// --- COMPOSANTS UI ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '/#accueil' },
    { name: 'Nos Vols', href: '/#nos-vols' },
    { name: 'Lieux', href: '/#lieux' },
    { name: 'Galerie', href: '/#galerie' },
    { name: 'Contact', href: '/#contact' },
  ];

  // Est-ce qu'on est sur la home ?
  const isHome = location.pathname === '/';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2 group">
          <div className={`p-2 rounded-full transition-colors ${scrolled ? 'bg-sky-100 text-sky-600' : 'bg-white/20 text-white'}`}>
            <Wind className="group-hover:rotate-180 transition-transform duration-700" />
          </div>
          <span className={`${scrolled ? 'text-slate-800' : 'text-white'} tracking-wider`}>
            MADA<span className="text-orange-500">PARAPENTE</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`relative font-medium hover:text-orange-500 transition-colors py-2 group ${scrolled || !isHome ? 'text-slate-600' : 'text-white/90'}`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <Link to="/contact" className="relative overflow-hidden bg-gradient-to-r from-orange-400 to-yellow-400 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:shadow-orange-300/50 transition-all hover:-translate-y-1">
            <span className="relative z-10">Réserver</span>
          </Link>
        </div>

        {/* Mobile Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X size={28} className="text-slate-800" /> : <Menu size={28} className={scrolled ? "text-slate-800" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu avec animation de déroulement */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-xl md:hidden flex flex-col items-center overflow-hidden border-t border-slate-100"
          >
            <div className="py-8 space-y-6 w-full text-center">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="block text-xl font-medium text-slate-800 hover:text-sky-500" onClick={() => setIsOpen(false)}>{link.name}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// 3. Petit bonhomme en parapente (Effet Fun)
const FallingParachutist = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      <motion.div
        // Départ en haut à gauche, un peu en dehors de l'écran
        initial={{ x: "-10vw", y: "-10vh", rotate: 15, opacity: 0 }}
        // Arrivée en bas à droite
        animate={{ 
          x: "110vw", 
          y: "90vh", 
          rotate: [-10, 10, -10], // Petit balancement de la voile
          opacity: [0, 1, 1, 0] 
        }}
        transition={{ 
          duration: 20, // Temps de la traversée (assez lent pour être chill)
          repeat: Infinity, 
          ease: "linear",
          delay: 2 // Temps avant qu'il n'apparaisse
        }}
        className="absolute text-white drop-shadow-lg"
      >
        {/* SVG Custom d'un petit bonhomme en parapente */}
        <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Voile du parapente */}
          <path d="M 5 30 C 5 5, 55 5, 55 30" stroke="white" strokeWidth="3" fill="rgba(255,255,255,0.2)"/>
          {/* Suspentages (ficelles) */}
          <line x1="5" y1="30" x2="30" y2="55" stroke="white" strokeWidth="1.5" />
          <line x1="55" y1="30" x2="30" y2="55" stroke="white" strokeWidth="1.5" />
          <line x1="20" y1="23" x2="30" y2="55" stroke="white" strokeWidth="1" opacity="0.6"/>
          <line x1="40" y1="23" x2="30" y2="55" stroke="white" strokeWidth="1" opacity="0.6"/>
          {/* Tête */}
          <circle cx="30" cy="58" r="4" fill="white" />
          {/* Corps */}
          <line x1="30" y1="62" x2="30" y2="72" stroke="white" strokeWidth="2.5" />
          {/* Bras */}
          <line x1="22" y1="65" x2="38" y2="65" stroke="white" strokeWidth="2.5" />
          {/* Jambes */}
          <line x1="30" y1="72" x2="25" y2="80" stroke="white" strokeWidth="2.5" />
          <line x1="30" y1="72" x2="35" y2="80" stroke="white" strokeWidth="2.5" />
        </svg>
      </motion.div>
    </div>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 250]); // Texte descend plus vite
  const yBg = useTransform(scrollY, [0, 500], [0, 100]); // Fond descend doucement (Parallax)
  const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div id="accueil" className="relative h-screen flex items-center justify-center overflow-hidden bg-sky-900">
      
      {/* Background Image avec Parallax */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-sky-900/90 z-10" />
        <img 
          src="https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9" 
          alt="Parapente Madagascar" 
          className="w-full h-full object-cover scale-110" // Petit zoom pour éviter les bords blancs lors du scroll
        />
      </motion.div>
      {/* --- NOTRE PETIT PARACHUTISTE EST ICI --- */}
      <FallingParachutist />

      {/* Contenu Héro */}
      <motion.div style={{ y: yText, opacity: opacityHero }} className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        
        {/* Badge animé */}
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 mb-6"
        >
          <Sun size={16} className="text-yellow-300 animate-spin-slow" />
          <span className="text-sm font-bold tracking-wider uppercase">Saison 2026 Ouverte</span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight drop-shadow-2xl tracking-tight">
          LIBERTÉ <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400">ABSOLUE</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-100 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
          Explorez Madagascar comme un oiseau. Des rizières émeraude aux lagons infinis.
        </p>

        <div className="flex flex-col md:flex-row gap-5 justify-center items-center">
          <a href="#nos-vols" className="group relative bg-sky-500 hover:bg-sky-400 text-white font-bold py-4 px-10 rounded-full shadow-[0_10px_20px_rgba(14,165,233,0.4)] transition-all hover:scale-105 hover:-translate-y-1 overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">Découvrir les Vols <Cloud size={20}/></span>
            {/* Effet de brillance au survol */}
            <div className="absolute top-0 -left-full w-full h-full bg-white/30 skew-x-[45deg] group-hover:left-full transition-all duration-700 ease-in-out"></div>
          </a>
          
          <Link to="/galerie-complete" className="flex items-center gap-3 text-white font-semibold hover:text-yellow-300 transition-colors">
            <span className="border-b-2 border-white/30 pb-1">Voir la galerie</span>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
              →
            </div>
          </Link>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }} 
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Scrollez</span>
        <ChevronDown size={24} />
      </motion.div>
    </div>
  );
};

const ServiceCard = ({ title, price, desc, icon: Icon, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50, rotateX: 10 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, type: "spring" }}
    whileHover={{ y: -15, scale: 1.02, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
    className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/50 group relative overflow-hidden"
  >
    {/* Cercle décoratif en background */}
    <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br from-sky-100 to-transparent rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>

    <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-sky-200 group-hover:rotate-6 transition-transform">
      <Icon className="text-white" size={32} />
    </div>
    
    <h3 className="text-2xl font-bold text-slate-800 mb-2">{title}</h3>
    <div className="text-orange-500 font-extrabold text-xl mb-4 flex items-center gap-1">
      {price}
    </div>
    <p className="text-slate-600 mb-8 leading-relaxed relative z-10">{desc}</p>
    
    <Link to="/contact" className="w-full block text-center py-3 rounded-xl bg-slate-100 hover:bg-sky-500 hover:text-white transition-all font-semibold">
      Réserver ce vol
    </Link>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      title: "Baptême Sensation",
      price: "150 000 Ar",
      desc: "L'initiation parfaite. Tandem avec instructeur au-dessus des lacs volcaniques. Adrénaline douce garantie.",
      icon: Bird
    },
    {
      title: "Formation Pilote",
      price: "Sur devis",
      desc: "Devenez autonome en 5 jours. Maîtrisez le vent, le décollage et l'atterrissage. Certification internationale.",
      icon: ShieldCheck
    },
    {
      title: "Bivouac Aérien",
      price: "Aventure Premium",
      desc: "Le rêve ultime. Randonnée, vol au coucher du soleil et nuit sous les étoiles dans des lieux inaccessibles.",
      icon: MapPin
    }
  ];

  return (
    <section id="nos-vols" className="py-32 relative bg-slate-50 overflow-hidden">
      {/* Éléments de fond */}
      <div className="absolute top-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
      <div className="absolute top-20 left-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-20 right-0 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} 
            className="text-sky-600 font-bold tracking-widest uppercase text-sm bg-sky-100 px-4 py-1 rounded-full"
          >
            Nos Formules
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-black text-slate-800 mt-4 mb-6">
            Choisissez votre <span className="text-sky-500">Aile</span>
          </h2>
          <div className="w-24 h-1.5 bg-orange-400 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((s, i) => (
            <ServiceCard key={i} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-r from-sky-600 to-blue-800 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
          {/* Cercles déco */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-orange-500/20 rounded-full blur-2xl"></div>

          <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div className="text-white">
              <h3 className="text-4xl md:text-5xl font-bold mb-6">Prêt à décoller ?</h3>
              <p className="text-sky-100 text-lg mb-8 leading-relaxed">
                N'attendez plus pour vivre l'expérience d'une vie. Notre équipe est prête à répondre à toutes vos questions.
              </p>
              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Phone className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-sky-200">Appelez-nous</p>
                    <p className="font-bold text-lg">+261 34 00 000 00</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Send className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-sky-200">Email</p>
                    <p className="font-bold text-lg">contact@madaparapente.mg</p>
                  </div>
                </li>
              </ul>
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }} 
              whileInView={{ y: 0, opacity: 1 }} 
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl"
            >
              <h4 className="text-2xl font-bold text-slate-800 mb-6">Envoyer un message</h4>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Nom</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition-all" placeholder="Votre nom" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Email</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition-all" placeholder="votre@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Message</label>
                  <textarea rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition-all" placeholder="Je voudrais réserver..."></textarea>
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02]">
                  Envoyer
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 relative z-10">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2 text-white font-bold text-xl">
        <Wind className="text-sky-500" /> MADAPARAPENTE
      </div>
      <div className="text-sm text-center md:text-right">
        <p>&copy; {new Date().getFullYear()} Tous droits réservés.</p>
        <p className="mt-1">Fait avec <span className="text-red-500">❤</span> à Madagascar</p>
      </div>
      <div className="flex gap-4">
        <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors"><Facebook size={18}/></a>
        <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors"><Instagram size={18}/></a>
      </div>
    </div>
  </footer>
);

// --- PAGE ACCUEIL PRINCIPALE ---
const HomePage = () => {
  return (
    <>
      <Hero />
      <Services />
      
      {/* Section Inspiration / Lieux */}
      <section id="lieux" className="py-24 bg-gradient-to-b from-sky-50 to-white relative overflow-hidden">
        <FloatingClouds /> {/* Nuages animés en arrière-plan */}
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ x: -50, opacity: 0 }} 
              whileInView={{ x: 0, opacity: 1 }} 
              transition={{ duration: 0.8 }}
              className="md:w-1/2 relative"
            >
              <div className="absolute inset-0 bg-orange-400 rounded-[2rem] rotate-3 opacity-20 transform translate-x-4 translate-y-4"></div>
              <img 
                src="https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9" 
                alt="Vue du ciel" 
                className="rounded-[2rem] shadow-2xl relative z-10 w-full"
              />
              
              {/* Carte flottante décorative */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-8 bg-white p-4 rounded-xl shadow-lg z-20 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600"><MapPin size={20} /></div>
                  <div>
                    <p className="text-xs text-slate-500">Lieu actuel</p>
                    <p className="font-bold text-slate-800">Antsirabe, Mada</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ x: 50, opacity: 0 }} 
              whileInView={{ x: 0, opacity: 1 }} 
              transition={{ duration: 0.8 }}
              className="md:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-800">
                Pourquoi voler à <span className="text-orange-500 decoration-wavy underline decoration-sky-300">Madagascar ?</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Imaginez glisser silencieusement au-dessus des Hautes Terres. L'air est pur, la vue est infinie. 
                Madagascar offre une aérologie unique au monde : des vents laminaires constants qui garantissent des vols longs et soyeux.
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                {['Paysages à couper le souffle', 'Sécurité maximale garantie', 'Instructeurs passionnés'].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100"
                  >
                    <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                      <ShieldCheck size={16} />
                    </div>
                    <span className="font-medium text-slate-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Gallery />
      <ContactSection />
    </>
  );
};

// --- APP ---

function App() {
  return (
    <div className="font-sans antialiased text-slate-800 bg-white selection:bg-orange-200 selection:text-orange-900">
      <ParagliderProgress />
      <Navbar />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/galerie-complete" element={<FullGallery />} />
        <Route path="/contact" element={<div className="pt-24 min-h-screen bg-slate-50"><ContactForm /></div>} />
      </Routes>
      
      <Footer />
    </div>
  );
}

export default App; 
