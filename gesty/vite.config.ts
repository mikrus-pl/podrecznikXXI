import { mkdir, readdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { defineConfig, type Plugin } from 'vite';

/** Tylko w trybie dev: nagrania dłoni jako pliki w samples/. Same punkty, bez obrazu z kamery. */
function samples(): Plugin {
  const dir = new URL('./samples/', import.meta.url);
  const stamp = () => new Date().toISOString().toLowerCase().replace(/[^a-z0-9]/g, '-');
  return {
    name: 'gesty-samples',
    configureServer(server) {
      server.middlewares.use('/__samples', async (req, res) => {
        const end = (code: number, body = '') => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(body); };
        // Inne strony otwarte w przeglądarce nie mogą tu czytać ani pisać.
        if (req.headers['sec-fetch-site'] !== 'same-origin') return end(403);
        const scan = req.url === '/?skan';
        const name = scan ? '' : (req.url ?? '/').slice(1);
        if (name && !/^[a-z0-9-]+\.json$/.test(name)) return end(400);
        try {
          await mkdir(dir, { recursive: true });
          if (req.method === 'GET' && name) return end(200, await readFile(new URL(name, dir), 'utf8'));
          if (req.method === 'DELETE' && name) { await unlink(new URL(name, dir)); return end(204); }
          if (req.method === 'GET') {
            const list = [];
            for (const file of (await readdir(dir)).filter((f) => f.endsWith('.json')).sort()) {
              const take = JSON.parse(await readFile(new URL(file, dir), 'utf8'));
              if (take.version === 2) list.push({ file, gesture: take.gesture, seconds: take.seconds, quality: take.quality });
            }
            return end(200, JSON.stringify(list));
          }
          if (req.method !== 'POST') return end(405);
          let body = '';
          for await (const part of req) { body += part; if (body.length > 2e7) return end(413); }
          const take = JSON.parse(body);
          if (scan) {
            await writeFile(new URL(`skan-${stamp()}.json`, dir), JSON.stringify({ version: 'skan', ...take }));
            return end(204);
          }
          if (take.version !== 2 || !/^[a-z0-9-]+$/.test(take.gesture)) return end(400);
          await writeFile(new URL(`${take.gesture}-${stamp()}.json`, dir), body);
          return end(204);
        } catch {
          return end(500);
        }
      });
    },
  };
}

/** Tylko w trybie dev: lista dopasowań w pliku profile.json. Same progi, bez nagranych dłoni. */
function profiles(): Plugin {
  const file = new URL('./profile.json', import.meta.url);
  return {
    name: 'gesty-profile',
    configureServer(server) {
      server.middlewares.use('/__profile', async (req, res) => {
        const end = (code: number, body = '') => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(body); };
        if (req.headers['sec-fetch-site'] !== 'same-origin') return end(403);
        try {
          if (req.method === 'GET') return end(200, await readFile(file, 'utf8').catch((e) => { if (e.code === 'ENOENT') return '[]'; throw e; }));
          if (req.method !== 'PUT') return end(405);
          let body = '';
          for await (const part of req) { body += part; if (body.length > 1e6) return end(413); }
          if (!Array.isArray(JSON.parse(body))) return end(400);
          // Najpierw obok, potem podmiana: przerwany zapis nie zniszczy listy.
          const next = new URL('./profile.json.tmp', import.meta.url);
          await writeFile(next, body);
          await rename(next, file);
          return end(204);
        } catch {
          return end(500);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [samples(), profiles()],
  build: { outDir: 'dist-playground' },
  server: { watch: { ignored: ['**/samples/**', '**/profile.json*'] } },
});
