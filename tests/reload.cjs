// Exercise independent page loads with the real Web Crypto implementation,
// simulated same-tab storage/IndexedDB, Google Identity Services and Drive.
const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const code=fs.readFileSync('cloud.js','utf8');
const original={records:[{id:'a',date:'2026-12-21',type:1,sets:[{w:10,n:5}]}],body:[],templates:[],goals:{},photos:[]};
let drive=structuredClone(original), clock=100000000, mode='',owner='me',popups=0,writes=0,reads=0,alerts=0,revokes=0;
const grant='demo-short-term-access';
const storage=()=>{let items=new Map();return {items,setItem:(k,v)=>items.set(k,String(v)),getItem:k=>items.get(k)??null,removeItem:k=>items.delete(k)}};
const tab=storage(),local=storage(),idb=new Map([['snapshot',JSON.stringify(original)]]);
local.setItem('trelog.welcome.v102','1');
const store={transaction(){
 const t={objectStore(){return {
  get(key){
   const r={};queueMicrotask(()=>{r.result=structuredClone(idb.get(key));r.onsuccess();queueMicrotask(()=>t.oncomplete?.())});return r;
  },
  put(v,k){idb.set(k,structuredClone(v));queueMicrotask(()=>t.oncomplete?.())}
 }}};
 return t;
}};
async function page({session=tab,android=false}={}){
 const events={},fields={},google={accounts:{oauth2:{
  initTokenClient:options=>({requestAccessToken(){popups++;events.login=()=>options.callback({access_token:grant,expires_in:3600})}}),
  revoke:()=>{revokes++}
 }}};
 const env={window:{google,addEventListener:(key,f)=>events[key]=f,TorelogAndroid:android},document:{getElementById:id=>fields[id]??={}},
 google,storeStub:store,tab:5,render:()=>{},alert:()=>alerts++,confirm:()=>{throw Error('unexpected confirmation')},
 Date:class extends Date{static now(){return clock}},crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,URLSearchParams,
 clearTimeout,setTimeout:(fn,n)=>{let x=setTimeout(fn,n);x.unref();return x},db:{},localStorage:local,sessionStorage:session,
 fetch:async(url,opt)=>{
  if(opt.method&&opt.method!=='GET')writes++;else reads++;
  assert.equal(opt.headers.Authorization,'Bearer '+grant);
  if(mode==='offline')throw new Error();
  if(mode==='401')return {ok:false,status:401};
  let data;
  if(opt.method==='PATCH'){
   drive=JSON.parse(opt.body);data={id:'file',version:'4'};
  }
  else if(url.includes('/about?'))data={user:{permissionId:owner}};
  else if(url.includes('alt=media'))data=drive;
  else if(url.includes('files?'))data={files:[{id:url.includes('trelog.json')?'file':'folder',version:'3'}]};
  else throw Error('unexpected request');
  return {ok:true,status:200,json:async()=>structuredClone(data)};
 }};
 vm.createContext(env);
 vm.runInContext(code+'\nopenStore=async()=>storeStub;',env);
 await env.boot();
 return {env,events,read:s=>vm.runInContext(s,env)};
}
(async()=>{
 let p=await page();
 const signIn=async pg=>{await pg.env.connectCloud();await pg.events.login()};
 await signIn(p);
 const key=p.read('tabGrant');
 assert(tab.getItem(key));assert(!tab.getItem(key).includes(grant));
 assert.equal(idb.get(key+'.key').extractable,false);
 assert(!JSON.stringify([...idb,...local.items]).includes(grant));
 assert(!JSON.stringify(p.env.db).includes(grant));
 let q=await page();
 assert.equal(q.read('token'),grant);assert.equal(q.read('autoReady'),false);
 assert.match(q.read('lastSyncMessage'),/接続済み・同期前/);
 await q.env.syncCloud();assert(q.read('autoReady'));
 const deadline=p.read('expiresAt');
 clock+=30000;q=await page();
 assert(q.read('autoReady'));assert.equal(q.read('expiresAt'),deadline);
 assert.equal(q.read('baseline'),JSON.stringify(original));assert.equal(popups,1);
 assert.equal((await page({session:storage()})).read('token'),'');
 assert.equal((await page({android:true})).read('token'),'');
 console.log('PASS same-tab refresh before/after sync, encrypted storage, no TTL extension, new tab and APK isolation');
 mode='offline';q=await page();assert(q.read('waitingOnline'));assert(!q.read('autoReady'));assert(tab.getItem(key));
 mode='';q.events.online();while(q.read('busy'))await new Promise(setImmediate);
 assert(q.read('autoReady'));
 drive.records.push({id:'b',date:'2026-12-22',type:2});
 q=await page();assert.equal(q.read('token'),grant);assert(!q.read('autoReady'));
 assert.equal(JSON.stringify(q.env.db),JSON.stringify(original));assert.match(q.read('lastSyncMessage'),/今すぐ同期/);
 assert.equal(writes,0);assert.equal(alerts,0);assert.equal(popups,1);
 console.log('PASS offline recovery, different Drive records force review, no write/popup/alert at reload');
 drive=structuredClone(original);await q.env.disconnectCloud();assert.equal(revokes,1);
 assert(!tab.getItem(key));q=await page();assert(!q.read('token'));
 await signIn(q);mode='401';q=await page();assert(!q.read('token'));assert(!tab.getItem(key));assert.match(q.read('lastSyncMessage'),/再接続/);
 mode='';await signIn(q);owner='other';q=await page();assert(!q.read('token'));assert(!tab.getItem(key));
 owner='me';await signIn(q);clock+=3600001;
 const before=reads;q=await page();assert(!q.read('token'));assert.equal(reads,before);assert(!tab.getItem(key));assert.match(q.read('lastSyncMessage'),/期限/);
 await signIn(q);let data=JSON.parse(tab.getItem(key));data.data[0]^=1;tab.setItem(key,JSON.stringify(data));
 q=await page();assert(!q.read('token'));assert(!tab.getItem(key));
 const blocked=storage();blocked.setItem=()=>{throw Error('blocked')};
 q=await page({session:blocked});await signIn(q);assert.equal(q.read('token'),grant);assert.match(q.read('lastSyncMessage'),/更新後に再接続/);
 assert.equal(writes,0);assert.equal(idb.get('snapshot'),JSON.stringify(original));
 q=await page();await signIn(q);await q.env.syncCloud();
 q=await page();assert(q.read('autoReady'));
 q.env.db.records.push({id:'c',date:'2026-12-22',type:2});
 q.env.persistLocal();q.env.queueCloud();
 assert(q.read('!!cloudSyncTimer'));await q.env.syncCloud(true);
 assert.equal(writes,1);assert.equal(drive.records.length,2);
 q=await page();assert(q.read('autoReady'));assert.equal(writes,1);
 q.env.db.records.push({id:'d',date:'2026-12-23',type:3});q.env.persistLocal();await q.read('pendingLocal');
 q=await page();assert(!q.read('autoReady'));assert.equal(q.env.db.records.length,3);assert.equal(writes,1);
 console.log('PASS post-refresh autosave only after consent and exact match, protects unsynced local records');
 console.log('PASS explicit disconnect, revoked access, changed owner, expiry, tampering, denied storage');
})().catch(e=>{console.error(e);process.exitCode=1});
