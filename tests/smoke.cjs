const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const script=path.resolve(__dirname,'../scripts/astra.cjs');
test('validate skill, check CLI, reject empty tasks',t=>{
  const spec=fs.readFileSync(path.resolve(__dirname,'../SKILL.md'),'utf8');
  assert.match(spec,/^---\r?\nname: antigravity-astra\r?\ndescription: .+\r?\n---/);
  const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'astra-test-'));
  t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}));
  fs.mkdirSync(path.join(cwd,'.astra'));
  const task=path.join(cwd,'.astra/task.md');
  const run=()=>require('node:child_process').spawnSync(process.execPath,[script,'check'],{cwd,env:{...process.env,ASTRA_CODEX_BIN:process.execPath},encoding:'utf8'});
  fs.writeFileSync(task,' ');
  assert.match(run().stderr,/Empty task/);
  fs.writeFileSync(task,'test');
  assert.equal(run().stdout.trim(),process.version);
  assert.deepEqual(fs.readdirSync(path.dirname(task)),['task.md']);
});
