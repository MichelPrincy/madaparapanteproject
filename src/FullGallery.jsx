import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Compass, Wind, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const allPhotos = [
  { id: 1, url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9", title: "Lagon de Madagascar", category: "Paysage" },
  { id: 2, url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9", title: "Instant Décollage", category: "Aventure" },
  { id: 3, url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9", title: "Liberté Pure", category: "Vol" },
  { id: 4, url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9", title: "Horizon Infini", category: "Nature" },
  { id: 5, url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9", title: "Rizières Hautes Terres", category: "Culture" },
  { id: 6, url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9", title: "L'Équipe MadaParapente", category: "Staff" },
];

const FullGallery = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Barre de progression lecture */}
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-orange-500 origin-left z-[70]" style={{ scaleX }} />

      {/* Arrière-plan stylisé */}
      <div className="fixed inset-0 z-0 opacity-40">
        <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-sky-200 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-orange-100 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-25">
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-16">
          <Link to="/" className="group flex items-center gap-3 text-slate-800 font-bold bg-white/50 backdrop-blur-md px-5 py-2.5 rounded-full border border-slate-200 hover:bg-white transition-all">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
            <span>Retour</span>
          </Link>
          
        </nav>

        <header className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ rotate: -10, opacity: 0 }} 
            animate={{ rotate: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-600 text-sm font-bold mb-6"
          >
            <Camera size={16} /> GALERIE OFFICIELLE
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-800 mb-6 tracking-tight">
            Vues du <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">Septième Ciel</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            Découvrez Madagascar sous un angle que peu de gens ont la chance de contempler.
          </p>
        </header>

        {/* Grille de Photos Améliorée */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {allPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="relative break-inside-avoid group cursor-none"
            >
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl bg-slate-100">
                <img 
                  src={photo.url} 
                  alt={photo.title} 
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="overflow-hidden">
                    <motion.p 
                      initial={{ y: 20 }} 
                      whileInView={{ y: 0 }}
                      className="text-orange-400 font-bold text-sm tracking-widest uppercase mb-2"
                    >
                      {photo.category}
                    </motion.p>
                    <motion.h4 
                      initial={{ y: 30 }} 
                      whileInView={{ y: 0 }}
                      className="text-white font-bold text-2xl"
                    >
                      {photo.title}
                    </motion.h4>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action de fin */}
        <footer className="mt-32 text-center bg-slate-900 rounded-[3rem] p-12 md:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Envie de créer vos propres souvenirs ?</h2>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-400 text-white font-black px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105"
            >
              Réserver mon vol <Compass className="animate-spin-slow" />
            </Link>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
};

export default FullGallery;