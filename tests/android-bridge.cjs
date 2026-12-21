const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('android/app/src/main/assets/bridge.js','utf8');
async function run(){
 const events=[],listeners={},dom={getElementById:()=>null,querySelector:()=>true,addEventListener:(k,cb)=>listeners[k]=cb};
 const day='2026-12-21',data={records:[{type:1,date:'2026-12-20'},{type:2,date:day},{type:3,date:'2026-12-27'},{type:4,date:'2026-12-24'}]};
 const env={db:data,tab:0,document:dom,location:{href:'https://nuts-nakagawa.github.io/torelog/'},TorelogAndroid:{postMessage:s=>events.push(JSON.parse(s))},today:()=>day,clearTimeout,alert:()=>{}};
 env.window=env.top=env;vm.createContext(env);
 vm.runInContext('let pendingLocal,cloudSyncTimer,welcomeConnecting=false,busy=false,remote,baseline,token;function status(){}function welcomeBusy(b){welcomeConnecting=b}function settings(){}function persistLocal(){pendingLocal=new Promise((r,f)=>{globalThis.pass=r;globalThis.fail=f})}function connectCloud(){} function download(){}',env);
 vm.runInContext(src,env);
 listeners.DOMContentLoaded();
 assert.deepEqual(events.pop(),{type:'record',date:day});
 data.records.splice(1,1);env.persistLocal();assert.equal(events.length,0);env.pass();await Promise.resolve();assert.equal(events.pop().date,'2026-12-20');
 data.records=[];env.persistLocal();env.fail();await Promise.resolve();assert.equal(events.length,0);
 data.records=[{type:3,date:day}];env.persistLocal();env.pass();await Promise.resolve();assert.equal(events.pop().date,day);
 data.records=[];env.persistLocal();env.pass();await Promise.resolve();assert.equal(events.pop().date,'');
 env.connectCloud();assert.equal(events.pop().type,'authorize');
 const message=(type,value='')=>env.TorelogAndroid.onmessage({data:JSON.stringify({type,value})});
 await message('auth');assert.equal(vm.runInContext('welcomeConnecting',env),false);
 const sample='あ'.repeat(32767)+'🏃トレログ';env.download('trelog.json',sample);assert.equal(events.pop().type,'export');
 await message('next');await message('next');assert.equal(events.map(e=>Buffer.from(e.chunk).toString()).join(''),sample);
 console.log('PASS bridge: start, delete, save failure, cardio, future dates, auth cancel, JSON Unicode');
}
run().catch(e=>{console.error(e);process.exitCode=1});
