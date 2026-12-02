import dns from 'node:dns';
import dotenv from 'dotenv';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

dns.setDefaultResultOrder('ipv4first');
dotenv.config({ override: true });

function apiDevMiddleware() {
  return {
    name: 'rasoisync-api-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/items')) {
          return next();
        }

        try {
          const urlObj = new URL(req.url, 'http://localhost');
          req.query = Object.fromEntries(urlObj.searchParams.entries());

          if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method?.toUpperCase())) {
            const chunks = [];
            for await (const chunk of req) {
              chunks.push(chunk);
            }
            const rawBody = Buffer.concat(chunks).toString('utf8').trim();
            if (rawBody) {
              try {
                req.body = JSON.parse(rawBody);
              } catch {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Invalid JSON request body.' }));
                return;
              }
            } else {
              req.body = {};
            }
          }

          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (data) => {
            if (!res.getHeader('Content-Type')) {
              res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify(data));
            return res;
          };

          const mod = await server.ssrLoadModule('/api/items.js');
          await mod.default(req, res);
        } catch (err) {
          console.error('Vite API middleware error:', err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Local API execution failed.' }));
          }
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), apiDevMiddleware()],
  server: {
    port: 5173,
  },
});
