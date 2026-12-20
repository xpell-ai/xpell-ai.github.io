import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { XData, XWebServer } from '@xpell/node';

const work = await mkdtemp(join(tmpdir(), 'xpell-connected-'));
const web = new XWebServer();
try {
  web.init(work);
  web.load();
  Object.assign(web._web_settings, {
    'listen-host': '127.0.0.1',
    'http-port': 0,
    'enable-ssl': false,
    'enable-wormhole': false,
  });
  XData.set('orders', 2);
  web.useRoutes(app => app.get('/orders', (_req, res) => {
    res.json({ orders: XData.get('orders') });
  }));
  await web.start();
  const address = web._web_server?.address();
  if (!address || typeof address === 'string') throw new Error('No local HTTP address');
  const response = await fetch(`http://127.0.0.1:${address.port}/orders`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  console.log(JSON.stringify(await response.json()));
} finally {
  try { await web.stop(); }
  finally { await rm(work, { recursive: true, force: true }); }
}
