import React, { useState } from 'react';
import { Send, Mail, User, MessageSquare, Cloud, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:contact@madaparapente.mg?subject=Contact de ${formData.name}&body=${formData.message}`;
  };

  return (
    <section id="contact-form" className="relative py-20 overflow-hidden bg-gradient-to-b from-slate-50 to-sky-100">
      {/* Éléments d'ambiance en arrière-plan */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-10 right-10 text-sky-400/20"
      >
        <Cloud size={120} />
      </motion.div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="inline-block p-3 bg-white rounded-full shadow-lg text-orange-500 mb-4"
          >
            <Sun className="animate-spin-slow" />
          </motion.div>
          <h2 className="text-sky-600 font-bold tracking-widest uppercase mb-3">Réservation & Infos</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-800">Prêt à <span className="text-orange-500">Décoller</span> ?</h3>
          <p className="text-slate-500 mt-4">Envoyez-nous un message pour préparer votre aventure malgache.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/50"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Nom Complet</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors" size={20} />
                  <input 
                    type="text" 
                    placeholder="Ex: Jean Dupont" 
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-sky-100 outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
              <div className="group">
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors" size={20} />
                  <input 
                    type="email" 
                    placeholder="votre@email.com" 
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-sky-100 outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="group">
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Votre Projet de Vol</label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-5 text-slate-400 group-focus-within:text-sky-500 transition-colors" size={20} />
                <textarea 
                  placeholder="Date souhaitée, nombre de personnes, lieu..." 
                  rows="5"
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-sky-100 outline-none transition-all"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-sky-200 transition-all flex items-center justify-center gap-3 group uppercase tracking-widest"
            >
              <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Envoyer la demande
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;