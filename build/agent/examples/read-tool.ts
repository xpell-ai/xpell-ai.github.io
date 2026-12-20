import { strict as assert } from 'node:assert';
import { createToolRegistry, defineTool, ReadToolError } from '@xpell/agent/adk/tools';

let calls = 0;
const greet = defineTool({
  _id: 'demo.greet', _description: 'Greet a synthetic visitor',
  _effect: 'read', _confirmation: 'none',
  _input_schema: {
    type: 'object', additionalProperties: false,
    properties: { name: { type: 'string', minLength: 1, maxLength: 32 } },
    required: ['name'],
  },
  _handler: ({ _arguments }) => {
    calls++; // Test instrumentation only; no application data is written.
    return { greeting: `Hello, ${_arguments.name}!` };
  },
});

const registry = createToolRegistry({
  _tools: [greet],
  _limits: {
    _timeout_ms: 1000, _max_input_bytes: 256, _max_output_bytes: 256,
    _max_invocations: 8, _max_contexts: 2,
  },
  _policy: ({ _context, _tool_id }) =>
    _context._actor_id === 'fixture' && _tool_id === 'demo.greet'
      ? { _allow: true, _policy_revision: 'fixture-1', _authorized_scope: _context }
      : { _allow: false },
});

try {
  const context = (actor: string) => registry.bindContext({
    _instance_id: 'demo', _application_scope: { _env: 'test', _app_id: 'demo' },
    _actor_id: actor, _conversation_id: 'demo', _delivery_id: 'turn-1',
  });
  const allowed = context('fixture');
  const denied = context('other');
  const isCode = (code: string) => (e: unknown) =>
    e instanceof ReadToolError && e._code === code;

  assert.equal((await registry.project(allowed)).length, 1);
  const result = await registry.invoke({
    _id: 'valid', _name: 'demo.greet', _arguments: { name: 'Ada' },
  }, allowed);
  console.log(result.greeting);
  await assert.rejects(registry.invoke({
    _id: 'bad', _name: 'demo.greet', _arguments: { name: '' },
  }, allowed), isCode('E_ADK_TOOL_ARGUMENTS'));
  console.log('Invalid: E_ADK_TOOL_ARGUMENTS');
  assert.equal((await registry.project(denied)).length, 0);
  await assert.rejects(registry.invoke({
    _id: 'denied', _name: 'demo.greet', _arguments: { name: 'Ada' },
  }, denied), isCode('E_ADK_TOOL_DENIED'));
  console.log('Denied: E_ADK_TOOL_DENIED');
  assert.equal(calls, 1);
  console.log('Handler calls: 1');
} finally {
  registry.close();
}
