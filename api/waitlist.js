export default async function handler(req, res) {
  // CORS preflight
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Env var not set yet — still return success so form works during testing
    console.warn('RESEND_API_KEY not set');
    return res.status(200).json({ success: true, note: 'email not sent — key missing' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'FROZO Waitlist <onboarding@resend.dev>',
        to: ['taklalit00@gmail.com'],
        subject: '🌿 New FROZO Waitlist Signup',
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px;background:#F4FBF0;border-radius:16px">
            <h2 style="color:#256028;margin:0 0 8px">New Waitlist Signup</h2>
            <p style="color:#505050;margin:0 0 24px">Someone just joined the FROZO waitlist.</p>
            <div style="background:#fff;border:1px solid #d0e8c8;border-radius:12px;padding:20px">
              <p style="margin:0;font-size:13px;color:#909090;text-transform:uppercase;letter-spacing:.08em;font-weight:700">Email Address</p>
              <p style="margin:6px 0 0;font-size:18px;font-weight:700;color:#1A1A1A">${email}</p>
            </div>
            <p style="color:#909090;font-size:12px;margin:24px 0 0">FROZO · Healthy Frozen Snacks · जैसा होगा अन्न, वैसा होगा मन।</p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Resend error:', err);
      return res.status(500).json({ error: 'Failed to send email' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Handler error:', err);
    return res.status(500).json({ error: 'Internal error' });
  }
}
