import { useState, useEffect } from 'react';

const programmesData = [
  {
    id: 1,
    title: "Musculation & Force",
    category: "Renforcement",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    description: "Développe ta masse musculaire avec nos équipements de pointe.",
    tags: ["Haltères", "Machines", "Free Weight"],
    coach: {
      name: "Marcus 'The Rock'",
      role: "Expert Force & Hypertrophie",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400",
      bio: "10 ans d'expérience. Spécialisé dans la transformation corporelle."
    },
    sessions: [
      { title: "Séance Push", desc: "Pectoraux, Épaules, Triceps" },
      { title: "Séance Pull", desc: "Dos, Biceps, Avant-bras" },
      { title: "Séance Legs", desc: "Cuisses, Ischios, Mollets" },
      { title: "Powerlifting", desc: "Squat, Soulevé, Développé" }
    ]
  },
  {
    id: 2,
    title: "Cardio & HIIT",
    category: "Endurance",
    image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=800",
    description: "Brûle des calories et booste ton métabolisme en haute intensité.",
    tags: ["Sprint", "Crossfit", "Cardio"],
    coach: {
      name: "Sarah Blaze",
      role: "Coach Endurance & Performance",
      image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=400",
      bio: "Ancienne athlète olympique. Pousse tes limites."
    },
    sessions: [
      { title: "HIIT 30", desc: "30s effort / 30s repos" },
      { title: "Tabata", desc: "Intensité maximale" },
      { title: "Sprint", desc: "Piste et Vélo" },
      { title: "Boxe Cardio", desc: "Frappes et footwork" }
    ]
  },
  {
    id: 3,
    title: "Yoga & Mobilité",
    category: "Bien-être",
    image: "https://images.unsplash.com/photo-1544367563-12123d832d34?auto=format&fit=crop&q=80&w=800",
    description: "Améliore ta souplesse et ta respiration dans une ambiance apaisante.",
    tags: ["Flexibilité", "Respiration", "Équilibre"],
    coach: {
      name: "Lina Zen",
      role: "Maître Yoga & Méditation",
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=400",
      bio: "Certifiée RYT-500. Retrouve ta paix intérieure."
    },
    sessions: [
      { title: "Vinyasa Flow", desc: "Mouvement fluide" },
      { title: "Hatha", desc: "Postures statiques" },
      { title: "Respiration", desc: "Pranayama" },
      { title: "Stretching", desc: "Soupleur profonde" }
    ]
  },
  {
    id: 4,
    title: "Boxe & Combat",
    category: "Arts Martiaux",
    image: "https://images.unsplash.com/photo-1590595978583-3967cf17d2a4?auto=format&fit=crop&q=80&w=800",
    description: "Dégage ton énergie et apprends les bases du combat.",
    tags: ["Frappes", "Défense", "Conditionnement"],
    coach: {
      name: "Djibo 'Killer'",
      role: "Coach Boxe & MMA",
      image: "https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?auto=format&fit=crop&q=80&w=400",
      bio: "Champion régional. Discipline et technique pure."
    },
    sessions: [
      { title: "Shadow Boxing", desc: "Travail technique" },
      { title: "Sparring", desc: "Combat contrôlé" },
      { title: "Sacs", desc: "Puissance et vitesse" },
      { title: "Défense", desc: "Parades et esquives" }
    ]
  }
];

const Programmes = () => {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (program) => {
    setSelectedProgram(program);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProgram(null), 300);
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section className="bg-black py-24 px-4 font-sans text-white min-h-screen relative overflow-hidden">
      {/* Arrière-plan décoratif subtil */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-red-600 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-600 rounded-full blur-[120px] mix-blend-screen"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* En-tête Minimaliste avec séparation des styles */}
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black tracking-tighter mb-6 flex justify-center items-center gap-4">
            <span className="text-white">NOS</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-br from-orange-400 to-orange-600">
              PROGRAMMES
            </span>
          </h2>
          <p className="text-gray-400 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Une offre complète adaptée à tous tes objectifs. Rejoins <span className="text-white font-semibold">POWERFIT</span>.
          </p>
        </div>

        {/* Grille des cartes modernes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programmesData.map((prog) => (
            <div 
              key={prog.id} 
              onClick={() => openModal(prog)}
              className="group relative h-[500px] w-full overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:shadow-[0_0_40px_rgba(220,38,38,0.3)]"
            >
              {/* Image de fond avec zoom lent */}
              <img 
                src={prog.image} 
                alt={prog.title} 
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              
              {/* Overlay dégradé moderne */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"></div>

              {/* Contenu principal */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end transition-all duration-500 group-hover:justify-start group-hover:pt-12">
                
                {/* Badge Catégorie */}
                <span className="text-xs font-bold tracking-[0.2em] text-red-500 uppercase mb-3 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {prog.category}
                </span>

                {/* Titre */}
                <h3 className="text-3xl font-bold text-white leading-tight mb-4 transform transition-all duration-500 group-hover:translate-y-[-10px]">
                  {prog.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-sm font-light leading-relaxed mb-6 opacity-0 transform translate-y-4 transition-all duration-500 delay-75 group-hover:opacity-100 group-hover:translate-y-0">
                  {prog.description}
                </p>

                {/* Indicateur "Voir plus" */}
                <div className="w-12 h-1 bg-red-600 transform origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100"></div>
                <div className="text-xs text-gray-400 mt-2 opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100">
                  Voir le détail
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL / OVERLAY --- */}
      {isModalOpen && selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Fond avec flou intense */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity duration-300"
            onClick={closeModal}
          ></div>

          {/* Contenu du Modal */}
          <div className="relative w-full max-w-6xl h-[85vh] bg-[#0a0a0a] rounded-[32px] overflow-hidden shadow-2xl border border-white/10 animate-fadeIn flex flex-col">
            
            {/* Bouton Fermer */}
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 z-50 p-3 bg-white/5 hover:bg-white/20 text-white rounded-full transition-all duration-300 backdrop-blur-md border border-white/10 hover:border-white/30"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header du Modal */}
            <div className="relative h-2/5 w-full overflow-hidden shrink-0">
              <img 
                src={selectedProgram.image} 
                alt={selectedProgram.title} 
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"></div>

              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col md:flex-row items-end md:items-center justify-between gap-6">
                
                {/* Info Programme */}
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-widest text-red-500 uppercase bg-white/5 rounded-md border border-white/10">
                    {selectedProgram.category}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-2">
                    {selectedProgram.title}
                  </h2>
                  <div className="flex gap-2">
                    {selectedProgram.tags.map((tag, i) => (
                      <span key={i} className="text-xs text-gray-400 bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Carte Coach */}
                <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 p-3 pr-6 rounded-full md:rounded-2xl">
                  <img 
                    src={selectedProgram.coach.image} 
                    alt={selectedProgram.coach.name} 
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-red-500"
                  />
                  <div className="text-left">
                    <p className="text-sm font-bold text-white leading-none">{selectedProgram.coach.name}</p>
                    <p className="text-xs text-red-400 mt-1">{selectedProgram.coach.role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Corps du Modal : Sessions */}
            <div className="flex-1 p-8 md:p-12 overflow-y-auto bg-[#0a0a0a]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {selectedProgram.sessions.map((session, idx) => (
                  <div 
                    key={idx} 
                    className="group relative p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-red-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                          {session.title}
                        </h4>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {session.desc}
                        </p>
                      </div>
                      <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-red-600 w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <p className="text-gray-500 italic text-sm">"{selectedProgram.coach.bio}"</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Programmes;