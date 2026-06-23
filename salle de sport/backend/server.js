require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true })); // Autorise ton frontend
app.use(express.json());
// Important pour les webhooks Stripe (nous le ferons plus bas)
app.use('/api/webhook', express.raw({ type: 'application/json' }));

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connecté'))
  .catch(err => console.error('Erreur MongoDB:', err));

// --- MODÈLE UTILISATEUR/ABONNEMENT ---
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  plan: { type: String, enum: ['starter', 'pro', 'elite'], required: true },
  stripeCustomerId: String,
  subscriptionStatus: { type: String, default: 'pending' }, 
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);


// 1. Créer l'intention de paiement
app.post('/api/create-payment-intent', async (req, res) => {
  const { name, email, plan } = req.body;

  // Définir le prix selon le plan (en centimes)
  const prices = {
    starter: 1900, 
    pro: 3900,     
    elite: 7900   
  };

  const amount = prices[plan];
  if (!amount) return res.status(400).json({ error: 'Plan invalide' });

  try {
    // Créer ou récupérer un client Stripe
    let customer;
    const existingCustomer = await stripe.customers.list({ email });
    if (existingCustomer.data.length > 0) {
      customer = existingCustomer.data;
    } else {
      customer = await stripe.customers.create({ email, name });
    }

    // Créer l'intention de paiement
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: 'eur',
      customer: customer.id,
      metadata: { userId: 'new_user', plan: plan } // On sauvegarde les infos pour le webhook
    });

    // Sauvegarder la demande en DB en statut 'pending'
    const newUser = new User({
      name,
      email,
      plan,
      stripeCustomerId: customer.id,
      subscriptionStatus: 'pending'
    });
    await newUser.save();

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 2. Webhook Stripe (Pour confirmer le paiement)
app.post('/api/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    // Vérifier que l'événement vient vraiment de Stripe
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET // Tu devras ajouter cette clé dans ton .env plus tard
    );
  } catch (err) {
    console.log(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Gérer l'événement
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const userId = paymentIntent.metadata.userId; 
    
    // Mettre à jour l'utilisateur en DB
    await User.findOneAndUpdate(
      { stripeCustomerId: paymentIntent.customer },
      { subscriptionStatus: 'active' }
    );
    console.log(`Paiement accepté pour l'utilisateur ${paymentIntent.customer}`);
  }

  res.json({ received: true });
});

// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur backend lancé sur le port ${PORT}`));