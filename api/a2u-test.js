import PiNetwork from "pi-backend";

export default async function handler(req, res) {
  try {
    const { uid } = req.body || {};
    if (!uid) return res.status(400).json({ ok: false, error: "UID manquant" });

    const pi = new PiNetwork(
      process.env.PI_API_KEY || process.env.PI_TESTNET_API_KEY,
      process.env.PI_WALLET_PRIVATE_SEED
    );

    const incompleteRes = await pi.getIncompleteServerPayments();
const incomplete = Array.isArray(incompleteRes) ? incompleteRes : (incompleteRes.incomplete_server_payments || []);
    for (const p of incomplete) {
      if (p.transaction && p.transaction.txid) {
        await pi.completePayment(p.identifier, p.transaction.txid);
      } else {
        await pi.cancelPayment(p.identifier);
      }
    }

    const paymentId = await pi.createPayment({
      amount: 0.01,
      memo: "Mama Lipa - Test remboursement",
      metadata: { type: "a2u_test" },
      uid: uid
    });

    const txid = await pi.submitPayment(paymentId);
    await pi.completePayment(paymentId, txid);

    return res.status(200).json({ ok: true, paymentId, txid });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e && e.message || e) + " | " + JSON.stringify((e && e.response && e.response.data) || {}) });
  }
}
