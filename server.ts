import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryPayload {
  fullName?: unknown;
  email?: unknown;
  country?: unknown;
  phone?: unknown;
  destination?: unknown;
  travelDate?: unknown;
  travellers?: unknown;
  experienceType?: unknown;
  message?: unknown;
}

function cleanText(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  // Travel Enquiry API endpoint (enquiry-only, never exposes secrets to client)
  app.post('/api/enquiry', async (req, res) => {
    const body = (req.body || {}) as EnquiryPayload;

    const fullName = cleanText(body.fullName, 120);
    const email = cleanText(body.email, 160);
    const country = cleanText(body.country, 100);
    const phone = cleanText(body.phone, 40);
    const destination = cleanText(body.destination, 120) || 'Not specified';
    const travelDate = cleanText(body.travelDate, 40) || 'Flexible';
    const travellersRaw = cleanText(String(body.travellers ?? ''), 10);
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
    const travellers = Number(travellersRaw);
    if (Number.isNaN(travellers) || travellers < 1 || travellers > 50) {
      return res.status(400).json({ error: 'Number of travellers must be between 1 and 50.' });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ENQUIRY_TO_EMAIL;
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL || 'Eclipse Adventures <onboarding@resend.dev>';

    // Forward to Resend email service if configured in server environment variables
    if (resendApiKey && toEmail) {
      try {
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
              '--------------------------------------',
              `Full Name: ${fullName}`,
              `Email: ${email}`,
              `Country of Residence: ${country}`,
              `Phone / WhatsApp: ${phone || 'Not provided'}`,
              `Destination of Interest: ${destination}`,
              `Experience Type: ${experienceType}`,
              `Preferred Travel Date: ${travelDate}`,
              `Number of Travellers: ${travellers}`,
              '',
              'Additional Message:',
              message || 'None provided',
            ].join('\n'),
          }),
        });

        if (!emailResponse.ok) {
          const errText = await emailResponse.text();
          console.error('Email provider returned an error:', emailResponse.status, errText);
          return res.status(502).json({
            error:
              'Your enquiry could not be delivered to the email provider right now. Please try again shortly.',
          });
        }

        return res.status(200).json({
          ok: true,
          delivered: true,
          message:
            'Thank you! Your travel enquiry has been sent to our Kenya travel specialists. We will reply with a customized itinerary proposal.',
        });
      } catch (err) {
        console.error('Failed to dispatch enquiry email:', err);
        return res.status(502).json({
          error: 'Unable to reach email delivery service. Please try again shortly.',
        });
      }
    }

    // Configurable fallback when email environment variables are not yet set
    console.info(
      `[Eclipse Adventures Enquiry] Received from ${fullName} (${country}) for ${destination} (${experienceType}, ${travellers} travellers)`
    );

    return res.status(200).json({
      ok: true,
      delivered: false,
      message:
        'Thank you! Your travel enquiry has been recorded. Please note this is a quotation request—our travel specialists will review your preferences and follow up with a custom proposal.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Eclipse Adventures server listening on http://localhost:${PORT}`);
  });
}

startServer();
