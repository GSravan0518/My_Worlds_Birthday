/**
 * ==============================================================================
 * VELVET & SPARK — DAILY COUNTDOWN MAILER (NOV 27 TO DEC 21)
 * ==============================================================================
 * Sends a daily emotional appreciation email from:
 * SENDER:    sravandanger99@gmail.com
 * RECIPIENT: rangalakshmigottapu51@gmail.com
 * ==============================================================================
 */

require('dotenv').config();
const nodemailer = require('nodemailer');

const SENDER_EMAIL = process.env.SMTP_USER || 'sravankumargummalla@gmail.com';
const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL || 'rangalakshmigottapu51@gmail.com';
const WEBSITE_URL = process.env.WEBSITE_URL || 'https://myworldsbirthdaysurprise-peniel-technical-team.vercel.app';

const DAILY_QUOTES = [
  {
    dayNumber: 1,
    date: 'Nov 27',
    quote: 'Some people walk into your life and quietly make the world feel a little less heavy. You have always been that calm for me.',
    reflection: 'Your presence brings a quiet peace that is impossible to replace.'
  },
  {
    dayNumber: 2,
    date: 'Nov 28',
    quote: 'You don\'t need to do anything extraordinary to be valued. The simple, honest way you exist is already extraordinary.',
    reflection: 'Never forget that your inherent worth doesn\'t depend on pleasing anyone.'
  },
  {
    dayNumber: 3,
    date: 'Nov 29',
    quote: 'There is an unspoken grace in the way you carry yourself through life. It reminds me that genuine goodness still exists.',
    reflection: 'You navigate life with a dignity that I have always admired.'
  },
  {
    dayNumber: 4,
    date: 'Nov 30',
    quote: 'Whenever I see you smile, it feels like the noise of the entire world fades away for just a moment.',
    reflection: 'Your joy has a warmth that reaches deeper than you realize.'
  },
  {
    dayNumber: 5,
    date: 'Dec 1',
    quote: 'A new month begins, but one thing stays unchanged: my gratitude for having you in this world.',
    reflection: 'December belongs to you, and today is a reminder of how much you are cherished.'
  },
  {
    dayNumber: 6,
    date: 'Dec 2',
    quote: 'You are precious not because of what you offer or give, but simply because of the gentle heart you carry.',
    reflection: 'Your kindness is effortless and rare.'
  },
  {
    dayNumber: 7,
    date: 'Dec 3',
    quote: 'Sometimes the most meaningful moments are the quiet ones—when just knowing you are around makes everything feel steady.',
    reflection: 'Safety and comfort are feelings you naturally bring to those who know you.'
  },
  {
    dayNumber: 8,
    date: 'Dec 4',
    quote: 'Your happiness matters to me in a way words rarely manage to explain—quietly, deeply, and without any demands.',
    reflection: 'Seeing you at peace is all my heart ever wishes for.'
  },
  {
    dayNumber: 9,
    date: 'Dec 5',
    quote: 'You have a rare ability to bring light into a space just by being in it. Never doubt the warmth you bring to others.',
    reflection: 'You change the atmosphere around you without even trying.'
  },
  {
    dayNumber: 10,
    date: 'Dec 6',
    quote: 'Even on days when you feel exhausted or unseen, remember that to someone, your existence is an irreplaceable blessing.',
    reflection: 'You are always noticed, always respected, and always valued.'
  },
  {
    dayNumber: 11,
    date: 'Dec 7',
    quote: 'The world often pushes people to be loud. What I cherish most about you is the calm sincerity of your soul.',
    reflection: 'Your quiet authenticity is more powerful than any noise.'
  },
  {
    dayNumber: 12,
    date: 'Dec 8',
    quote: 'There are so many kind things I wish life would whisper to you every single morning. You deserve to hear how special you are.',
    reflection: 'May life be as gentle with you as your heart is with others.'
  },
  {
    dayNumber: 13,
    date: 'Dec 9',
    quote: 'True strength isn\'t never feeling tired; it is carrying on with kindness like you always do. I admire that about you.',
    reflection: 'Your resilience and gentleness are a rare combination.'
  },
  {
    dayNumber: 14,
    date: 'Dec 10',
    quote: 'Meeting someone whose spirit feels so genuine is rare. I never take for granted that our paths crossed.',
    reflection: 'Some encounters quietly reshape your entire perspective on life.'
  },
  {
    dayNumber: 15,
    date: 'Dec 11',
    quote: 'Ten days until your birthday. Today, I just hope you pause for a moment and feel proud of the person you are.',
    reflection: 'You have grown through so much, and you carry yourself with so much grace.'
  },
  {
    dayNumber: 16,
    date: 'Dec 12',
    quote: 'You don\'t have to seek perfection. The honest, genuine human you are is what makes you truly precious.',
    reflection: 'You are enough, exactly as you are, every single day.'
  },
  {
    dayNumber: 17,
    date: 'Dec 13',
    quote: 'If I could gift you one thing, it would be the ability to see yourself through my eyes—just so you\'d see how remarkable you really are.',
    reflection: 'You underestimate how much light you bring into the world.'
  },
  {
    dayNumber: 18,
    date: 'Dec 14',
    quote: 'My respect and care for you don\'t come with conditions or expectations. They exist simply because you matter to me.',
    reflection: 'Unconditional care asks for nothing other than your happiness.'
  },
  {
    dayNumber: 19,
    date: 'Dec 15',
    quote: 'The smallest conversations with you often stay in my thoughts long after they end, leaving behind a quiet warmth.',
    reflection: 'Talking to you has always been one of my favorite parts of life.'
  },
  {
    dayNumber: 20,
    date: 'Dec 16',
    quote: 'You carry a gentle magic in the way you listen and care. Please never let this busy world harden that softness.',
    reflection: 'Your empathy is a gift to everyone fortunate enough to know you.'
  },
  {
    dayNumber: 21,
    date: 'Dec 17',
    quote: 'Four days until the day the world was gifted your arrival. I hope life treats your heart with extra tenderness today.',
    reflection: 'You deserve all the gentleness life has to offer.'
  },
  {
    dayNumber: 22,
    date: 'Dec 18',
    quote: 'No matter where our paths lead, you will always hold a space of honor and deep affection in my heart.',
    reflection: 'Some bonds transcend circumstances and remain pure forever.'
  },
  {
    dayNumber: 23,
    date: 'Dec 19',
    quote: 'Two days to go. I hope you know that somewhere in this world, someone is silently rooting for every single one of your dreams.',
    reflection: 'May every goal you quietly wish for find its way to you.'
  },
  {
    dayNumber: 24,
    date: 'Dec 20',
    quote: 'December 20, 2021—the day our story began. Dates come and go, but the moment you entered my life remains one of its greatest blessings.',
    reflection: 'Years have passed, but my gratitude for you only continues to grow.'
  },
  {
    dayNumber: 25,
    date: 'Dec 21',
    quote: 'Happy Birthday to a Truly Precious Soul. Today is entirely yours. May your year be filled with effortless joy, deep peace, and boundless light.',
    reflection: 'You deserve the most beautiful chapter of your life yet.'
  }
];

