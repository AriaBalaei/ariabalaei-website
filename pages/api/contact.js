import nodemailer from 'nodemailer'
import sendgrid from '@sendgrid/mail'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { name, email, message } = req.body || {}
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Basic sanitization / trimming
    const fromName = String(name).trim()
    const fromEmail = String(email).trim()
    const body = String(message).trim()

    // Prefer SendGrid when SENDGRID_API_KEY is provided
    const sgKey = process.env.SENDGRID_API_KEY
    if (sgKey) {
      try {
        sendgrid.setApiKey(sgKey)
        const to = process.env.CONTACT_TO || process.env.SENDGRID_TO
        const from = process.env.SENDGRID_FROM || process.env.SMTP_FROM || fromEmail

        const msg = {
          to,
          from,
          subject: `Website contact from ${fromName}`,
          text: `Name: ${fromName}\nEmail: ${fromEmail}\n\n${body}`,
          html: `<p><strong>Name:</strong> ${escapeHtml(fromName)}</p><p><strong>Email:</strong> ${escapeHtml(fromEmail)}</p><p>${escapeHtml(body).replace(/\n/g, '<br/>')}</p>`
        }

        const response = await sendgrid.send(msg)
        return res.status(200).json({ ok: true, provider: 'sendgrid', response: Array.isArray(response) ? response[0].statusCode : response.statusCode })
      } catch (err) {
        console.error('SendGrid send error:', err)
        // continue to SMTP fallback
      }
    }

    // If SMTP is configured, try to send an email. Otherwise log and return success.
    const smtpHost = process.env.SMTP_HOST
    if (smtpHost) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: (process.env.SMTP_SECURE === 'true') || false,
        auth: process.env.SMTP_USER ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        } : undefined
      })

      const to = process.env.CONTACT_TO || process.env.SMTP_USER
      const from = process.env.SMTP_FROM || process.env.SMTP_USER || fromEmail

      const info = await transporter.sendMail({
        from: `"${fromName}" <${from}>`,
        to,
        subject: `Website contact from ${fromName}`,
        text: `Name: ${fromName}\nEmail: ${fromEmail}\n\n${body}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(fromName)}</p><p><strong>Email:</strong> ${escapeHtml(fromEmail)}</p><p>${escapeHtml(body).replace(/\n/g, '<br/>')}</p>`
      })

      return res.status(200).json({ ok: true, provider: 'smtp', sent: info.accepted || [], info })
    }

    // No provider configured — safe fallback: log to server and return success
    console.log('Contact form (no provider configured):', { name: fromName, email: fromEmail, message: body })
    return res.status(200).json({ ok: true, logged: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

function escapeHtml(unsafe) {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
