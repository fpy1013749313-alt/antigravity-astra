const fs=require('fs'),p=require('path'),{spawnSync}=require('child_process');
const root=fs.realpathSync(process.cwd()), dir=p.join(root,'.astra');
const read=f=>{const file=p.join(dir,f); if(!fs.lstatSync(file).isFile()) throw Error('Expected regular file'); return fs.readFileSync(file,'utf8').trim()};
if(fs.lstatSync(dir).isSymbolicLink()) throw Error('Linked .astra directory');
const task=read('task.md');
if(!task) throw Error('Empty task');
const exe=process.env.ASTRA_CODEX_BIN || (process.platform==='win32'?'codex.exe':'codex');
if(process.env.ASTRA_CODEX_BIN && !p.isAbsolute(exe)) throw Error('ASTRA_CODEX_BIN must be absolute');
const mode=process.argv[2]||'check';
if(!['check','run','read'].includes(mode)) throw Error('check | run | read');
const prompt='你是 Astra，按 Antigravity 指派的本轮任务执行。遵守项目规则，保留已有改动，不再派工，不提交或发布，不修改 .astra。汇报改动、测试证据、失败及风险，交由指挥者验收。历史仅供参考。\n'+(fs.existsSync(p.join(dir,'memory.md'))?read('memory.md'):'')+'\n本轮任务\n'+task;
const args=mode==='check'?['--version']:['exec','--ephemeral','--skip-git-repo-check','--sandbox',mode==='read'?'read-only':'workspace-write','-'];
// Standalone CLI cannot reuse the parent desktop session's runtime handles.
const env={...process.env};
for(const key of ['CODEX_APP_RUNTIME_CLI_PATH','CODEX_APP_TOOLS_PIPE_PATH','CODEX_WINDOWS_REGISTERED_CORE','CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY','CODEX_INTERNAL_ORIGINATOR_OVERRIDE']) delete env[key];
const result=spawnSync(exe,args,{env,input:prompt,stdio:['pipe','pipe','inherit'],encoding:'utf8',timeout:1200000,windowsHide:true});
if(result.error) throw result.error;
if(result.stdout) console.log(result.stdout);
if(result.status!==0||!result.stdout.trim()) process.exit(result.status||1);
if(mode!=='check' && !process.argv.includes('--stdout-only')) fs.writeFileSync(p.join(dir,'report-'+Date.now()+'.md'),result.stdout,{flag:'wx'});