function getQuoteForToday() {
  const now = new Date();
  // Always evaluate date in Indian Standard Time (IST)
  const istFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    month: 'short',
    day: 'numeric'
  });
  const dateStr = istFormatter.format(now); // e.g. "Nov 29"

  const match = DAILY_QUOTES.find(q => q.date === dateStr);
  return match || DAILY_QUOTES[0];
}

function buildHtmlEmail(quoteItem) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>A Thought For You · ${quoteItem.date}</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #12050f; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #fbf8f5;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 580px; margin: 0 auto; background: #230c1d; border: 1px solid rgba(224, 166, 183, 0.35); border-radius: 28px; box-shadow: 0 20px 60px rgba(0,0,0,0.8); overflow: hidden;">
    
    <!-- Top Header Ribbon -->
    <tr>
      <td style="padding: 32px 28px 16px; text-align: center; border-bottom: 1px solid rgba(224, 166, 183, 0.15);">
        <p style="margin: 0 0 8px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 3px; color: #e0a6b7;">
          Day ${quoteItem.dayNumber} of 25 · Counting Down to December 21
        </p>
        <h1 style="margin: 0; font-size: 22px; font-weight: 400; font-family: Georgia, serif; color: #fbf8f5; letter-spacing: -0.5px;">
          A Daily Thought for a Precious Soul
        </h1>
        <p style="margin: 6px 0 0; font-size: 12px; color: rgba(251, 248, 245, 0.55);">
          ${quoteItem.date}
        </p>
      </td>
    </tr>

    <!-- Quote Card Section -->
    <tr>
      <td style="padding: 36px 32px; text-align: center;">
        <div style="background: rgba(36, 10, 29, 0.7); border: 1px solid rgba(224, 166, 183, 0.25); border-radius: 20px; padding: 32px 24px;">
          <p style="margin: 0 0 16px; font-family: Georgia, serif; font-size: 20px; font-style: italic; color: #fbf8f5; line-height: 1.6;">
            &ldquo;${quoteItem.quote}&rdquo;
          </p>
          <div style="width: 40px; height: 1px; background: rgba(224, 166, 183, 0.4); margin: 16px auto;"></div>
          <p style="margin: 0; font-size: 13px; color: #e0a6b7; line-height: 1.6;">
            ${quoteItem.reflection}
          </p>
        </div>
      </td>
    </tr>

    <!-- Action Button (Open Website) -->
    <tr>
      <td style="padding: 0 32px 32px; text-align: center;">
        <a href="${WEBSITE_URL}" style="display: inline-block; padding: 14px 28px; background: linear-gradient(135deg, #a83760 0%, #7d2444 100%); color: #fbf8f5; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; text-decoration: none; border-radius: 9999px; border: 1px solid rgba(224, 166, 183, 0.4); box-shadow: 0 4px 20px rgba(168, 55, 96, 0.4);">
          Open Your Birthday World ✨
        </a>
        <p style="margin: 16px 0 0; font-size: 11px; color: rgba(251, 248, 245, 0.5);">
          No pressure · No expectations · Pure birthday celebration
        </p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding: 20px 28px 28px; text-align: center; border-top: 1px solid rgba(224, 166, 183, 0.15); background: #1a0815;">
        <p style="margin: 0 0 4px; font-family: Georgia, serif; font-size: 13px; color: #e0a6b7;">
          &ldquo;Always in your corner, with sincere love & respect.&rdquo;
        </p>
        <p style="margin: 0; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: rgba(251, 248, 245, 0.4);">
          Dedicated to December 21
        </p>
      </td>
    </tr>

  </table>
