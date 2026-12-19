import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {buildCatalog} from '../src/catalog.mjs';

export async function verify(reference, read=fetch, base='https://american-political-history.robeys-atlas.workers.dev') {
  const hash=createHash('sha256').update(JSON.stringify(reference)).digest('hex');
  const response=await read(base+'/health.json',{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000)});
  assert.equal(response.status,200,'Public snapshot health endpoint');
  const health=await response.json();
  assert.equal(health.snapshotSha256,hash,'Published plugin catalog differs from current Atlas data; rebuild and redeploy.');
  assert.equal(health.recordCount,Object.keys(reference.records).length);
  assert.equal(health.senateAsOf,reference.senate.asOfDate);
  let id=0;
  const rpc=async(method,params)=>{
    const response=await read(base+'/mcp',{method:'POST',redirect:'error',signal:AbortSignal.timeout(20000),
      headers:{'Content-Type':'application/json','Accept':'application/json, text/event-stream','MCP-Protocol-Version':'2025-11-25'},
      body:JSON.stringify({jsonrpc:'2.0',id:++id,method,params})});
    assert.equal(response.status,200,method);
    const raw=await response.text();
    const result=JSON.parse(response.headers.get('content-type')?.includes('text/event-stream')?
      raw.split('\n').find(line=>line.startsWith('data: ')).slice(6):raw);
    assert(!result.error,result.error?.message);assert(!result.result.isError,result.result.content?.[0]?.text);
    return result.result;
  };
  const init=await rpc('initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'public-health-check',version:'1'}});
  assert.equal(init.protocolVersion,'2025-11-25');
  const list=await rpc('tools/list',{});
  assert.deepEqual(list.tools.map(t=>t.name).sort(),['compare_presidential_elections','fetch','get_presidential_election','get_senate_2026','search']);
  const tool=async(name,args)=>(await rpc('tools/call',{name,arguments:args})).structuredContent;
  const found=await tool('search',{query:'Federalist Party'});assert(found.results.some(r=>r.id==='party:aph-federalist-party'));
  const record=await tool('fetch',{id:'party:aph-federalist-party'});assert(record.metadata.sources.length);
  const election=await tool('get_presidential_election',{year:1964,stateCode:'ID'});assert.equal(election.states.length,1);
  const compare=await tool('compare_presidential_elections',{earlierYear:1960,laterYear:1964,stateCode:'ID'});assert.equal(compare.states.length,1);
  const senate=await tool('get_senate_2026',{stateCode:'ID'});assert.equal(senate.asOfDate,health.senateAsOf);
  console.log('PASS: live catalog digest and all five research tools.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) {
  await verify(await buildCatalog(fileURLToPath(new URL('../../../atlas/data/',import.meta.url))));
}
