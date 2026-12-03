import net from 'node:net';
import { networkInterfaces } from 'node:os';
import { execFileSync } from 'node:child_process';

const distro = process.env.WSL_DISTRO || 'Ubuntu-24.04';
const listenPort = Number(process.env.LAN_PORT || 5173);
const vitePort = Number(process.env.VITE_PORT || 5173);
const wifiAddress = networkInterfaces()['Wi-Fi']?.find(address =>
  address.family === 'IPv4' && !address.internal
)?.address;
const listenHost = process.env.LAN_HOST || wifiAddress || '0.0.0.0';
const wslAddress = execFileSync(
  'wsl.exe',
  ['-d', distro, '--', 'hostname', '-I'],
  { encoding: 'utf8' },
).trim().split(/\s+/)[0];

if (!wslAddress) throw new Error('Could not find the WSL address.');

const server = net.createServer(client => {
  const upstream = net.connect(vitePort, wslAddress);
  client.pipe(upstream);
  upstream.pipe(client);
  client.on('error', () => upstream.destroy());
  upstream.on('error', () => client.destroy());
  client.on('close', () => upstream.destroy());
  upstream.on('close', () => client.destroy());
});

server.on('error', error => {
  console.error('Phone preview bridge failed:', error.message);
  process.exitCode = 1;
});

server.listen(listenPort, listenHost, () => {
  console.log(`Phone preview: http://${listenHost}:${listenPort}/ → WSL ${wslAddress}:${vitePort}`);
  console.log('Open this address on a phone connected to the same Wi-Fi.');
});