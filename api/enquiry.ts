import type { IncomingMessage, ServerResponse } from 'http';

interface VercelRequest extends IncomingMessage {
  body?: Record<string, unknown>;
  method?: string;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
}

function cleanText(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const fullName = cleanText(body.fullName, 120);
  const email = cleanText(body.email, 160);
  const country = cleanText(body.country, 100);
  const phone = cleanText(body.phone, 40);
  const destination = cleanText(body.destination, 120) || 'Not specified';
  const travelDate = cleanText(body.travelDate, 40) || 'Flexible';
  const travellers = Number(cleanText(String(body.travellers ?? ''), 10));
  const experienceType = cleanText(body.experienceType, 100) || 'Custom Safari';
  const message = cleanText(body.message, 2000);

  if (fullName.length < 2) {
    return res.status(400).json({ error: 'Please provide your full name.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (!country) {
    return res.status(400).json({ error: 'Please provide your country of residence.' });
  }
  if (Number.isNaN(travellers) || travellers < 1 || travellers > 50) {
    return res.status(400).json({ error: 'Number of travellers must be between 1 and 50.' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL;
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || 'Eclipse Adventures <onboarding@resend.dev>';

  if (resendApiKey && toEmail) {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Safari Enquiry: ${destination} (${fullName})`,
        text: [
          'New Eclipse Adventures Travel Enquiry',
          `Full Name: ${fullName}`,
          `Email: ${email}`,
          `Country: ${country}`,
          `Phone: ${phone || 'Not provided'}`,
          `Destination: ${destination}`,
          `Experience: ${experienceType}`,
          `Preferred Date: ${travelDate}`,
          `Travellers: ${travellers}`,
          `Message: ${message || 'None provided'}`,
        ].join('\n'),
      }),
    });

    if (!emailResponse.ok) {
      return res.status(502).json({ error: 'Email provider rejected request.' });
    }

    return res.status(200).json({
      ok: true,
      delivered: true,
      message:
        'Thank you! Your travel enquiry has been sent to our Kenya travel specialists.',
    });
  }

  return res.status(200).json({
    ok: true,
    delivered: false,
    message:
      'Thank you! Your travel enquiry has been recorded. Configure RESEND_API_KEY and ENQUIRY_TO_EMAIL to enable email delivery.',
  });
}
