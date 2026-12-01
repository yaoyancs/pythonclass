import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { teacherApiMockPlugin } from './vite.teacherApiMock';

const PYODIDE_SRC = path.resolve('node_modules/pyodide');

/** 开发时直接读 node_modules；构建时复制到 dist/pyodide，避免学生机访问 jsDelivr。 */
function pyodideAssetsPlugin(): Plugin {
  const types: Record<string, string> = {
    '.wasm': 'application/wasm',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.json': 'application/json',
    '.zip': 'application/zip',
    '.map': 'application/json',
  };

  return {
    name: 'pyodide-assets',
    configureServer(server) {
      server.middlewares.use('/pyodide', (req, res, next) => {
        const rel = decodeURIComponent((req.url ?? '/').split('?')[0]);
        const file = path.resolve(PYODIDE_SRC, `.${rel}`);
        if (!file.startsWith(PYODIDE_SRC) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
          next();
          return;
        }
        res.setHeader('Content-Type', types[path.extname(file)] ?? 'application/octet-stream');
        fs.createReadStream(file).pipe(res);
      });
    },
    writeBundle(options) {
      const outDir = options.dir ?? path.resolve('dist');
      fs.cpSync(PYODIDE_SRC, path.join(outDir, 'pyodide'), { recursive: true });
    },
  };
}

export default defineConfig({
  plugins: [react(), teacherApiMockPlugin(), pyodideAssetsPlugin()],
  optimizeDeps: {
    exclude: ['pyodide'],
  },
  worker: {
    format: 'es',
  },
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
});
