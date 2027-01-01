import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
function run(scenario, id='12345'){
 const dir=mkdtempSync(join(tmpdir(),'pages-artifact-test-'));
 try{
  writeFileSync(join(dir,'gh'),`#!/bin/bash
count=0
[[ ! -e "$COUNTER" ]] || read -r count < "$COUNTER"
count=$((count+1)); echo "$count" > "$COUNTER"
case "$SCENARIO" in
  delayed) [[ "$count" -lt 3 ]] || echo 12345;;
  wrong) echo 99999;;
  duplicates) printf '12345\\n99999\\n';;
  error) exit 1;;
esac
`,{mode:0o755});
  writeFileSync(join(dir,'sleep'),'#!/bin/bash\nexit 0\n',{mode:0o755});
  const counter=join(dir,'counter');
  const result=spawnSync('bash',['tools/wait-pages-artifact.sh'],{encoding:'utf8',env:{...process.env,PATH:dir+':'+process.env.PATH,GITHUB_REPOSITORY:'owner/repo',GITHUB_RUN_ID:'9876',PAGES_ARTIFACT_ID:id,SCENARIO:scenario,COUNTER:counter}});
  let attempts=0;try{attempts=Number(readFileSync(counter,'utf8'));}catch{}
  return {...result,attempts};
 }finally{rmSync(dir,{recursive:true,force:true});}
}
test('Pages waits for the exact artifact to become visible',()=>{
 const r=run('delayed');assert.equal(r.status,0);assert.equal(r.attempts,3);
});
test('Pages metadata wait is bounded and fails closed on wrong, duplicate or missing artifact',()=>{
 for(const scenario of ['wrong','duplicates','error']){const r=run(scenario);assert.equal(r.status,1);assert.equal(r.attempts,8);}
 const r=run('delayed','bad-id');assert.equal(r.status,1);assert.equal(r.attempts,0);
});
