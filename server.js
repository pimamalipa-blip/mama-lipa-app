const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send(`
  <html><head><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mama Lipa</title>
  <style>
    body{font-family:Arial;text-align:center;background:#fff7ed;margin:0;padding:20px}
    h1{color:#ea580c;font-size:32px} p{font-size:17px;color:#444}
    .card{background:white;border-radius:15px;padding:20px;margin:15px auto;max-width:400px;box-shadow:0 4px 12px #00000015}
    .prix{font-size:28px;color:#16a34a;font-weight:bold}
    .btn{display:block;background:#25D366;color:white;padding:15px;border-radius:30px;text-decoration:none;font-weight:bold;font-size:18px;margin:20px auto;max-width:350px}
    .btn2{background:#ea580c}
  </style></head>
  <body>
    <h1>🍲 Mama Lipa</h1>
    <p>Mangez bien, payez après. Livraison rapide à Kinshasa.</p>
    <div class="card"><h2>🍗 Poulet + Riz</h2><div class="prix">15 000 FC</div><p>Délicieux poulet grillé, riz, légumes</p></div>
    <div class="card"><h2>🐟 Poisson + Fufu</h2><div class="prix">18 000 FC</div><p>Poisson frais, fufu, sauce tomate</p></div>
    <div class="card"><h2>🥩 Brochettes + Plantain</h2><div class="prix">12 000 FC</div><p>Brochettes de boeuf, banane plantain</p></div>
    <a class="btn" href="https://wa.me/243000000000?text=Bonjour%20Mama%20Lipa,%20je%20veux%20commander">📱 Commander sur WhatsApp</a>
    <a class="btn btn2" href="https://wa.me/243000000000?text=Bonjour,%20je%20veux%20payer%20apres">💳 Payer Après</a>
    <p>📍 Kinshasa - Livraison 30 min</p>
  </body></html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Serveur en ligne sur ' + PORT));