</body>
</html>
  `.trim();
}

async function sendDailyQuote(dayNumber = null) {
  const quote = dayNumber ? DAILY_QUOTES.find(q => q.dayNumber === Number(dayNumber)) || getQuoteForToday() : getQuoteForToday();

  console.log('======================================================');
  console.log(`💌 PREPARING DAILY EMAIL FOR: ${quote.date} (Day ${quote.dayNumber})`);
  console.log(`📤 FROM:      ${SENDER_EMAIL}`);
  console.log(`📥 TO:        ${RECIPIENT_EMAIL}`);
  console.log(`💬 QUOTE:     "${quote.quote}"`);
  console.log('======================================================');

  const smtpPass = process.env.SMTP_PASS;

  if (!smtpPass || process.env.EMAIL_TEST_MODE === 'true') {
    console.log('ℹ️ [TEST/SIMULATION MODE ACTIVE]');
    console.log('Email content rendered successfully. To send real emails, add your 16-character Google App Password in .env as SMTP_PASS.');
    return { success: true, simulated: true, quote };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: SENDER_EMAIL,
      pass: smtpPass
    }
  });

  const mailOptions = {
    from: `"A Beautiful Soul Deserves to Know" <${SENDER_EMAIL}>`,
    to: RECIPIENT_EMAIL,
    subject: `A Thought For You · ${quote.date} (Countdown to Dec 21) 🌸`,
    html: buildHtmlEmail(quote)
  };

  const info = await transporter.sendMail(mailOptions);
  console.log(`✅ EMAIL SENT SUCCESSFULLY! MessageId: ${info.messageId}`);
  return { success: true, messageId: info.messageId, quote };
}

// CLI Execution support: node scripts/dailyCountdownMailer.js [dayNumber]
if (require.main === module) {
  const targetDay = process.argv[2] ? parseInt(process.argv[2], 10) : null;
  sendDailyQuote(targetDay)
    .then(() => process.exit(0))
    .catch(err => {
      console.error('❌ Failed to send:', err);
      process.exit(1);
    });
}

module.exports = { sendDailyQuote, DAILY_QUOTES };
