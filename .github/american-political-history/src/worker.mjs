import {createAtlasHandler} from './mcp.mjs';
import {catalogBytes, staticAssets, siteOrigin, version} from './generated.mjs';

const allowedOrigins = new Set([siteOrigin, 'https://chatgpt.com', 'https://platform.openai.com']);
const host = new URL(siteOrigin).hostname;
const headers = {
  'x-content-type-options':'nosniff',
  'referrer-policy':'strict-origin-when-cross-origin',
  'content-security-policy':"default-src 'none'; style-src 'self'; img-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
};

function bytesFromBase64(data) {
  return Uint8Array.from(atob(data), char => char.charCodeAt(0));
}

let snapshot;
async function readCatalog() {
  if (snapshot) return snapshot;
  const buffer = bytesFromBase64(catalogBytes);
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'));
  snapshot = JSON.parse(await new Response(stream).text());
  return snapshot;
}

let healthDigest;
async function healthStatus() {
  const catalog = await readCatalog();
  healthDigest ||= crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(catalog)))
    .then(bytes=>Array.from(new Uint8Array(bytes),byte=>byte.toString(16).padStart(2,'0')).join(''));
  return {snapshotSha256:await healthDigest,recordCount:Object.keys(catalog.records).length,senateAsOf:catalog.senate.asOfDate};
}

const mcp = createAtlasHandler(readCatalog, version);

function staticResponse(request, file, item) {
  const h = {...headers, 'content-type':item.type, 'cache-control':'public, max-age=300'};
  if (file.endsWith('.zip')) h['content-disposition'] = 'attachment; filename="' + file + '"';
  const bytes = item.binary ? bytesFromBase64(item.body) : item.body;
  if (file.endsWith('.webm')) {
    h['accept-ranges'] = 'bytes';
    h['content-length'] = bytes.length;
    const range = request.headers.get('range');
    if (range && request.method === 'GET') {
      const match = /^bytes=(\d+)-(\d*)$/.exec(range);
      const start = match ? Number(match[1]) : bytes.length;
      const end = match?.[2] ? Math.min(Number(match[2]),bytes.length - 1) : bytes.length - 1;
      if (!Number.isSafeInteger(start) || start >= bytes.length || end < start) {
        return new Response(null,{status:416,headers:{...headers,'content-range':'bytes */' + bytes.length}});
      }
      h['content-range'] = 'bytes ' + start + '-' + end + '/' + bytes.length;
      h['content-length'] = end - start + 1;
      return new Response(bytes.subarray(start,end + 1),{status:206,headers:h});
    }
  }
  return new Response(request.method === 'HEAD' ? null : bytes, {headers:h});
}

export default {
  async fetch(request, env = {}) {
    const {hostname, pathname} = new URL(request.url);
    const local = ['localhost','127.0.0.1','[::1]'].includes(hostname);
    if (hostname !== host && !local) return new Response('Unexpected host', {status:421});
    if (pathname === '/mcp') {
      const origin = request.headers.get('origin');
      if (origin && !allowedOrigins.has(origin) && !(local && origin === new URL(request.url).origin)) {
        return new Response('Origin denied', {status:403});
      }
      const result = await mcp.fetch(request);
      const h = new Headers(result.headers);
      h.set('cache-control','no-store');
      h.set('x-content-type-options','nosniff');
      return new Response(result.body,{status:result.status,headers:h});
    }
    if (!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed', {status:405,headers:{Allow:'GET, HEAD'}});
    if (pathname === '/health.json') {
      const info=await healthStatus();
      return new Response(request.method === 'HEAD' ? null : JSON.stringify(info), {headers:{...headers,'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
    }
    if (pathname === '/.well-known/openai-apps-challenge' && env.OPENAI_APPS_CHALLENGE) {
      return new Response(request.method === 'HEAD' ? null : env.OPENAI_APPS_CHALLENGE, {
        headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store'}
      });
    }
    const file = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (Object.hasOwn(staticAssets,file)) return staticResponse(request,file,staticAssets[file]);
    return new Response('Page not found. See the American Political History plugin overview at ' + siteOrigin + '/', {
      status:404, headers:{...headers, 'content-type':'text/plain; charset=utf-8'}
    });
  }
};
