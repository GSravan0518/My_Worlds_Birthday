/**
 * ==============================================================================
 * EVERY REASON, EVERY DAY — PRODUCTION BACKEND SERVER & EMAIL API
 * ==============================================================================
 */

require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const PORT = process.env.PORT || 3000;

// Supported MIME types for static assets
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

// In-memory rate limiting and duplicate protection
const ipRequests = new Map();
const recentSubmissions = new Map();

// Allowed response choices
const VALID_RESPONSES = [
  "I Choose You Too",
  "I Need More Time",
  "I Want to Tell You Something",
  "Birthday Note From Her",
  "A Birthday Thought From Her"
];

// Helper: check rate limit (max 5 requests per 10 minutes per IP)
function checkRateLimit(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxReqs = 6;

  const records = ipRequests.get(ip) || [];
  const validRecords = records.filter(time => now - time < windowMs);

  if (validRecords.length >= maxReqs) {
    return false;
  }

  validRecords.push(now);
  ipRequests.set(ip, validRecords);
  return true;
}

// Helper: check duplicate submission (within 30s)
function isDuplicateSubmission(ip, response, message) {
  const now = Date.now();
  const key = `${ip}::${response}::${(message || '').trim().slice(0, 30)}`;
  const lastTime = recentSubmissions.get(key);

  if (lastTime && now - lastTime < 30000) {
    return true;
  }

  recentSubmissions.set(key, now);
  return false;
}

