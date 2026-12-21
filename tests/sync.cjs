const fs=require('fs'),assert=require('assert/strict');
const document={getElementById:()=>null},window={},localStorage={setItem(){}};
let tab=0,approved=false,alerts=[],confirm=()=>approved,alert=t=>alerts.push(t),render=()=>{},writes=0;
const old={records:[{date:'2026-12-18',type:1,id:'a',sets:[]}],photos:[],templates:[],goals:{},body:[]};
let cloud=structuredClone(old),db=structuredClone(old);
const current={...old,records:[...old.records,{date:'2026-12-21',id:'b',type:1,sets:[{w:11,n:90}]}],volumeGoals:{胸:3000}};
const restoreSrc=fs.readFileSync('app.js','utf8').split('async function restore(el)')[1].split('boot();if(')[0];
eval(fs.readFileSync('cloud.js','utf8')+'\nasync function restore(el)'+restoreSrc+`
(async()=>{
let backup=null;store={transaction(){const t={objectStore:()=>({put(v){backup=v;queueMicrotask(()=>t.oncomplete())}})};return t}};
token='test';finishWelcome=()=>{};persistLocal=()=>{};
locateSnapshot=async()=>cloud?{id:'x',version:'1'}:null;
api=async(path,o)=>{if(path.includes('about'))return {user:{permissionId:'me'}};if(o?.method==='PATCH'){cloud=JSON.parse(o.body);writes++;return {id:'x',version:'2'}}return structuredClone(cloud)};
db=structuredClone(current);await attachCloud();assert.deepEqual(db,current);assert.equal(writes,0);
await syncCloud();assert.deepEqual(db,current);assert.equal(writes,0);assert(!autoReady);
approved=true;await syncCloud();assert.deepEqual(cloud,current);assert.equal(writes,1);
db=structuredClone(old);await attachCloud();assert.deepEqual(db,old);await syncCloud();assert.deepEqual(db,current);assert.equal(writes,1);
assert.deepEqual(JSON.parse(backup.local),old);
cloud.records.push({date:'2026-12-21',type:2,id:'c'});await syncCloud(true);assert(!autoReady);assert.equal(writes,1);
db.records.push({date:'2026-12-21',type:3,id:'d'});await syncCloud();assert.equal(db.records.length,4);assert.deepEqual(db,cloud);
cloud.records[0].name='conflict';await syncCloud();assert(!autoReady);assert(!db.records[0].name);assert.equal(writes,2);
let input={files:[{text:async()=>JSON.stringify(current)}]};await restore(input);assert.equal(db.records.length,4);
disconnectCloud();await restore(input);assert.deepEqual(db,current);assert.equal(writes,2);
assert.equal(JSON.parse(backup.local).records.length,4);
console.log('PASS attach, cancel, PWA upload, APK import, remote change, merge, conflict, offline restore, backup');
})().catch(e=>{console.error(e);process.exitCode=1})
`)
