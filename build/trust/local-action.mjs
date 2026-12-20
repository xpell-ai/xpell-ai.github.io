import { strict as assert } from 'node:assert';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDurableActions, defineAction } from '@xpell/agent/adk/actions';

const root = await mkdtemp(join(tmpdir(), 'xpell-action-'));
const notes = [];
const note = defineAction({
  _id: 'demo.note', _description: 'Add a synthetic note', _revision: 'fixture-1',
  _input_schema: {
    type: 'object', additionalProperties: false,
    properties: { text: { type: 'string', minLength: 1, maxLength: 32 } },
    required: ['text'],
  },
  _prepare_action: ({ _arguments }) => ({
    _arguments, _authorized_scope: { fixture: 'notes' },
    _confirmation_summary: `Add note: ${_arguments.text}`,
  }),
  _handler: ({ _arguments }) => {
    notes.push(_arguments.text);
    return { _status: 'succeeded', _result: { count: notes.length } };
  },
});

const actions = createDurableActions({
  _name: 'demo', _instance_id: 'local', _application_scope: { _env: 'test', _app_id: 'demo' },
  _host: { _work_folder: join(root, 'runtime'), _listen: { _host: '127.0.0.1', _port: 0 } },
  _actions: [note], _limits: { _timeout_ms: 3000, _max_json_bytes: 2048 },
  _policy: ({ _context }) => _context._actor_id === 'fixture',
});
try {
  await actions.start();
  const context = (delivery, actor = 'fixture') => actions.bindContext({
    _actor_id: actor, _conversation_id: 'demo', _delivery_id: delivery,
  });
  const prepare = (delivery, text, actor) => actions.prepare({
    _capability_id: 'demo.note', _arguments: { text },
  }, context(delivery, actor));
  const binding = ({ _action_id, _binding_hash }) => ({ _action_id, _binding_hash });
  await assert.rejects(prepare('not-allowed', 'bad', 'other'), { _code: 'E_ADK_ACTION_DENIED' });
  assert.deepEqual(notes, []);
  const cancelled = await prepare('request-1', 'cancel me');
  const cancel = await actions.cancel(binding(cancelled), context('cancel-1'));
  assert.equal(cancel._state, 'cancelled');
  assert.deepEqual(notes, []);
  const approved = await prepare('request-2', 'approved note');
  assert.deepEqual(notes, []);
  // Synthetic stand-in only. A real host verifies identity and obtains human consent.
  const result = await actions.confirm(binding(approved), context('confirm-2'));
  assert.equal(result._state, 'succeeded');
  assert.deepEqual(notes, ['approved note']);
  console.log('Denied: E_ADK_ACTION_DENIED; cancelled: 0 writes; confirmed: 1 write');
} finally {
  try { await actions.close(); }
  finally { await rm(root, { recursive: true, force: true }); }
}
