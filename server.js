const express = require('express');
const cors = require('cors');
const path = require('path');
const StellarSdk = require('stellar-sdk');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/envoyer-5', async (req, res) => {
  try {
    const seed = process.env.PI_TESTNET_WALLET_SEED;
    if (!seed) return res.send('Erreur: PI_TESTNET_WALLET_SEED manquant dans Render');

    const server = new StellarSdk.Horizon.Server('https://api.testnet.minepi.com');
    const keypair = StellarSdk.Keypair.fromSecret(seed);

    const destinations = [
      'GD6FTYSJNFPV47JEQ5YSLQYN3W3C3KKB3F5RB4TS33HQGIHT462NKRWE',
      'GB37Z6YVTB7QQX2UGSQ5OR2JA3FLMVP6URDV33KATXMUJQ2KP6C3M7SN',
 "GAJSLGWI5PNGYY5Q74JST7I7GLDM6PQBBMFB44ECJUIYZWPWEERZ7WBA",     
      'GD6VUAMFDDXSR26KOLT4IOFSV47STDW4DUISFYZ5KQ4L7PI2MYEERJVQ',
      'GCIPWCFKUGO7UIOW5GQV6MCBHIH3M6CKMSNAH5CMI3V25PRF4S3BT4I6'
    ];

    let results = [];
    for (let dest of destinations) {
    
  dest = dest.replace(/0/g, 'O').replace(/1/g, 'I');
      let exists = true;
      try {
        await server.loadAccount(dest);
      } catch (e) {
        exists = false;
      }

      const account = await server.loadAccount(keypair.publicKey());
      const builder = new StellarSdk.TransactionBuilder(account, {
        fee: '100000',
        networkPassphrase: 'Pi Testnet'
      });

      if (exists) {
        builder.addOperation(StellarSdk.Operation.payment({
          destination: dest,
          asset: StellarSdk.Asset.native(),
          amount: '0.01'
        }));
      } else {
        builder.addOperation(StellarSdk.Operation.createAccount({
          destination: dest,
          startingBalance: '1'
        }));
      }

      const tx = builder.setTimeout(60).build();
      tx.sign(keypair);
      const result = await server.submitTransaction(tx);
      results.push(dest + (exists ? ' OK paiement ' : ' OK creation ') + result.hash);
    }
    res.send('5 envois reussis !<br><br>' + results.join('<br><br>'));
  } catch (e) {
    const detail = e.response && e.response.data ? JSON.stringify(e.response.data) : e.message;
    res.status(500).send('Erreur: ' + detail);
  }
});

const PiNetwork = require('pi-backend').default || require('pi-backend');
app.post('/api/a2u-test.js', async (req, res) => {
  try {
    const pi = new PiNetwork(process.env.PI_TESTNET_API_KEY, process.env.PI_TESTNET_WALLET_SEED);
    const paymentId = await pi.createPayment({ amount: 0.01, memo: 'Mama Lipa test A2U', metadata: { test: true }, uid: req.body.uid });
    const txid = await pi.submitPayment(paymentId);
    await pi.completePayment(paymentId, txid);
    res.json({ ok: true, paymentId: paymentId, txid: txid });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});app.listen(PORT, () => {
  console.log('Mama Lipa demarre sur le port ' + PORT);
});
