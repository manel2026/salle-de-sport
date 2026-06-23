import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';

const stripePromise = loadStripe('pk_test_TON_CLE_PUBLIQUE_ICI');

const CheckoutForm = ({ formData, setFormData, setSuccessMessage, setErrorMessage }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      console.error("Stripe ou Elements non chargés");
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const { data } = await axios.post('http://localhost:5000/api/create-payment-intent', {
        name: formData.name,
        email: formData.email,
        category: formData.category, 
        level: formData.level       
      });

      const clientSecret = data.clientSecret;

      if (!clientSecret) {
        throw new Error("Erreur: Impossible de récupérer la clé de paiement.");
      }

      // 2. Confirmer le paiement avec Stripe
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: formData.name,
            email: formData.email,
          },
        },
      });

      if (result.error) {
        setErrorMessage(result.error.message || "Erreur de paiement.");
        setLoading(false);
      } else {
        if (result.paymentIntent.status === 'succeeded') {
          setSuccessMessage(`Merci ${formData.name} ! Votre inscription pour le programme ${formData.category} (Offre ${formData.level}) est validée.`);
          
          // Réinitialiser le formulaire après succès
          setFormData({
            name: '',
            email: '',
            category: 'Renforcement', 
            level: 'starter',         
            message: ''
          });
          setLoading(false);
        }
      }
    } catch (err) {
      console.error("Erreur complète:", err);
      setErrorMessage(err.response?.data?.error || "Une erreur est survenue lors du traitement.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Champs Nom et Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">Nom complet</label>
          <input
            type="text" id="name" name="name" value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="block w-full px-4 py-3 bg-black/40 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-orange-400 outline-none transition-all"
            placeholder="Jean Dupont"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">Email</label>
          <input
            type="email" id="email" name="email" value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="block w-full px-4 py-3 bg-black/40 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-orange-400 outline-none transition-all"
            placeholder="jean@exemple.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-1">
          Programme souhaité
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
          className="block w-full px-4 py-3 bg-black/40 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-orange-400 outline-none transition-all cursor-pointer"
        >
          <option value="">Sélectionnez un programme</option>
          <option value="Renforcement">Renforcement (Musculation & Force)</option>
          <option value="Endurance">Endurance (Cardio & HIIT)</option>
          <option value="Bien-être">Bien-être (Yoga & Mobilité)</option>
          <option value="Arts Martiaux">Arts Martiaux (Boxe & Combat)</option>
        </select>
      </div>

      {/* Sélection du Niveau (Prix) */}
      <div>
        <label htmlFor="level" className="block text-sm font-medium text-slate-300 mb-1">
          Formule tarifaire
        </label>
        <select
          id="level"
          name="level"
          value={formData.level}
          onChange={(e) => setFormData({ ...formData, level: e.target.value })}
          required
          className="block w-full px-4 py-3 bg-black/40 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-orange-400 outline-none transition-all cursor-pointer"
        >
          <option value="starter">Starter (19€/mois) - L'essentiel</option>
          <option value="pro">Power Pro (39€/mois) - Le plus populaire</option>
          <option value="elite">Elite (79€/mois) - Performance totale</option>
        </select>
        <p className="mt-2 text-xs text-slate-500 italic">
          {formData.level === 'starter' && "L'essentiel pour commencer votre transformation."}
          {formData.level === 'pro' && "L'expérience complète pour aller plus loin."}
          {formData.level === 'elite' && "Tout inclus avec coach personnel et plan nutrition."}
        </p>
      </div>

      {/* Champ Message (Optionnel) */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-1">
          Message (optionnel)
        </label>
        <textarea
          id="message"
          name="message"
          rows="3"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="block w-full px-4 py-3 bg-black/40 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-orange-400 outline-none transition-all resize-none"
          placeholder="Une question spécifique ?"
        />
      </div>

      {/* Élément de carte de crédit sécurisé Stripe */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">Paiement sécurisé</label>
        <div className="p-3 bg-black/40 border border-slate-700 rounded-lg focus-within:ring-2 focus-within:ring-orange-400 transition-all">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#ffffff',
                  '::placeholder': { color: '#64748b' },
                },
              },
            }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Paiement sécurisé par Stripe. Vos données bancaires ne sont pas stockées.
        </p>
      </div>

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full group relative flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-orange-500/25"
      >
        {loading ? 'Traitement en cours...' : 'S\'INSCRIRE MAINTENANT'}
      </button>
    </form>
  );
};

// --- COMPOSANT PRINCIPAL CONTACT ---
const Contact = () => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    category: 'Renforcement', 
    level: 'starter',         
    message: '' 
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  return (
    <section className="bg-black py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Effets de fond */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-orange-900/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-orange-800/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* En-tête */}
        <div className="text-center mb-16">
          <span className="text-orange-400 font-semibold tracking-wide uppercase text-sm">Rejoignez POWERFIT</span>
          <h2 className="mt-2 text-4xl font-extrabold text-white sm:text-5xl tracking-tight">
            Débloquez votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Potentiel</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400">
            Équipements de pointe, coachs experts et une communauté motivée vous attendent.
            Ne laissez plus rien vous arrêter.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          
          {/* Colonne Gauche : Informations */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-6 bg-orange-500 rounded-full mr-3"></span>
                Pourquoi nous choisir ?
              </h3>
              <ul className="space-y-4">
                {[
                  "Équipements de pointe et technologie de pointe",
                  "Coaches experts et suivi personnalisé",
                  "Communauté active (+2000 membres)",
                  "Accès 24/7 illimité"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start text-slate-300">
                    <svg className="w-5 h-5 text-orange-400 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Offre Spéciale */}
            <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-2xl border border-orange-500/20 relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <h4 className="text-lg font-bold text-orange-400 mb-2 relative z-10">
                Offre Spéciale Été
              </h4>
              <p className="text-slate-400 text-sm mb-4 relative z-10">
                Débloquez votre potentiel ! Réservez votre place dès maintenant pour bénéficier de nos meilleurs tarifs.
              </p>
              <div className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-wider rounded-full relative z-10 border border-orange-500/20">
                -20% sur l'annuel
              </div>
            </div>
          </div>

          {/* Colonne Droite : Formulaire */}
          <div className="lg:col-span-3">
            <div className="bg-slate-900 p-8 sm:p-10 rounded-2xl shadow-2xl border border-slate-800">
              <h3 className="text-2xl font-bold text-white mb-2">S'inscrire maintenant</h3>
              <p className="text-slate-400 mb-8 text-sm">Complétez le formulaire ci-dessous pour démarrer votre transformation.</p>
              
              {successMessage && (
                <div className="mb-6 p-4 bg-green-900/30 border border-green-500 text-green-400 rounded-lg text-center animate-pulse">
                  {successMessage}
                </div>
              )}
              {errorMessage && (
                <div className="mb-6 p-4 bg-red-900/30 border border-red-500 text-red-400 rounded-lg text-center">
                  {errorMessage}
                </div>
              )}
              
              {/* Wrapper Stripe Elements */}
              <Elements stripe={stripePromise}>
                <CheckoutForm 
                  formData={formData} 
                  setFormData={setFormData} 
                  setSuccessMessage={setSuccessMessage}
                  setErrorMessage={setErrorMessage}
                />
              </Elements>
              
              <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                                <p className="text-xs text-slate-500 flex items-center justify-center gap-2">
                  <svg className="w-3 h-3 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Résiliation à tout moment
                  <span className="mx-1 text-slate-700">•</span>
                  <svg className="w-3 h-3 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Satisfaction garantie
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;