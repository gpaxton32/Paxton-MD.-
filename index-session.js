// Add this to your index.js - Session management
import fs from 'fs';

// Check for session in ENV
const ENV_SESSION = process.env.SESSION_ID || process.env.PAXTON_SESSION;

if (ENV_SESSION && ENV_SESSION.startsWith('PAXTON-SESSION:')) {
  try {
    const base64Data = ENV_SESSION.replace('PAXTON-SESSION:', '');
    const credsData = JSON.parse(Buffer.from(base64Data, 'base64').toString('utf8'));
    
    if (!fs.existsSync('./session')) fs.mkdirSync('./session');
    fs.writeFileSync('./session/creds.json', JSON.stringify(credsData, null, 2));
    console.log('✅ Session loaded from ENV');
  } catch (e) {
    console.log('❌ Invalid session in ENV');
  }
}
