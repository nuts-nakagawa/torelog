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
async function boot(){try{store=await openStore();let x=await readLocal();if(x)db=JSON.parse(x);else {persistLocal();await pendingLocal;} }catch(e){alert('端末データベースを開けません。保存できない可能性があります。')}render();showWelcome()} 
function cloudPanel(){return `<section><h3>Google Drive 同期</h3><small id="cloudStatus" role="status" style="display:block;margin:8px 0 14px">${esc(lastSyncMessage)}</small><button onclick="connectCloud()">Googleに接続</button> <button onclick="syncCloud()">今すぐ同期</button> <button onclick="disconnectCloud()">切断</button><p>接続後に「今すぐ同期」を押してください。端末とDriveの記録や体型写真をまとめます。同期後は接続中の変更を自動保存します。</p><div class="policyLinks"><a href="privacy.html" target="_blank" rel="noopener">プライバシーポリシー</a><a href="terms.html" target="_blank" rel="noopener">利用規約</a></div></section>`}
let gisLoading;
function loadGIS(){if(gisLoading)return gisLoading;gisLoading=new Promise((resolve,reject)=>{if(window.google?.accounts?.oauth2)return resolve();let s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=resolve;s.onerror=reject;document.head.append(s)}).catch(e=>{gisLoading=null;throw e});return gisLoading}
async function api(path,opts={}){let r=await fetch('https://www.googleapis.com/'+path,{...opts,headers:{Authorization:'Bearer '+token,...opts.headers}});if(!r.ok){if(r.status===401){token='';status('再接続してください')}throw Error('Google API '+r.status)}return r.status===204?null:r.json()}
async function findFile(name,parent,mime){let q=`trashed = false and name = '${name}'`+(parent?` and '${parent}' in parents`:'')+(mime?` and mimeType = '${mime}'`:'');let x=await api('drive/v3/files?'+new URLSearchParams({q,fields:'files(id,name,version),nextPageToken',pageSize:'100'}));if(x.nextPageToken||x.files.length>1)throw Error('同名ファイルが複数あります');return x.files[0]}
async function createFile(name,mime,parent){return api('drive/v3/files?fields=id,version',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,mimeType:mime,...(parent?{parents:[parent]}:{})})})}
let welcomeConnecting=false;
function showWelcome(){if(localStorage.getItem('trelog.welcome.v102'))return;const d=document.getElementById('welcome');d.showModal();loadGIS().catch(()=>status('Google認証を読み込めません。端末内保存で開始できます。'));}
function finishWelcome(){localStorage.setItem('trelog.welcome.v102','1');const d=document.getElementById('welcome');if(d.open)d.close();}
function welcomeBusy(value){welcomeConnecting=value;document.getElementById('welcomeConnect').disabled=value;document.getElementById('welcomeSkip').disabled=value;}
async function connectCloud(){if(welcomeConnecting||busy)return;stopAuto();welcomeBusy(true);status('Google認証を開始しています…');try{let id=config();await loadGIS();google.accounts.oauth2.initTokenClient({client_id:id,scope:'https://www.googleapis.com/auth/drive.file',error_callback:e=>{welcomeBusy(false);status('認証を完了できませんでした：'+e.type)},callback:async r=>{try{if(r.error){status(r.error);return}token=r.access_token;await attachCloud();if(token&&baseline===JSON.stringify(db)){finishWelcome();}}catch(e){token='';status(e.message)}finally{welcomeBusy(false)}}}).requestAccessToken({prompt:'select_account'})}catch(e){welcomeBusy(false);status('Google接続失敗：'+e.message)}}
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
async function attachCloud(){
 stopAuto();remote=null;
 const about=await api('drive/v3/about?fields=user(permissionId)');
 owner=about.user.permissionId;
 remote=await locateSnapshot();
 const cloud=remote?await api('drive/v3/files/'+remote.id+'?alt=media'):null;
 if(remote&&!validSnapshot(cloud))throw Error('Driveのデータ形式を確認してください');
 finishWelcome();
 
 const msg='接続済み・同期前　端末 '+overview(db)+' ／ Drive '+overview(cloud);
 status(msg);
 if(tab!==5)alert(msg+'\n設定の「今すぐ同期」で内容を確認してください。');
}
function queueCloud(){
 dirty=true;
 if(!token||!autoReady||welcomeConnecting){status(token?'端末に保存・「今すぐ同期」で確認してください':'未接続（端末内保存）');return}
 clearTimeout(cloudSyncTimer);cloudSyncTimer=setTimeout(()=>syncCloud(true),1500);
}
async function syncCloud(auto=false){
 if(!token){status('Googleに接続してください');return}
 if(busy||welcomeConnecting||(auto&&!autoReady))return;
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
  status('同期済み '+new Date().toLocaleTimeString()+'　'+overview(result));
  if(dirty)queueCloud();
 }catch(e){stopAuto();status('同期停止：'+e.message);if(!auto)alert('同期停止：'+e.message)}
 finally{busy=false}
}
function disconnectCloud(){
 if(busy||welcomeConnecting){alert('処理が終わってから切断してください');return}stopAuto();if(token&&window.google?.accounts?.oauth2)google.accounts.oauth2.revoke(token,()=>{});token='';remote=null;folder=null;owner='';status('切断しました（端末データは維持）')
}
