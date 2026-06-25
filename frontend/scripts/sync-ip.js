const os = require('os');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env');
const env = fs.readFileSync(envPath, 'utf8');

// Extract port from existing URL so it's not hardcoded here
const portMatch = env.match(/EXPO_PUBLIC_BACKEND_URL=.*:(\d+)/);
const port = portMatch ? portMatch[1] : '3000';

// Prefer en0 (Wi-Fi on macOS), fall back to first non-internal IPv4
const nets = os.networkInterfaces();
let ip = null;

for (const name of ['en0', 'en1', ...Object.keys(nets)]) {
    if (!nets[name]) continue;
    const hit = nets[name].find(n => n.family === 'IPv4' && !n.internal);
    if (hit) { ip = hit.address; break; }
}

if (!ip) {
    console.error('sync-ip: could not detect a local IP address. Check your network connection.');
    process.exit(1);
}

const updated = env.replace(
    /EXPO_PUBLIC_BACKEND_URL=.*/,
    `EXPO_PUBLIC_BACKEND_URL=http://${ip}:${port}`
);

fs.writeFileSync(envPath, updated);
console.log(`sync-ip: backend URL → http://${ip}:${port}`);