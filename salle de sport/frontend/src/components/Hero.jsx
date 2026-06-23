import { ArrowRight, X, FileText, TrendingUp, Users, Clock, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [activeFeature, setActiveFeature] = useState(null);

  const features = [
    {
      id: 'equipements',
      title: "Équipements Pro",
      desc: "Technologie de pointe",
      accent: "from-yellow-400 to-orange-500",
      bgAccent: "bg-yellow-500/10",
      letter: "E",
      hoverText: "Découvrir",
      detailCards: [
        {
          title: "Matériel Cardio",
          desc: "Tapis et vélos dernière génération",
          icon: <TrendingUp className="w-6 h-6 text-yellow-400" />,
          bg: "bg-yellow-500/10",
          border: "border-yellow-500/20"
        },
        {
          title: "Musculation",
          desc: "Poids libres et machines guidées",
          icon: <Zap className="w-6 h-6 text-orange-400" />,
          bg: "bg-orange-500/10",
          border: "border-orange-500/20"
        },
        {
          title: "Zones Extérieures",
          desc: "Espaces de training au grand air",
          icon: <Clock className="w-6 h-6 text-yellow-400" />,
          bg: "bg-yellow-500/10",
          border: "border-yellow-500/20"
        }
      ]
    },
    {
      id: 'coachs',
      title: "Coachs Experts",
      desc: "Suivi personnalisé",
      accent: "from-cyan-400 to-blue-500",
      bgAccent: "bg-cyan-500/10",
      letter: "C",
      hoverText: "Rencontrer",
      detailCards: [
        {
          title: "Coachs Certifiés",
          desc: "Diplômés d'État et experts",
          icon: <Users className="w-6 h-6 text-cyan-400" />,
          bg: "bg-cyan-500/10",
          border: "border-cyan-500/20"
        },
        {
          title: "Plans Personnalisés",
          desc: "Adaptés à vos objectifs",
          icon: <FileText className="w-6 h-6 text-blue-400" />,
          bg: "bg-blue-500/10",
          border: "border-blue-500/20"
        },
        {
          title: "Suivi Mensuel",
          desc: "Bilan et ajustements réguliers",
          icon: <Clock className="w-6 h-6 text-cyan-400" />,
          bg: "bg-cyan-500/10",
          border: "border-cyan-500/20"
        }
      ]
    },
    {
      id: 'communaute',
      title: "Communauté",
      desc: "+2000 membres motivés",
      accent: "from-purple-400 to-pink-500",
      bgAccent: "bg-purple-500/10",
      letter: "C",
      hoverText: "Rejoindre",
      detailCards: [
        {
          title: "Événements Mensuels",
          desc: "Compétitions et sorties sportives",
          icon: <Users className="w-6 h-6 text-purple-400" />,
          bg: "bg-purple-500/10",
          border: "border-purple-500/20"
        },
        {
          title: "Challenges",
          desc: "Défis collectifs et récompenses",
          icon: <TrendingUp className="w-6 h-6 text-pink-400" />,
          bg: "bg-pink-500/10",
          border: "border-pink-500/20"
        },
        {
          title: "Espace Social",
          desc: "Groupes et discussions en ligne",
          icon: <Users className="w-6 h-6 text-purple-400" />,
          bg: "bg-purple-500/10",
          border: "border-purple-500/20"
        }
      ]
    },
    {
      id: 'acces',
      title: "Accès 24/7",
      desc: "Illimité & Sans contrainte",
      accent: "from-emerald-400 to-green-500",
      bgAccent: "bg-emerald-500/10",
      letter: "A",
      hoverText: "Accéder",
      detailCards: [
        {
          title: "Entrée Illimitée",
          desc: "Accès à tout moment sans limite",
          icon: <Clock className="w-6 h-6 text-emerald-400" />,
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/20"
        },
        {
          title: "Douches & Vestiaires",
          desc: "Équipements complets et propres",
          icon: <Users className="w-6 h-6 text-green-400" />,
          bg: "bg-green-500/10",
          border: "border-green-500/20"
        },
        {
          title: "Parking Privé",
          desc: "Accès sécurisé pour les membres",
          icon: <Clock className="w-6 h-6 text-emerald-400" />,
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/20"
        }
      ]
    }
  ];

  const handleOpenFeature = (feature) => {
    setActiveFeature(feature);
    setTimeout(() => {
      const detailsSection = document.getElementById('details-section');
      if (detailsSection) {
        detailsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleClose = () => {
    setActiveFeature(null);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-gray-900 pt-20 font-sans">
      
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-105"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>
      </div>

      {/* Conteneur principal */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center w-full max-w-7xl py-10">
        
        <span className="relative inline-block px-6 py-2 mb-8 text-xs sm:text-sm font-extrabold tracking-widest text-yellow-400 uppercase bg-black/60 border border-yellow-400/30 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(250,204,21,0.3)]">
          <span className="relative z-10 flex items-center gap-2">
            Offre Spéciale Été
          </span>
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white leading-tight mb-6 drop-shadow-2xl break-words">
          DÉBLOQUEZ <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500">
            VOTRE POTENTIEL
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed px-2 font-light">
          Rejoignez <strong className="text-white font-semibold">POWERFIT</strong>. L'alliance parfaite entre technologie, expertise humaine et une communauté qui vous pousse à aller plus loin.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto mb-16">
        <button className="group relative px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full text-base sm:text-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.4)] w-full sm:w-auto flex items-center justify-center overflow-hidden">
            <span className="relative z-10 flex items-center">
             <Link to='/contact'>S'INSCRIRE MAINTENANT</Link>
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        
          
          <button className="px-8 py-4 bg-transparent border border-white/20 hover:bg-white/5 hover:border-white/40 text-white font-semibold rounded-full text-base sm:text-lg transition-all w-full sm:w-auto relative overflow-hidden group">
            <span className="relative z-10"><Link to='/tarifs'>Voir les Tarifs</Link></span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
          </button>
        </div>

        {/* GRILLE DE CARTES PRINCIPALES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mb-16">
          {features.map((item, index) => (
            <div 
              key={index}
              className="group relative h-48 sm:h-56 w-full rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] cursor-pointer"
              onClick={() => handleOpenFeature(item)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${item.accent} scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top`} />

              <div className="relative z-10 h-full flex flex-col justify-between p-5 text-left">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenFeature(item);
                      }}
                      className={`text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br ${item.accent} opacity-80 group-hover:opacity-100 transition-opacity hover:scale-110 focus:outline-none`}
                      title={`Voir les détails pour ${item.title}`}
                    >
                      {item.letter}
                    </button>
                    <div className={`w-2 h-2 rounded-full ${item.bgAccent} border border-white/20 group-hover:scale-125 transition-transform duration-300`} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium group-hover:text-gray-300 transition-colors">
                    {item.desc}
                  </p>
                </div>

                <div className="opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center text-xs font-bold tracking-wide text-white">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r ${item.accent} mr-2`}>NOUVEAU</span>
                  <span>{item.hoverText}</span>
                  <ArrowRight className="w-3 h-3 ml-1 rotate-45" />
                </div>
              </div>

              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent z-20 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* SECTION DE DÉTAILS (CARTES AFFICHÉES AU CLIQUE) */}
        <div id="details-section" className={`w-full max-w-6xl transition-all duration-500 ${activeFeature ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
          {activeFeature && (
            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
              {/* Header de la section détaillée */}
              <div className={`flex flex-col md:flex-row items-start md:items-center justify-between mb-8 p-6 rounded-2xl bg-gradient-to-r ${activeFeature.accent} bg-opacity-10 border border-white/10`}>
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {activeFeature.letter} - {activeFeature.title}
                  </h2>
                  <p className="text-white/90 text-lg">
                    {activeFeature.desc}
                  </p>
                </div>
                <button 
                  onClick={handleClose}
                  className="mt-4 md:mt-0 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Grille des cartes détaillées */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeFeature.detailCards.map((card, idx) => (
                  <div 
                    key={idx}
                    className={`p-6 rounded-2xl border ${card.border} ${card.bg} hover:scale-105 transition-transform duration-300 cursor-default`}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-white/10 rounded-xl">
                        {card.icon}
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer de la section détaillée */}
              <div className="mt-8 pt-6 border-t border-white/10 text-center">
                <p className="text-gray-400 text-sm">
                  Cliquez sur <strong className="text-white">Fermer</strong> pour revenir à la grille principale.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Styles CSS spécifiques pour l'animation de brillance */}
      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Hero;