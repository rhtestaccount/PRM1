import type { NextApiRequest, NextApiResponse } from 'next';
// Real email sending can be enabled by uncommenting and setting env vars
// import { sendSubmissionEmail } from '../../lib/email';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { dealName, contactName, contactEmail, contactPhone, description } = req.body || {};
  if (!dealName || !contactName || !contactEmail || !contactPhone) return res.status(400).json({ error: 'Missing required fields' });

  // const html = `<h2>New Deal Registration</h2>
  // <p><b>Deal:</b> ${dealName}</p>
  // <p><b>Contact:</b> ${contactName} (${contactEmail}, ${contactPhone})</p>
  // <p><b>Description:</b> ${description || '-'}</p>`;
  // await sendSubmissionEmail(`[Deal] ${dealName}`, html);

  // Simulate success for now
  await new Promise(r => setTimeout(r, 300));
  return res.status(200).json({ ok: true });
}
