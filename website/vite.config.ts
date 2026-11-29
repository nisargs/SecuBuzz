import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Local dev middleware to intercept tracked outbound redirects & beacon telemetry
function devOutboundRedirectPlugin(): Plugin {
  return {
    name: 'dev-outbound-redirects',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '';
        const pathname = rawUrl.split('?')[0];

        // Only redirect exact outbound route paths, never static asset requests (e.g. /cybertreat/* or /merch/*.png)
        if (
          pathname === '/go/merch' ||
          pathname === '/go/merch/' ||
          pathname === '/merch' ||
          pathname === '/merch/' ||
          pathname === '/store' ||
          pathname === '/store/'
        ) {
          console.log(`🛒 [Local Dev Telemetry] Merch click recorded: ${rawUrl} -> Redirecting to Redbubble!`);
          res.writeHead(302, {
            Location: 'https://www.redbubble.com/people/cybertreat/explore?asc=u&sortOrder=recent',
            'Cache-Control': 'no-cache, no-store, must-revalidate',
          });
          res.end();
          return;
        }

        if (rawUrl.startsWith('/api/telemetry/merch-click')) {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', () => {
            console.log(`📊 [Local Dev Telemetry] Merch beacon received: ${body || '{}'}`);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true, local: true }));
          });
          return;
        }

        if (rawUrl.startsWith('/go/play')) {
          res.writeHead(302, {
            Location: 'https://play.google.com/store/apps/details?id=com.misolabs.secubuzz',
          });
          res.end();
          return;
        }

        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), devOutboundRedirectPlugin()],
  server: {
    proxy: {
      '/api': {
        target: 'https://secubuzz.com',
        changeOrigin: true,
      },
    },
  },
})
