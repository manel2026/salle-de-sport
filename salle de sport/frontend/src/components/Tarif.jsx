import { useState } from 'react';
import { Check, X, Crown, Activity, Zap } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      price: isAnnual ? 19 : 25,
      description: "L'essentiel pour commencer votre transformation.",
      features: [
        "Accès à la salle PowerFit",
        "1 cours collectif par semaine",
        "Application de suivi basique",
        "Accès aux vestiaires"
      ],
      notIncluded: ["Accès illimité aux cours", "Coach personnel", "Espace sauna"],
      popular: false
    },
    {
      name: "Power Pro",
      price: isAnnual ? 39 : 49,
      description: "L'expérience complète pour aller plus loin.",
      features: [
        "Accès illimité à la salle",
        "Cours collectifs illimités (Yoga, Cross, Boxe)",
        "Suivi nutritionnel mensuel",
        "Accès prioritaire aux réservations",
        "Espace Sauna & Hammam"
      ],
      notIncluded: ["Coach personnel dédié"],
      popular: true,
      badge: "Le plus populaire"
    },
    {
      name: "Elite",
      price: isAnnual ? 79 : 99,
      description: "L'excellence pour une performance totale.",
      features: [
        "Tout inclus du pack Pro",
        "Coach personnel (2x/semaine)",
        "Plan de nutrition personnalisé",
        "Accès VIP & Lounge",
        "Boutique PowerFit : -20%"
      ],
      notIncluded: [],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8 font-sans text-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Trouvez votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">puissance</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
            Des formules flexibles adaptées à votre rythme. Rejoignez l'élite du fitness dès aujourd'hui.
          </p>

          {/* Toggle Switch */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-slate-500'}`}>Mensuel</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-7 bg-slate-800 rounded-full transition-colors duration-300 focus:outline-none border border-slate-700"
            >
              <div className={`absolute top-1 left-1 w-5 h-5 bg-orange-500 rounded-full shadow-lg transition-transform duration-300 ${isAnnual ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-slate-500'}`}>
              Annuel <span className="text-xs text-orange-400 ml-1 font-bold">(-20%)</span>
            </span>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative group rounded-2xl p-8 transition-all duration-500 border ${
                plan.popular 
                  ? 'bg-slate-900/80 border-orange-500/50 shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)] scale-105 z-10' 
                  : 'bg-slate-900/40 border-slate-800 hover:border-slate-600 hover:bg-slate-900/60'
              } backdrop-blur-sm`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-orange-400 to-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Crown size={12} /> {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-bold ${plan.popular ? 'text-white' : 'text-slate-200'}`}>
                  {plan.name}
                </h3>
                <p className="text-sm text-slate-400 mt-2 h-10">{plan.description}</p>
              </div>

              <div className="mb-6 flex items-baseline">
                <span className="text-4xl font-extrabold text-white">{plan.price}€</span>
                <span className="text-slate-500 ml-2">/mois</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-300">
                    <Check className={`w-5 h-5 mr-3 flex-shrink-0 ${plan.popular ? 'text-orange-400' : 'text-slate-500'}`} />
                    {feature}
                  </li>
                ))}
                {plan.notIncluded.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-600 opacity-60">
                    <X className="w-5 h-5 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3.5 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                plan.popular 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-400 hover:to-orange-500 shadow-lg shadow-orange-500/30' 
                  : 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'
              }`}>
                Commencer maintenant
              </button>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center opacity-80 border-t border-slate-900 pt-8">
          <div className="flex flex-col items-center">
            <div className="bg-slate-900 p-3 rounded-full mb-3 border border-slate-800">
              <Activity className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-sm font-medium text-slate-400">Equipements de pointe</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-slate-900 p-3 rounded-full mb-3 border border-slate-800">
              <Zap className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-sm font-medium text-slate-400">Résiliation à tout moment</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-slate-900 p-3 rounded-full mb-3 border border-slate-800">
              <Check className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-sm font-medium text-slate-400">Satisfaction garantie</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;