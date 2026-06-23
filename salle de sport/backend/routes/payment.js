const prices = {
  'starter': { Renforcement: 19, Endurance: 19, 'Bien-être': 15, 'Arts Martiaux': 22 }, // Exemple: Boxe plus chère
  'pro': { Renforcement: 39, Endurance: 39, 'Bien-être': 29, 'Arts Martiaux': 45 },
  'elite': { Renforcement: 79, Endurance: 79, 'Bien-être': 59, 'Arts Martiaux': 89 }
};

app.post('/api/create-payment-intent', async (req, res) => {
  const { name, email, category, level } = req.body;

  // Validation
  const validCategories = ['Renforcement', 'Endurance', 'Bien-être', 'Arts Martiaux'];
  if (!validCategories.includes(category)) return res.status(400).json({ error: 'Catégorie invalide' });

  const price = prices[level] [category];
  const amountInCents = price * 100;

  
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountInCents,
    currency: 'eur',
    metadata: { category, level, userId: 'temp_user' }
  });

  const newSub = new Subscription({
    user: null, 
    category,
    level,
    price,
    stripePaymentIntentId: paymentIntent.id,
    status: 'pending'
  });
  await newSub.save();

  res.send({ clientSecret: paymentIntent.client_secret, price });
});