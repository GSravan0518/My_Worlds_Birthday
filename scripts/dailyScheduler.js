/**
 * ==============================================================================
 * VELVET & SPARK — AUTOMATED DAILY EMAIL SCHEDULER
 * ==============================================================================
 * Checks the time every minute.
 * Sends the daily countdown email at 09:00 AM IST automatically.
 * Guarantees exactly ONE email per day (records sent date in sent_history.json).
 * ==============================================================================
 */

const fs = require('fs');
const path = require('path');
const { sendDailyQuote, DAILY_QUOTES } = require('./dailyCountdownMailer');

const HISTORY_FILE = path.join(__dirname, 'sent_history.json');
const TARGET_HOUR = parseInt(process.env.DAILY_EMAIL_HOUR || '9', 10); // 9 AM
const TARGET_MINUTE = parseInt(process.env.DAILY_EMAIL_MINUTE || '0', 10); // :00

function getTodayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function loadHistory() {
  try {
    if (fs.existsSync(HISTORY_FILE)) {
      return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    }
  } catch (err) {
    console.error('Error reading history file:', err);
  }
  return { sentDates: [] };
}

function saveHistory(history) {
  try {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving history file:', err);
  }
}

async function checkAndSendDaily() {
  const now = new Date();
  const todayStr = getTodayString();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  const history = loadHistory();

  // If already sent today, skip
  if (history.sentDates.includes(todayStr)) {
    return;
  }

  // Trigger if it's past or at the target time today
  if (currentHour > TARGET_HOUR || (currentHour === TARGET_HOUR && currentMinute >= TARGET_MINUTE)) {
    console.log(`⏰ [SCHEDULER] Triggering scheduled daily email for ${todayStr}...`);
    try {
      const result = await sendDailyQuote();
      if (result && result.success) {
        history.sentDates.push(todayStr);
        history.lastSentAt = new Date().toISOString();
        saveHistory(history);
        console.log(`✅ [SCHEDULER] Daily email recorded for ${todayStr}`);
      }
    } catch (err) {
      console.error(`❌ [SCHEDULER] Failed to send scheduled email:`, err);
    }
  }
}

// Start scheduler polling every 60 seconds
function startDailyScheduler() {
  console.log(`✨ [SCHEDULER] Daily email service active. Target time: ${String(TARGET_HOUR).padStart(2, '0')}:${String(TARGET_MINUTE).padStart(2, '0')} daily.`);
  
  // Initial check on startup
  checkAndSendDaily();

  // Poll every 60 seconds
  setInterval(checkAndSendDaily, 60 * 1000);
}

if (require.main === module) {
  startDailyScheduler();
}

module.exports = { startDailyScheduler, checkAndSendDaily };
