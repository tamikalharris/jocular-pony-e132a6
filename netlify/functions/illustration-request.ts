import type { Config } from '@netlify/functions'

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 })
  }

  let body: Record<string, string>
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 })
  }

  const { name, email, phone, age, monthlyBudget, currentSavings, notes, selectedGoal, productId, tcpaConsent } = body

  if (!name || !email || !age || !monthlyBudget) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 })
  }

  const productLabel = productId === 'iul' ? 'IUL (Indexed Universal Life)' : 'Annuity'

  const emailBody = `
New ${productLabel} Illustration Request

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Age: ${age}
Monthly Budget: ${monthlyBudget}
Current Savings / Rollover: ${currentSavings || 'Not provided'}
Primary Goal: ${selectedGoal || 'Not specified'}
Consent to Contact (TCPA): ${tcpaConsent ? 'Yes — phone, text, and email' : 'No'}

Notes:
${notes || 'None'}

---
This request was submitted via the Tamika Harris Life Insurance website.
Please prepare a personalized ${productLabel} illustration and email it to ${email}.
  `.trim()

  // Log the request for now (in production, send via email service like SendGrid/Postmark)
  console.log('Illustration request received:', emailBody)

  // Return success — Tamika can view submissions in Netlify function logs
  // or integrate an email service by adding SENDGRID_API_KEY / POSTMARK_TOKEN env var
  return new Response(
    JSON.stringify({
      success: true,
      message: `Illustration request for ${name} received. Tamika will email ${email} with a personalized ${productLabel} illustration.`,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  )
}

export const config: Config = {
  path: '/api/illustration-request',
}