// Helper: Build HTML email template
function buildEmailTemplate({ response, message, timestamp, ip }) {
  const accentColor = response === "I Choose You Too" ? "#fbbf24" : response === "I Need More Time" ? "#f472b6" : "#60a5fa";
  const icon = response === "I Choose You Too" ? "❤️" : response === "I Need More Time" ? "🌸" : "💌";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Your Love Website Response</title>
</head>
<body style="margin: 0; padding: 30px; background-color: #050508; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #fdfbf7;">
  <div style="max-width: 600px; margin: 0 auto; background: #120716; border: 1px solid rgba(212, 175, 55, 0.35); border-radius: 24px; padding: 40px 32px; box-shadow: 0 20px 60px rgba(0,0,0,0.8);">
    
    <!-- Top Emblem -->
    <div style="text-align: center; margin-bottom: 24px;">
      <span style="font-size: 40px; display: inline-block;">${icon}</span>
      <h1 style="margin: 12px 0 4px; font-size: 26px; font-weight: 600; color: #ffffff; letter-spacing: -0.5px;">
        Every Reason, Every Day
      </h1>
      <p style="margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 3px; color: #d4af37;">
        New Love Story Notification
      </p>
    </div>

    <div style="height: 1px; background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent); margin: 24px 0;"></div>

    <!-- The Selected Choice -->
    <div style="text-align: center; margin: 30px 0;">
      <p style="font-size: 14px; color: #94a3b8; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 1.5px;">
        Her Chosen Response
      </p>
      <div style="display: inline-block; padding: 16px 32px; border-radius: 9999px; background: rgba(251, 191, 36, 0.12); border: 2px solid ${accentColor}; color: #ffffff; font-size: 20px; font-weight: bold; letter-spacing: 0.5px;">
        ${icon} &nbsp; ${response}
      </div>
    </div>

    <!-- Personal Message (if provided) -->
    ${message ? `
    <div style="margin: 30px 0; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(212, 175, 55, 0.25); border-radius: 16px; padding: 24px;">
      <p style="margin: 0 0 10px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: #fbbf24;">
        Her Personal Words For You:
      </p>
      <p style="margin: 0; font-size: 16px; font-style: italic; color: #fdfbf7; line-height: 1.6; white-space: pre-wrap;">
        &ldquo;${message}&rdquo;
      </p>
    </div>
    ` : ''}

    <!-- Metadata Details -->
    <div style="margin-top: 36px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.08); font-size: 12px; color: #64748b; line-height: 1.6;">
      <p style="margin: 4px 0;"><strong>Date & Time:</strong> ${timestamp}</p>
      <p style="margin: 4px 0;"><strong>Project:</strong> Every Reason, Every Day</p>
      <p style="margin: 4px 0;"><strong>Journey Began:</strong> December 20, 2021</p>
    </div>

  </div>
</body>
</html>
  `.trim();
}

// Helper: Send notification via Nodemailer or Resend
async function sendNotificationEmail({ response, message, timestamp, ip }) {
  const notificationEmail = process.env.NOTIFICATION_EMAIL;
  const senderEmail = process.env.SENDER_EMAIL || '"Every Reason, Every Day" <notifications@love-story.app>';

  // 1. Determine Subject Line
  let subject = "A Beautiful Soul Deserves to Know — Response Received";
  if (response === "I Choose You Too") {
    subject = "Your Love Website — She Chose You ❤️";
  } else if (response === "I Need More Time") {
    subject = "Your Love Website — She Needs More Time 🌸";
  } else if (response === "I Want to Tell You Something") {
    subject = "Your Love Website — She Sent You a Message 💌";
  } else if (response === "Birthday Note From Her" || response === "A Birthday Thought From Her") {
    subject = "Birthday Surprise — She Sent You a Quiet Note 💌✨";
  }

  const htmlContent = buildEmailTemplate({ response, message, timestamp, ip });
  const textContent = `
A BEAUTIFUL SOUL DESERVES TO KNOW — BIRTHDAY NOTIFICATION
--------------------------------------------------
Response: ${response}
${message ? `\nPersonal Message:\n"${message}"\n` : ''}
Timestamp: ${timestamp}
Project: A Beautiful Soul Deserves to Know (Since Dec 20, 2021)
--------------------------------------------------
  `.trim();

  // 2. Check if Resend API Key is provided
  if (process.env.RESEND_API_KEY && notificationEmail) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: senderEmail,
        to: notificationEmail,
        subject,
        html: htmlContent,
        text: textContent
      })
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Resend API Error (${res.status}): ${errBody}`);
    }

    return { provider: 'resend', success: true };
  }

  // 3. Check if SMTP configuration is provided
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpUser && smtpPass && notificationEmail) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });

    const info = await transporter.sendMail({
      from: senderEmail,
      to: notificationEmail,
      subject,
      text: textContent,
      html: htmlContent
    });

    return { provider: 'nodemailer', messageId: info.messageId, success: true };
  }

  // 4. Fallback / Test Mode: If credentials are not yet configured in .env
  const isTestMode = process.env.EMAIL_TEST_MODE === 'true' || !process.env.SMTP_USER;
  if (isTestMode) {
    console.log('\n======================================================');
    console.log('💌 [MOCK EMAIL NOTIFICATION DISPATCHED — TEST MODE]');
    console.log(`To: ${notificationEmail || '(No NOTIFICATION_EMAIL set in .env)'}`);
    console.log(`Subject: ${subject}`);
    console.log(`Response: ${response}`);
    if (message) console.log(`Personal Message: "${message}"`);
    console.log(`Time: ${timestamp}`);
    console.log('Note: To receive actual emails in your real inbox, add your');
    console.log('SMTP_USER and SMTP_PASS (e.g. Gmail App Password) to your .env file!');
    console.log('======================================================\n');
    return { provider: 'mock', success: true, simulated: true };
  }

  throw new Error("No valid email configuration found (SMTP or Resend). Please configure .env.");
}

