import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createAgent, mockChannel, mockTextModel } from '@xpell/agent/adk';

const folder = await mkdtemp(join(tmpdir(), 'xagent-hello-'));
const agent = createAgent({
  _name: 'hello-agent',
  _model: mockTextModel({ _text: 'Hello from XAgent' }),
  _channel: mockChannel({ _id: 'local' }),
  _host: {
    _work_folder: join(folder, 'runtime'),
    _listen: { _host: '127.0.0.1', _port: 0 },
  },
  _plugins: [],
});
try {
  await agent.start();
  const turn = await agent.testTurn({ _text: 'Hello' });
  console.log(turn);
} finally {
  try { await agent.close(); }
  finally { await rm(folder, { recursive: true, force: true }); }
}
