const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const root=path.resolve(__dirname,'..');
const skillDir=path.join(root,'skills','antigravity-astra');
const script=path.join(skillDir,'scripts','astra.cjs');
const allowedManifestKeys=new Set([
  'name','displayName','version','description','logo',
  'suggestedPrompts','author','homepage','repository','disabled'
]);

test('validate plugin manifest, skill layout, check CLI, reject empty tasks',t=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'plugin.json'),'utf8'));
  assert.equal(manifest.name,'antigravity-astra');
  assert.ok(typeof manifest.description==='string' && manifest.description.trim().length>0);
  assert.ok(Array.isArray(manifest.suggestedPrompts) && manifest.suggestedPrompts.length>=1 && manifest.suggestedPrompts.length<=3);
  for(const key of Object.keys(manifest)) assert.ok(allowedManifestKeys.has(key),`Unexpected plugin.json key: ${key}`);

  const spec=fs.readFileSync(path.join(skillDir,'SKILL.md'),'utf8');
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
