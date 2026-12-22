let store, token='', remote=null, folder=null, owner='', busy=false, dirty=false, cloudSyncTimer, baseline='', pendingLocal=Promise.resolve();
const config=()=> '294636100264-q4aon8gdpvfdb07fu2vraol9mj8kkbuv.apps.googleusercontent.com';
let lastSyncMessage="未接続（端末内保存）";function status(t){lastSyncMessage=t;const e=document.getElementById('cloudStatus');if(e)e.textContent=t;const w=document.getElementById('welcomeStatus');if(w)w.textContent=t;}
function openStore(){return new Promise((resolve,reject)=>{let r=indexedDB.open('trelog-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('data');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function readLocal(){return new Promise((resolve,reject)=>{let r=store.transaction('data').objectStore('data').get('snapshot');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function persistLocal(){let snapshot=JSON.stringify(db);pendingLocal=pendingLocal.catch(()=>{}).then(()=>new Promise((resolve,reject)=>{let t=store.transaction('data','readwrite');t.objectStore('data').put(snapshot,'snapshot');t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)}));pendingLocal.catch(()=>alert('端末への保存に失敗しました。JSONバックアップを保存してください。'));}
async function installSnapshot(next){
 const previous=db;
 db=next;
 try{persistLocal();await pendingLocal}
 catch(e){if(db===next)db=previous;throw Error('端末に保存できません。空き容量を確認してください。')}
}
async function boot(){try{store=await openStore();let x=await readLocal();if(x)db=JSON.parse(x);else {persistLocal();await pendingLocal;} }catch(e){alert('端末データベースを開けません。保存できない可能性があります。');render();showWelcome();return}render();showWelcome();await restoreTabGrant()} 
function cloudPanel(){return `<section><h3>Google Drive 同期</h3><small id="cloudStatus" role="status" style="display:block;margin:8px 0 14px">${esc(lastSyncMessage)}</small><button onclick="connectCloud()">Googleに接続</button> <button onclick="syncCloud()">今すぐ同期</button> <button onclick="disconnectCloud()">切断</button><p>接続後に「今すぐ同期」を押してください。端末とDriveの記録や体型写真をまとめます。同期後は接続中の変更を自動保存します。</p><p><small>ブラウザ版では、同じタブでの更新時に接続を復元します（認証から最長1時間）。期限が切れたら「Googleに接続」を押してください。</small></p><div class="policyLinks"><a href="privacy.html" target="_blank" rel="noopener">プライバシーポリシー</a><a href="terms.html" target="_blank" rel="noopener">利用規約</a></div></section>`}
let gisLoading;
function loadGIS(){if(gisLoading)return gisLoading;gisLoading=new Promise((resolve,reject)=>{if(window.google?.accounts?.oauth2)return resolve();let s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=resolve;s.onerror=reject;document.head.append(s)}).catch(e=>{gisLoading=null;throw e});return gisLoading}
// PWA only. Keep the short-lived grant out of localStorage, training data and exports.
// The tab has the ciphertext. IndexedDB has a non-exportable key, never the grant.
const tabGrant='trelog.drive.tab.v1',syncMarker=tabGrant+'.synced';
const expiredMessage='Googleの接続期限が切れました。「Googleに接続」で再接続してください。端末の記録は残っています。';
let expiresAt=0,expiryTimer,waitingOnline=false,grantId='';
function clearTabGrant(){
 clearTimeout(expiryTimer);expiresAt=0;waitingOnline=false;grantId='';
 try{sessionStorage.removeItem(tabGrant);sessionStorage.removeItem(syncMarker)}catch{}
}
function forgetCloud(){
 stopAuto();clearTabGrant();token='';owner='';remote=null;folder=null;
}
function checkExpiry(){
 if(!expiresAt||Date.now()<expiresAt)return false;
 forgetCloud();status(expiredMessage);return true;
}
function setExpiry(deadline){
 clearTimeout(expiryTimer);expiresAt=deadline;
 if(!checkExpiry())expiryTimer=setTimeout(checkExpiry,Math.max(0,deadline-Date.now()));
}
async function tabKey(create){
 const candidate=create?await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']):null;
 return new Promise((resolve,reject)=>{
  const t=store.transaction('data',create?'readwrite':'readonly'),s=t.objectStore('data');
  const r=s.get(tabGrant+'.key');
  let key;
  r.onsuccess=()=>{
   key=r.result;
   if(!key&&candidate){key=candidate;s.put(key,tabGrant+'.key')}
  };
  t.oncomplete=()=>key?resolve(key):reject(Error('key unavailable'));
  t.onabort=t.onerror=()=>reject(Error('key unavailable'));
 });
}
function sealOptions(iv){
 return {name:'AES-GCM',iv,additionalData:new TextEncoder().encode(tabGrant+'|'+config())};
}
async function saveTabGrant(){
 if(window.TorelogAndroid||!expiresAt||!token||!owner)return;
 const access=token,deadline=expiresAt;
 try{
  const key=await tabKey(true),iv=crypto.getRandomValues(new Uint8Array(12)),id=crypto.randomUUID();
  const plain=new TextEncoder().encode(JSON.stringify({access,owner,deadline,id}));
  const data=await crypto.subtle.encrypt(sealOptions(iv),key,plain);
  if(access!==token||deadline!==expiresAt||checkExpiry())return;
  sessionStorage.setItem(tabGrant,JSON.stringify({iv:[...iv],data:[...new Uint8Array(data)]}));
  grantId=id;
 }catch{
  if(access===token)status(lastSyncMessage+'　このブラウザでは更新後に再接続が必要です。');
 }
}
async function restoreTabGrant(){
 if(window.TorelogAndroid||busy||welcomeConnecting||token||!store)return;
 let raw;
 try{raw=sessionStorage.getItem(tabGrant)}catch{return}
 if(!raw)return;
 busy=true;waitingOnline=false;status('Googleの接続を確認中…');
 try{
  const {iv,data}=JSON.parse(raw);
  const plain=await crypto.subtle.decrypt(sealOptions(new Uint8Array(iv)),await tabKey(false),new Uint8Array(data));
  const saved=JSON.parse(new TextDecoder().decode(plain));
  if(!saved.access||!saved.owner||!saved.id||!Number.isFinite(saved.deadline)||saved.deadline>Date.now()+3600000)throw Error();
  setExpiry(saved.deadline);
  if(!expiresAt)return;
  grantId=saved.id;
  const synced=sessionStorage.getItem(syncMarker)===grantId;
  token=saved.access;
  await attachCloud({owner:saved.owner,synced});
 }catch(e){
  if(token&&expiresAt>Date.now()&&e.network){
   stopAuto();token='';remote=null;owner='';folder=null;waitingOnline=true;
   status('通信できません。端末内に保存します。オンラインに戻ると接続を再確認します。');
  }else{
   forgetCloud();status(e.expired?expiredMessage:'Google接続を復元できません。「Googleに接続」で再接続してください。');
  }
 }finally{busy=false}
}
window.addEventListener?.('online',()=>{if(waitingOnline)restoreTabGrant()});
window.addEventListener?.('pageshow',checkExpiry);
document.addEventListener?.('visibilitychange',()=>{if(!document.hidden)checkExpiry()});
async function findFile(name,parent,mime){let q=`trashed = false and name = '${name}'`+(parent?` and '${parent}' in parents`:'')+(mime?` and mimeType = '${mime}'`:'');let x=await api('drive/v3/files?'+new URLSearchParams({q,fields:'files(id,name,version),nextPageToken',pageSize:'100'}));if(x.nextPageToken||x.files.length>1)throw Error('同名ファイルが複数あります');return x.files[0]}
async function createFile(name,mime,parent){return api('drive/v3/files?fields=id,version',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,mimeType:mime,...(parent?{parents:[parent]}:{})})})}
let welcomeConnecting=false;
function showWelcome(){if(localStorage.getItem('trelog.welcome.v102'))return;const d=document.getElementById('welcome');d.showModal();loadGIS().catch(()=>status('Google認証を読み込めません。端末内保存で開始できます。'));}
function finishWelcome(){localStorage.setItem('trelog.welcome.v102','1');const d=document.getElementById('welcome');if(d.open)d.close();}
function welcomeBusy(value){welcomeConnecting=value;document.getElementById('welcomeConnect').disabled=value;document.getElementById('welcomeSkip').disabled=value;}
async function connectCloud(){
 if(welcomeConnecting||busy)return;
 forgetCloud();welcomeBusy(true);status('Google認証を開始しています…');
 try{
  await loadGIS();
  google.accounts.oauth2.initTokenClient({
   client_id:config(),scope:'https://www.googleapis.com/auth/drive.file',
   error_callback:e=>{welcomeBusy(false);status('認証を完了できませんでした：'+e.type)},
   callback:async r=>{
    try{
     if(r.error||!r.access_token){status('Google認証を完了できませんでした。再接続してください。');return}
     token=r.access_token;
     const seconds=Number(r.expires_in);
     if(Number.isFinite(seconds)&&seconds>0){
      setExpiry(Date.now()+Math.min(seconds,3600)*1000);
     }
     await attachCloud();
     await saveTabGrant();
    }catch(e){forgetCloud();status(e.message)}
    finally{welcomeBusy(false)}
   }
  }).requestAccessToken({prompt:'select_account'});
 }catch(e){welcomeBusy(false);status('Google接続失敗：'+e.message)}
}
async function api(path,opts={}){
 if(checkExpiry()||!token)throw Object.assign(Error(expiredMessage),{expired:true});
 let r;
 try{
  const signal=!opts.method&&typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(45000):undefined;
  r=await fetch('https://www.googleapis.com/'+path,{signal,...opts,cache:'no-store',headers:{Authorization:'Bearer '+token,...opts.headers}});
 }catch{
  throw Object.assign(Error('Googleと通信できません。接続状況を確認してください。'),{network:true});
 }
 if(r.status===401){
  forgetCloud();status(expiredMessage);
  throw Object.assign(Error(expiredMessage),{expired:true});
 }
 if(!r.ok)throw Object.assign(Error('Google API '+r.status),{network:r.status>=500});
 return r.status===204?null:r.json();
}
let autoReady=false;
function validSnapshot(d){
 return !!d && ['records','body','photos','templates'].every(k=>Array.isArray(d[k])) && !!d.goals &&
 d.photos.every(p=>p&&typeof p.src==='string') && d.body.every(p=>p&&typeof p==='object') &&
 d.records.every(r=>r && typeof r.date==='string' && [1,2,3].includes(r.type) && (r.type!==1||Array.isArray(r.sets)));
}
function overview(d){
 if(!d)return '保存なし';
 const latest=d.records.reduce((s,r)=>r.date>s?r.date:s,'');
 return d.records.length+'件（最新 '+(latest||'なし')+'）・写真'+(d.photos.length+Number(!!d.startPhoto)+Number(!!d.idealPhoto))+'枚';
}
function combine(local,cloud){
 if(!validSnapshot(local)||!validSnapshot(cloud))throw Error('データ形式が不正です。同期を停止しました');
 const merged={...cloud,...local}, conflicts=new Set();
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const k of ['records','photos','body','templates']){
   const key=r=>r?.id?'id:'+r.id:'data:'+JSON.stringify(r);
   const seen=new Map(),copies=new Map();
   for(const item of local[k]){
     const id=key(item);
     seen.set(id,item);
     copies.set(id,(copies.get(id)||0)+1);
   }
   merged[k]=local[k].slice();
   for(const r of cloud[k]){
     const id=key(r);
     if(!r?.id){
       // Unkeyed measurements and photos can legitimately occur more than once.
       const n=copies.get(id)||0;
       if(n>0)copies.set(id,n-1);else merged[k].push(r);
     }else if(!seen.has(id)){merged[k].push(r);seen.set(id,r)}
     else if(!same(seen.get(id),r))conflicts.add(k==='records'?'同じ運動記録':'同じ項目');
   }
 }
 for(const k of ['goals','volumeGoals','repGoals']){
   if(!local[k]&&!cloud[k])continue;
   merged[k]={...cloud[k],...local[k]};
   for(const p of Object.keys(local[k]||{})){
     if(!(local[k][p]>0)&&cloud[k]?.[p]>0)merged[k][p]=cloud[k][p];
     else if(local[k][p]>0&&cloud[k]?.[p]>0&&!same(local[k][p],cloud[k][p]))conflicts.add('目標');
   }
 }
 for(const k of ['weekStart','defaults','startPhoto','idealPhoto']){
   if(local[k]==null&&cloud[k]!=null)merged[k]=cloud[k];
   if(local[k]!=null&&cloud[k]!=null&&!same(local[k],cloud[k]))conflicts.add(k.endsWith('Photo')?'比較写真':'設定');
 }
 if(conflicts.size)throw Error([...conflicts].join('、')+'に異なる内容があります。両方を保持し、同期を中止しました');
 return merged;
}
async function checkpoint(local,cloud){
 await pendingLocal;
 await new Promise((resolve,reject)=>{
  const t=store.transaction('data','readwrite');
  t.objectStore('data').put({local,cloud,at:new Date().toISOString()},'beforeSync');
  t.oncomplete=resolve;t.onabort=t.onerror=()=>reject(Error('退避できないため中止しました'));
 });
}
async function downloadCheckpoint(key){
 const req=store.transaction('data').objectStore('data').get('beforeSync');
 req.onsuccess=()=>{
  const saved=req.result?.[key];
  if(!saved)return alert('退避データがありません');
  download('trelog-before-'+key+'.json',saved,'application/json');
 };
}
function stopAuto(){
 clearTimeout(cloudSyncTimer);autoReady=false;baseline='';
}
async function locateSnapshot(){
 const dir=await findFile('トレログ',null,'application/vnd.google-apps.folder');
 folder=dir?.id||null;
 return folder?await findFile('trelog.json',folder):null;
}
async function attachCloud(resume=null){
 stopAuto();remote=null;
 const about=await api('drive/v3/about?fields=user(permissionId)');
 if(!about.user?.permissionId||resume&&resume.owner!==about.user.permissionId)throw Error('接続先を確認してください');
 owner=about.user.permissionId;
 remote=await locateSnapshot();
 const cloud=remote?await api('drive/v3/files/'+remote.id+'?alt=media'):null;
 if(remote&&!validSnapshot(cloud))throw Error('Driveのデータ形式を確認してください');
 if(!token||checkExpiry())throw Object.assign(Error(expiredMessage),{expired:true});
 if(resume){
  // A reload is read-only. Restore autosave only after a previously completed
  // sync and an exact comparison with both snapshots. Never merge at startup.
  const incoming=cloud&&JSON.stringify(cloud);
  if(resume.synced&&incoming&&incoming===JSON.stringify(db)){
   baseline=incoming;autoReady=true;dirty=false;
   status('接続済み・同期済み　'+overview(db));return;
  }
  try{sessionStorage.removeItem(syncMarker)}catch{}
  status('接続済み・同期前　端末 '+overview(db)+' ／ Drive '+overview(cloud)+'　「今すぐ同期」で確認してください。');
  return;
 }
 finishWelcome();
 
 const msg='接続済み・同期前　端末 '+overview(db)+' ／ Drive '+overview(cloud);
 status(msg);
 if(tab!==5)alert(msg+'\n設定の「今すぐ同期」で内容を確認してください。');
}
function queueCloud(){
 dirty=true;
 if(checkExpiry()||waitingOnline||busy&&!autoReady)return;
 if(!token||!autoReady||welcomeConnecting){status(token?'端末に保存・「今すぐ同期」で確認してください':'未接続（端末内保存）');return}
 clearTimeout(cloudSyncTimer);cloudSyncTimer=setTimeout(()=>syncCloud(true),1500);
}
async function syncCloud(auto=false){
 if(busy||welcomeConnecting||(auto&&!autoReady)||checkExpiry())return;
 if(waitingOnline&&!auto){await restoreTabGrant();return}
 if(!token){status('Googleに接続してください');return}
 busy=true;clearTimeout(cloudSyncTimer);status('同期内容を確認中…');
 const session=token;
 try{
  await pendingLocal;
  const file=await locateSnapshot();
  const cloud=file?await api('drive/v3/files/'+file.id+'?alt=media'):null;
  if(session!==token)return;
  const original=JSON.stringify(db),incoming=cloud?JSON.stringify(cloud):'';
  if(!validSnapshot(db)||file&&!validSnapshot(cloud))throw Error('データ形式を確認してください');
  const unchanged=autoReady&&file&&remote?.id===file.id&&baseline===incoming;
  if(auto&&!unchanged)throw Error('Drive側の変更を検出しました。「今すぐ同期」で確認してください');
  const result=unchanged||!cloud?db:combine(db,cloud);
  const snap=JSON.stringify(result);
  if(!auto&&!unchanged&&original!==incoming){
    const msg='端末 '+overview(db)+'\nDrive '+overview(cloud)+'\n同期後 '+overview(result)+'\n\n両方の記録・写真・設定をまとめてこの端末とDriveに保存します。片方で削除した記録も戻る場合があります。続けますか？';
    if(!confirm(msg)){stopAuto();status('同期を中止しました。変更はありません');return}
    }
  if(!unchanged&&(snap!==incoming||snap!==original))await checkpoint(original,incoming);
  const current=await locateSnapshot();
  if(current?.id!==file?.id||current?.version!==file?.version)throw Error('同期中にDriveが更新されました。再確認してください');
  if(session!==token||JSON.stringify(db)!==original)throw Error('同期中に端末が変更されました。再確認してください');
  remote=file;
  if(!remote){
    if(!folder)folder=(await createFile('トレログ','application/vnd.google-apps.folder')).id;
    if(session!==token) return;
    // Drive multipart uploads use multipart/related with metadata first, then the file.
    const boundary='trelog-'+crypto.randomUUID();
    const part='--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n';
    const meta=JSON.stringify({name:'trelog.json',parents:[folder],mimeType:'application/json'});
    const body=new Blob([part,meta,'\r\n',part,snap,'\r\n--'+boundary+'--\r\n']);
    remote=await api('upload/drive/v3/files?uploadType=multipart&fields=id,version',{
      method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body
    });
  }else if(snap!==incoming){
    remote=await api('upload/drive/v3/files/'+file.id+'?uploadType=media&fields=id,version',{method:'PATCH',headers:{'Content-Type':'application/json'},body:snap});
  }
  if(session!==token)return;
  if(JSON.stringify(db)!==original)throw Error('新しい端末記録が未同期です。「今すぐ同期」で再確認してください');
  if(snap!==original){
    await installSnapshot(result);render();
  }
  baseline=snap;autoReady=true;dirty=JSON.stringify(db)!==snap;
  if(grantId)try{sessionStorage.setItem(syncMarker,grantId)}catch{}
  status('同期済み '+new Date().toLocaleTimeString()+'　'+overview(result));
  if(dirty)queueCloud();
 }catch(e){stopAuto();status('同期停止：'+e.message);if(!auto)alert('同期停止：'+e.message)}
 finally{busy=false}
}
async function disconnectCloud(){
 if(busy||welcomeConnecting){alert('処理が終わってから切断してください');return}
 const previous=token;
 forgetCloud();
 status('切断しました（端末データは維持）');
 if(previous&&!window.TorelogAndroid){
  try{
   await loadGIS();
   if(!token&&!welcomeConnecting)google.accounts.oauth2.revoke(previous,()=>{});
  }catch{
   if(!token)status('このタブでは切断しました。Google側の許可はアカウントの接続管理で確認してください。');
  }
 }
}
