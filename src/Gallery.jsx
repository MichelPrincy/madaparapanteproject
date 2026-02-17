import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Camera, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

// Données des photos (J'ai repris vos liens existants + des placeholders)
const photoData = [
  {
    id: 1,
    url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/484338601_1050262133786256_1347483458090980502_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSq50y2bbPtHqvxdMqwgIuRWnKsnWVw3RFacqydZXDdGDERIuQo_Nuanjga-jiXUrvKNQGUNXTwFHm2etiJKPt&_nc_ohc=0dJiOgkPfKUQ7kNvwEgyJfT&_nc_oc=AdmAVk9ZmXpi8-IK8oCXbaeJD8f1l8E1ppPqc2kmZQtlJ_cHJKa6EAs8LndbJks38oM&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=LaxzotfiDvs47CyCYVAHmA&oh=00_AfthnntoR4VhUxN1igSmsFOdaXPrx0y42ReJj7z2soJLAQ&oe=699A03C9",
    title: "Survol du lagon",
    desc: "Une vue imprenable sur les eaux turquoises."
  },
  {
    id: 2,
    url: "https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/546843837_1191364496342685_625469963280092676_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF5HaKCSoWhSki8x9TtwslFecxSS8c_o7x5zFJLxz-jvKiTDypbkq7dszBQJa3rQIPI-R7T_H0LpqBLZwpSagDk&_nc_ohc=-XonBBJa87cQ7kNvwHGlUQk&_nc_oc=AdlSsXVtl2V3am1YaYdsmH3tntriz2V6ZXwYmkq-7dKXp4z4Uiby2Dblrg9teUsZgOk&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=Ko2vvovxxj8das3gVYGO7w&oh=00_AfvmzB9uPDhChJUW1BHXGn7Cc0TQjEUM6YVksvQlTOsI6w&oe=699A1FC1",
    title: "Décollage réussie",
    desc: "Session du matin avec les élèves."
  },
  // Placeholders pour remplir la grille (à remplacer par vos vrais liens)
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1516933587668-3c97db465433?auto=format&fit=crop&q=80&w=800",
    title: "Liberté totale",
    desc: "Au-dessus des Hautes Terres."
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1445543949271-353f15a915db?auto=format&fit=crop&q=80&w=800",
    title: "Coucher de soleil",
    desc: "Vol crépusculaire inoubliable."
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1605522467784-a4f66107b22a?auto=format&fit=crop&q=80&w=800",
    title: "Vue panoramique",
    desc: "Les rizières vues du ciel."
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1502209786438-5188806551b8?auto=format&fit=crop&q=80&w=800",
    title: "Esprit d'équipe",
    desc: "Préparation avant le grand saut."
  }
];

const Gallery = () => {
  return (
    <section id="galerie" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-mada-sky font-bold tracking-widest uppercase mb-3">Notre Galerie</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-800">Dernières Publications</h3>
          </div>
          <button className="hidden md:flex items-center gap-2 text-slate-600 hover:text-mada-sky transition-colors font-medium mt-4 md:mt-0">
            <Instagram size={20} />
            Suivez-nous sur Instagram
          </button>
        </div>

        {/* Grille de photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photoData.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-80 overflow-hidden rounded-2xl cursor-pointer shadow-lg"
            >
              {/* Image */}
              <img 
                src={photo.url} 
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay au survol */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-white text-xl font-bold mb-1">{photo.title}</h4>
                  <p className="text-slate-300 text-sm">{photo.desc}</p>
                </div>
              </div>

              {/* Icone top right */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ExternalLink className="text-white w-5 h-5" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
            {/* Remplacer la balise <a> par <Link> */}
            <Link to="/galerie-complete" className="inline-flex items-center gap-2 bg-mada-dark text-white px-8 py-3 rounded-full hover:bg-slate-800 transition-colors">
                <Camera size={20} />
                Voir toutes les photos
            </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;