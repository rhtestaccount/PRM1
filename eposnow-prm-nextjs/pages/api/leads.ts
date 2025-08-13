import type { NextApiRequest, NextApiResponse } from 'next';
// import { sendSubmissionEmail } from '../../lib/email';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { company, contact, email, notes } = req.body || {};
  if (!company || !contact || !email) return res.status(400).json({ error: 'Missing required fields' });

  // const html = `<h2>New Lead Referral</h2>
  // <p><b>Company:</b> ${company}</p>
  // <p><b>Contact:</b> ${contact} (${email})</p>
  // <p><b>Notes:</b> ${notes || '-'}</p>`;
  // await sendSubmissionEmail(`[Lead] ${company}`, html);

  await new Promise(r => setTimeout(r, 300));
  return res.status(200).json({ ok: true });
}