// Main HTTP Server
const server = http.createServer(async (req, res) => {
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';

  // --------------------------------------------------------------------------
  // API: Health Check
  // --------------------------------------------------------------------------
  if (req.method === 'GET' && req.url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      timestamp: new Date().toISOString(),
      emailConfigured: Boolean(process.env.NOTIFICATION_EMAIL && (process.env.SMTP_USER || process.env.RESEND_API_KEY))
    }));
    return;
  }

  // --------------------------------------------------------------------------
  // API: Love Response Endpoint (POST /api/love-response)
  // --------------------------------------------------------------------------
  if (req.method === 'POST' && (req.url === '/api/love-response' || req.url === '/api/response')) {
    // 1. Rate Limiting Check
    if (!checkRateLimit(clientIp)) {
      res.writeHead(429, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        error: "Too many requests. Please wait a moment before sending another message."
      }));
      return;
    }

    // 2. Read Request Body (with 50KB limit)
    let body = '';
    let bodySize = 0;
    const MAX_BODY_SIZE = 50 * 1024;

    req.on('data', chunk => {
      body += chunk;
      bodySize += chunk.length;
      if (bodySize > MAX_BODY_SIZE) {
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: "Payload too large." }));
        req.destroy();
      }
    });

    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const responseChoice = (parsed.response || '').trim();
        const personalMessage = typeof parsed.message === 'string' ? parsed.message.trim().slice(0, 2000) : '';

        // 3. Input Validation
        if (!responseChoice || !VALID_RESPONSES.includes(responseChoice)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: "Invalid response choice. Please select one of the allowed options."
          }));
          return;
        }

        // 4. Duplicate Check
        if (isDuplicateSubmission(clientIp, responseChoice, personalMessage)) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            configured: true,
            message: "Response already delivered with love."
          }));
          return;
        }

        const timestampStr = new Date().toLocaleString('en-US', {
          timeZone: 'Asia/Kolkata',
          dateStyle: 'full',
          timeStyle: 'medium'
        }) + ` (${new Date().toISOString()})`;

        // 5. Send Notification via Email Service
        const sendResult = await sendNotificationEmail({
          response: responseChoice,
          message: personalMessage,
          timestamp: timestampStr,
          ip: clientIp
        });

        const isRealEmailConfigured = Boolean(process.env.NOTIFICATION_EMAIL && (process.env.SMTP_USER || process.env.RESEND_API_KEY));

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          configured: isRealEmailConfigured && !sendResult.simulated,
          message: isRealEmailConfigured && !sendResult.simulated
            ? "Your response has been delivered to his inbox with love ❤️"
            : "Response recorded! Notice: Configure SMTP in .env to receive live inbox alerts.",
          timestamp: new Date().toISOString()
        }));

      } catch (err) {
        console.error('Error handling love response:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          error: "Failed to process notification: " + (err.message || "Internal server error")
        }));
      }
    });
    return;
  }

  // --------------------------------------------------------------------------
  // Static File Serving: Prioritize /dist (Vite Build) then Root
  // --------------------------------------------------------------------------
  let safeUrl = req.url.split('?')[0];
  if (safeUrl === '/') safeUrl = '/index.html';

  // Check in dist first (production Vite build)
  let filePath = path.join(__dirname, 'dist', safeUrl);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    // Fall back to root or legacy
    filePath = path.join(__dirname, safeUrl);
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // If client requests a route, return index.html for SPA support
      const fallbackIndex = fs.existsSync(path.join(__dirname, 'dist', 'index.html'))
        ? path.join(__dirname, 'dist', 'index.html')
        : path.join(__dirname, 'index.html');

      fs.readFile(fallbackIndex, (fbErr, fbData) => {
        if (fbErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('404 Not Found');
        } else {
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(fbData);
        }
      });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n======================================================`);
  console.log(`✨ "A Beautiful Soul Deserves to Know" Server is running!`);
  console.log(`🌐 Local:   http://localhost:${PORT}`);
  console.log(`📬 API:     http://localhost:${PORT}/api/love-response`);
  console.log(`======================================================\n`);

  try {
    const { startDailyScheduler } = require('./scripts/dailyScheduler');
    startDailyScheduler();
  } catch (err) {
    console.error('Could not initialize daily email scheduler:', err);
  }
});
