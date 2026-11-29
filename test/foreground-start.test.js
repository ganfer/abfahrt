const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const test = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'abfahrt.js'), 'utf8');
function boot(overrides = {}) {
  const calls = [];
  const deps = {
    config: { runsInWidget: false }, args: {},
    Keychain: { contains: k => ['ABFAHRT_TRIAS_REQUESTOR_REF','ABFAHRT_LAST_STOP_REF','ABFAHRT_LAST_STOP_NAME'].includes(k), get: k => ({ABFAHRT_TRIAS_REQUESTOR_REF:'test',ABFAHRT_LAST_STOP_REF:'stop',ABFAHRT_LAST_STOP_NAME:'Teststation'})[k] },
    Script: { complete: () => calls.push('complete') },
    Alert: class { addAction() {} addCancelAction() {} async present() { return deps.choice; } },
    Timer: { schedule(ms, repeat, cb) { const id = setTimeout(cb, ms); return { invalidate: () => clearTimeout(id) }; } },
    choice: 0, ...overrides,
  };
  const instrumented = source.replace(/await main\(\);\s*$/, `
    loadWidgetConfig = async () => mergeWidgetConfig(null);
    autoSyncOfflineData = async () => calls.push('sync');
    fixedTrip = () => null;
    presentDeparturesTable = async (key, context) => calls.push(context?.fallbackReason ? 'fallback-board' : 'board');
    nearbyFlow = async () => calls.push('nearby');
    defaultWidget = async () => calls.push('widget');
    return { main, withStartupTimeout, openStartupFallback };
  `);
  const api = new Function('deps','calls','const {config,args,Keychain,Script,Alert,Timer}=deps;\n'+instrumented)(deps,calls);
  return { ...api, calls };
}
test('foreground still starts nearby search with a saved stop, without GTFS sync', async () => {
  const app = boot();
  await app.main();
  assert.deepEqual(app.calls, ['nearby']);
});
test('first launch without a last stop still uses nearby search', async () => {
  const app = boot({Keychain:{contains:k=>k==='ABFAHRT_TRIAS_REQUESTOR_REF',get:()=> 'test'}});
  await app.main();
  assert.deepEqual(app.calls, ['nearby']);
});
test('widget continues automatic offline sync', async () => {
  const app = boot({config:{runsInWidget:true}});
  await app.main();
  assert.deepEqual(app.calls,['sync','widget']);
});
test('native operation deadline rejects stalled promise and accepts successful promise', async () => {
  const app = boot();
  assert.equal(await app.withStartupTimeout(async () => 42, 50, 'test'), 42);
  await assert.rejects(app.withStartupTimeout(() => new Promise(() => {}), 5, 'GPS'), /GPS: Zeitlimit erreicht/);
});

test('automatic launch fallback opens the last stop directly without an alert', async () => {
  const app = boot();
  assert.equal(await app.openStartupFallback('test', 'GPS timeout'), true);
  assert.deepEqual(app.calls, ['fallback-board']);
});
test('automatic launch fallback does not invent a last stop on first launch', async () => {
  const app = boot({Keychain:{contains:k=>k==='ABFAHRT_TRIAS_REQUESTOR_REF',get:()=> 'test'}});
  assert.equal(await app.openStartupFallback('test', 'GPS timeout'), false);
  assert.deepEqual(app.calls, []);
});
