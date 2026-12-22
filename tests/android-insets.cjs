// Run from the repository root. Add --chrome to verify the real rendered rectangles.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const setup=html.match(/<body><script>([\s\S]*?)<\/script>/)[1];
const cases=[
 ['phone',432,945,[64,0,48,0]],
 ['gesture',393,852,[36,0,24,0]],
 ['cover',344,882,[38,0,48,0]],
 ['fold',846,900,[46,0,48,0]],
 ['landscape',945,432,[28,48,0,62]],
 ['legacy',432,945,[0,0,0,0],[56,0,52,0]],
 ['legacyWide',945,432,[0,0,0,0],[32,52,32,52]],
 ['browser',432,945,[0,0,0,0],[0,0,0,0]]
];
let listener,probe,observed;
const active=new Set(),meta={content:'width=device-width,initial-scale=1'};
const env={document:{documentElement:{classList:{add:n=>active.add(n),toggle:(n,v)=>v?active.add(n):active.delete(n)}},
 querySelector:()=>meta,createElement:()=>({setAttribute(){},offsetHeight:0,offsetWidth:0}),body:{append:e=>probe=e}},
 window:{addEventListener:(name,cb)=>listener=cb},ResizeObserver:class{constructor(cb){observed=cb}observe(){}}};
vm.runInNewContext(setup,env);
assert(!active.size&&!probe);assert(!meta.content.includes('viewport-fit'));
env.window.TorelogAndroid={};
vm.runInNewContext(setup,env);
assert(active.has('androidShell')&&!active.has('withInsets'));assert(meta.content.includes('viewport-fit=cover'));
for(const [name,w,h,[t,r,b,l]] of cases){
 probe.offsetHeight=t+b;probe.offsetWidth=l+r;
 observed();listener();assert.equal(active.has('withInsets'),t+r+b+l>0,name);
}
console.log('PASS Android bridge detection, zero inset fallback, rotation, resize, PWA isolation');
if(!process.argv.includes('--chrome'))process.exit(0);
const path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'torelog-insets-'));
const app=fs.readFileSync('app.js','utf8').split('boot();if(')[0];
const cloud=fs.readFileSync('cloud.js','utf8');
const test=(name,w,h,bars)=>{
 const [t,r,b,l]=bars,rect=s=>document.querySelector(s).getBoundingClientRect();
 const check=(ok,what)=>{if(!ok)throw Error(name+' '+what)};
 check(innerWidth===w&&innerHeight===h,'viewport');
 for(const i of [4,1,2,3,0,5]){
  go(i);
  const head=rect('header'),nav=rect('#nav'),bar=rect('#tabBar');
  check(head.top>=t&&head.top<=t+1,'header '+head.top);
  check(nav.bottom<=h-b+1&&nav.bottom>=h-b-2,'tabs '+nav.bottom);
  check(bar.left>=l-1&&bar.right<=w-r+1,'sides');
  check(rect('#nav button.active').height>=44,'tap height');
  window.scrollTo(0,document.documentElement.scrollHeight);
  check(rect('#nav').bottom<=h-b+1,'scrolled tabs');
  check(rect('main').bottom<=rect('#tabBar').top+2,'last control reachable');
 }
 for(const id of ['welcome','policyReader','exerciseImageDialog']){
  const d=document.getElementById(id);d.showModal();
  const box=d.getBoundingClientRect();
  check(box.top>=t&&box.bottom<=h-b&&box.left>=l&&box.right<=w-r,id);
  d.close();
 }
};
const pages=cases.map(([n,w,h,env,expected=env])=>{
 let page=html.replace(/<link[^>]+>/g,'').replace(/<script src="cloud.js[\s\S]*$/,'')
 .replaceAll(/env\(safe-area-inset-(top|right|bottom|left),0px\)/g,(_,v)=>env[['top','right','bottom','left'].indexOf(v)]+'px');
 if(n!=='browser')page=page.replace('<body>','<body><script>window.TorelogAndroid={};</script>');
 return [n,w,h,page+'<script>'+cloud+'</script><script>'+app+'</script><script>try{('+test+')('+JSON.stringify(n)+','+w+','+h+','+JSON.stringify(expected)+');parent.result("PASS '+n+'")}catch(e){parent.result("FAIL "+e.message)}</script></body></html>'];
});
const payload=Buffer.from(JSON.stringify(pages)).toString('base64');
const harness='<!doctype html><meta charset="utf-8"><body><pre id="report"></pre><script>function result(s){document.querySelector("pre").textContent+=s+"\\n"}for(const [n,w,h,s] of JSON.parse(new TextDecoder().decode(Uint8Array.from(atob("'+payload+'"),c=>c.charCodeAt(0))))){const f=document.createElement("iframe");f.width=w;f.height=h;f.srcdoc=s;document.body.append(f)}</script>';
try{
 const file=path.join(dir,'test.html');fs.writeFileSync(file,harness);
 const output=execFileSync(process.env.CHROME_BIN||'google-chrome',['--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+dir+'/profile','--virtual-time-budget=3000','--dump-dom','file://'+file],{maxBuffer:16*1024*1024,encoding:'utf8',timeout:45000});
 const summary=output.match(/<pre id="report">([\s\S]*?)<\/pre>/)[1];console.log(summary);
 for(const [n] of cases)assert(summary.split('\n').includes('PASS '+n),n);
}finally{fs.rmSync(dir,{recursive:true,force:true})}
