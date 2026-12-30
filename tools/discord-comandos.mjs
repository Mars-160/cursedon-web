// Fragmentos del Grimorio · Registra los comandos del bot en Discord (desde la 1.9).
// Lo corre el flujo «Registrar los comandos del bot de Discord» de GitHub Actions con el token del bot guardado en
// los secretos del repositorio (DISCORD_BOT_TOKEN). El token NUNCA va en un archivo ni en el chat.
// También se puede correr a mano:  DISCORD_BOT_TOKEN=… node tools/discord-comandos.mjs
// Sin token, o con --mostrar, solo imprime los comandos (sirve para revisarlos).
// Plan B sin GitHub Actions ni Node, desde Windows: tools/discord-comandos.ps1 (mismos comandos, mismo resultado).
// Si la app tiene la Actividad encendida, Discord creó un comando de entrada («Launch»): se conserva tal cual.
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const META = JSON.parse(await readFile(new URL('../data/meta.json', import.meta.url), 'utf8'));
const APP = META.discord && META.discord.clientId;
const API = 'https://discord.com/api/v10';

// La lista de comandos vive en tools/discord-comandos.json (la usan también tools/discord-comandos.ps1, el plan B
// desde Windows sin GitHub Actions). integration_types: 0 = en servidores que añadan la app, 1 = en la cuenta de cada
// jugador. contexts: 0 = canales de servidor, 1 = mensaje directo con la app, 2 = otros mensajes directos y grupos.
export const COMANDOS = JSON.parse(await readFile(new URL('./discord-comandos.json', import.meta.url), 'utf8'));

async function main() {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (process.argv.includes('--mostrar') || !token) {
    if (!token && !process.argv.includes('--mostrar')) console.log('· No hay DISCORD_BOT_TOKEN: solo muestro los comandos. Guárdalo en GitHub → Settings → Secrets and variables → Actions.');
    console.log(JSON.stringify(COMANDOS, null, 2));
    return;
  }
  if (!/^\d{17,20}$/.test(APP || '')) throw new Error('data/meta.json no tiene discord.clientId (el ID de la aplicación).');
  const H = { Authorization: `Bot ${token.trim()}`, 'Content-Type': 'application/json', 'User-Agent': 'FragmentosDelGrimorio (https://grimorix.org, 1.9)' };
  // Conservar el comando de entrada de la Actividad (tipo 4), si existe: sin él, Discord rechaza el cambio.
  const prev = await fetch(`${API}/applications/${APP}/commands`, { headers: H });
  if (prev.status === 401) throw new Error('Discord rechazó el token (401). Revisa el secreto DISCORD_BOT_TOKEN: copia de nuevo el token en Bot → Reset Token.');
  if (!prev.ok) throw new Error(`No pude leer los comandos actuales: ${prev.status} ${await prev.text()}`);
  const entrada = (await prev.json()).filter(c => c.type === 4).map(({ name, description, type, handler, integration_types, contexts, name_localizations, description_localizations }) =>
    ({ name, description, type, handler, integration_types, contexts, name_localizations, description_localizations }));
  const res = await fetch(`${API}/applications/${APP}/commands`, { method: 'PUT', headers: H, body: JSON.stringify([...COMANDOS, ...entrada]) });
  const txt = await res.text();
  if (!res.ok) throw new Error(`Discord no aceptó los comandos: ${res.status} ${txt}`);
  const hechos = JSON.parse(txt);
  console.log(`✓ ${hechos.length} comandos registrados: ${hechos.map(c => c.type === 4 ? `${c.name} (entrada de la Actividad)` : '/' + c.name).join(', ')}`);
  console.log('  Pueden tardar unos minutos en salir en todos los servidores. En tu cuenta: escribe / en cualquier chat.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(e => { console.error('✗ ' + e.message); process.exit(1); });
