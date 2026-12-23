export default async function handler(req, res) {
  const { uid, amount } = req.body;
  const API_KEY = process.env.PI_TESTNET_API_KEY;
  const r = await fetch('https://api.minepi.com/v2/payments', {
    method: 'POST',
    headers: {
      Authorization: `Key ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      amount: amount || 0.01,
      memo: 'Mama Lipa - Test remboursement',
      metadata: { type: 'a2u_test' },
      uid: uid
    })
  });
  const data = await r.json();
  res.status(200).json(data);
}
