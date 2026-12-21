const exerciseImages={"ダンベル|胸|ベンチプレス": "exercise/000.webp", "ダンベル|胸|インクラインプレス": "exercise/001.webp", "ダンベル|胸|フライ": "exercise/002.webp", "ダンベル|胸|プルオーバー": "exercise/003.webp", "ダンベル|背中|ワンハンドロー": "exercise/row.webp", "ダンベル|背中|ワンハンドロー(ワイド)": "exercise/row-wide.webp", "ダンベル|背中|ベントオーバーロー": "exercise/005.webp", "ダンベル|背中|チェストサポーテッドロー": "exercise/006.webp", "ダンベル|背中|プルオーバー": "exercise/007.webp", "ダンベル|肩|サイドレイズ": "exercise/008.webp", "ダンベル|肩|ショルダープレス": "exercise/009.webp", "ダンベル|肩|リアレイズ": "exercise/010.webp", "ダンベル|肩|フロントレイズ": "exercise/011.webp", "ダンベル|肩|シュラッグ": "exercise/012.webp", "ダンベル|脚|ゴブレットスクワット": "exercise/013.webp", "ダンベル|脚|ブルガリアンスクワット": "exercise/014.webp", "ダンベル|脚|ランジ": "exercise/015.webp", "ダンベル|脚|ルーマニアンデッドリフト": "exercise/016.webp", "ダンベル|脚|カーフレイズ": "exercise/017.webp", "ダンベル|腹筋|クランチ": "exercise/018.webp", "ダンベル|腹筋|サイドベント": "exercise/019.webp", "ダンベル|腹筋|ロシアンツイスト": "exercise/020.webp", "ダンベル|腕|カール": "exercise/021.webp", "ダンベル|腕|ハンマーカール": "exercise/022.webp", "ダンベル|腕|キックバック": "exercise/023.webp", "ダンベル|腕|トライセプスエクステンション": "exercise/024.webp", "バーベル|胸|ベンチプレス": "bench.png", "バーベル|胸|インクラインプレス": "exercise/026.webp", "バーベル|背中|ベントオーバーロー": "exercise/027.webp", "バーベル|背中|デッドリフト": "exercise/028.webp", "バーベル|背中|ペンドレイロー": "exercise/029.webp", "バーベル|肩|ミリタリープレス": "exercise/030.webp", "バーベル|肩|シュラッグ": "exercise/031.webp", "バーベル|肩|アップライトロー": "exercise/032.webp", "バーベル|脚|スクワット": "exercise/033.webp", "バーベル|脚|フロントスクワット": "exercise/034.webp", "バーベル|脚|ヒップスラスト": "exercise/035.webp", "バーベル|脚|ルーマニアンデッドリフト": "exercise/036.webp", "バーベル|腹筋|ロールアウト": "exercise/037.webp", "バーベル|腕|カール": "exercise/038.webp", "バーベル|腕|スカルクラッシャー": "exercise/039.webp", "マシン|胸|チェストプレス": "exercise/040.webp", "マシン|胸|ペックフライ": "exercise/041.webp", "マシン|胸|ケーブルクロスオーバー": "exercise/042.webp", "マシン|背中|ラットプルダウン": "exercise/043.webp", "マシン|背中|シーテッドロー": "exercise/044.webp", "マシン|背中|ハイロー": "exercise/045.webp", "マシン|背中|ストレートアームプルダウン": "exercise/046.webp", "マシン|肩|ショルダープレス": "exercise/047.webp", "マシン|肩|ケーブルサイドレイズ": "exercise/048.webp", "マシン|肩|リバースペックデック": "exercise/049.webp", "マシン|脚|レッグプレス": "exercise/050.webp", "マシン|脚|レッグカール": "exercise/051.webp", "マシン|脚|レッグエクステンション": "exercise/052.webp", "マシン|脚|ハックスクワット": "exercise/053.webp", "マシン|脚|カーフレイズ": "exercise/054.webp", "マシン|腹筋|クランチ": "exercise/055.webp", "マシン|腹筋|ロータリートルソー": "exercise/056.webp", "マシン|腕|アームカール": "exercise/057.webp", "マシン|腕|プレスダウン": "exercise/058.webp", "自重|胸|プッシュアップ": "exercise/059.webp", "自重|胸|ディップス": "exercise/060.webp", "自重|背中|懸垂": "exercise/061.webp", "自重|背中|斜め懸垂": "exercise/062.webp", "自重|背中|バックエクステンション": "exercise/063.webp", "自重|肩|パイクプッシュアップ": "exercise/064.webp", "自重|肩|逆立ち腕立て": "exercise/065.webp", "自重|脚|スクワット": "exercise/066.webp", "自重|脚|ランジ": "exercise/067.webp", "自重|脚|ヒップリフト": "exercise/068.webp", "自重|脚|カーフレイズ": "exercise/069.webp", "自重|腹筋|クランチ": "exercise/070.webp", "自重|腹筋|レッグレイズ": "exercise/071.webp", "自重|腹筋|プランク": "exercise/072.webp", "自重|腹筋|アブローラー": "exercise/073.webp", "自重|腕|ナロープッシュアップ": "exercise/074.webp", "自重|腕|チンアップ": "exercise/075.webp", "自重|腕|ベンチディップス": "exercise/076.webp", "その他|胸|チューブプレス": "exercise/077.webp", "その他|背中|チューブロー": "exercise/078.webp", "その他|肩|チューブレイズ": "exercise/079.webp", "その他|脚|チューブスクワット": "exercise/080.webp", "その他|腹筋|チューブクランチ": "exercise/081.webp", "その他|腕|チューブカール": "exercise/082.webp", "ダンベル|胸|デクラインプレス": "exercise/083.webp", "バーベル|胸|デクラインプレス": "exercise/084.webp"};
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const parts=['胸','背中','肩','脚','腹筋','腕'], kinds=['ダンベル','バーベル','マシン','自重','その他'], places=['自宅','ジム','屋外','その他'];
const master=[['ベンチプレス,インクラインプレス,デクラインプレス,フライ,プルオーバー','ワンハンドロー,ワンハンドロー(ワイド),ベントオーバーロー,チェストサポーテッドロー,プルオーバー','サイドレイズ,ショルダープレス,リアレイズ,フロントレイズ,シュラッグ','ゴブレットスクワット,ブルガリアンスクワット,ランジ,ルーマニアンデッドリフト,カーフレイズ','クランチ,サイドベント,ロシアンツイスト','カール,ハンマーカール,キックバック,トライセプスエクステンション'],['チェストプレス,ペックフライ,ケーブルクロスオーバー','ラットプルダウン,シーテッドロー,ハイロー,ストレートアームプルダウン','ショルダープレス,ケーブルサイドレイズ,リバースペックデック','レッグプレス,レッグカール,レッグエクステンション,ハックスクワット,カーフレイズ','クランチ,ロータリートルソー','アームカール,プレスダウン'],['プッシュアップ,ディップス','懸垂,斜め懸垂,バックエクステンション','パイクプッシュアップ,逆立ち腕立て','スクワット,ランジ,ヒップリフト,カーフレイズ','クランチ,レッグレイズ,プランク,アブローラー','ナロープッシュアップ,チンアップ,ベンチディップス'],['ベンチプレス,インクラインプレス,デクラインプレス','ベントオーバーロー,デッドリフト,ペンドレイロー','ミリタリープレス,シュラッグ,アップライトロー','スクワット,フロントスクワット,ヒップスラスト,ルーマニアンデッドリフト','ロールアウト','カール,スカルクラッシャー'],['チューブプレス','チューブロー','チューブレイズ','チューブスクワット','チューブクランチ','チューブカール']];
master.splice(1,0,master.splice(3,1)[0]);
const exercises={'キックボクシング':'スパーリング,ミット打ち,サンドバッグ,シャドー,パンチ連打,キック連打','ボクシング':'スパーリング,ミット打ち,サンドバッグ,シャドー','HIIT':'バーピー,ジャンプスクワット,マウンテンクライマー,タバタ式','縄跳び':'通常跳び,二重跳び','ヨガ':'ハタヨガ,パワーヨガ,ホットヨガ','ピラティス':'マット,マシン','ストレッチ':'全身,上半身,下半身','ダンス':'エアロビクス,ZUMBA','その他':'自由入力'};const cardio='ウォーキング,ランニング,ジョギング,トレッドミル,サイクリング,エアロバイク,クロストレーナー,ステアクライマー,水泳,ローイング,踏み台昇降,その他'.split(',');
let db;try{db=JSON.parse(localStorage.trelog||'{}')}catch{db={}};db.records??=[];db.goals??={};db.templates??=[];db.body??=[];db.photos??=[];let tab=0,edit=null,rows=[],watch=null,points=[],gps=0;const save=()=>{persistLocal();queueCloud()};const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);const opt=(a,v)=>a.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');const field=(l,id,v='',type='number')=>`<label>${l}</label><input id="${id}" type="${type}" value="${esc(v)}" ${type==='number'?'min="0" step="any"':''}>`;const select=(l,id,a,v)=>`<label>${l}</label><select id="${id}">${opt(a,v)}</select>`;const val=id=>$(id)?.value||'';const num=id=>Number(val(id));const tabs=['ホーム','筋トレ','エクササイズ','有酸素運動','体型比較','設定'];const tabIcons=["<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", "<path d=\"m6 18 12-12M4 14l6 6M14 4l6 6M2 16l6 6M16 2l6 6\"/>", "<path d=\"M2 12h5l3-8 4 16 3-8h5\"/>", "<ellipse cx=\"8\" cy=\"7\" rx=\"3\" ry=\"5\" transform=\"rotate(-20 8 7)\"/><ellipse cx=\"16\" cy=\"17\" rx=\"3\" ry=\"5\" transform=\"rotate(-20 16 17)\"/>", "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m3 17 6-5 4 4 3-3 5 5\"/>", "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>"];function tabIcon(i){return `<svg viewBox="0 0 24 24" aria-hidden="true">${tabIcons[i]}</svg>`}function go(t){heatReturn=false;if(watch!==null){navigator.geolocation.clearWatch(watch);watch=null}const changed=tab!==t;tab=t;edit=null;render();if(changed)window.scrollTo({top:0,behavior:'instant'})};
const tabStrip=$('nav'), tabBar=$('tabBar'), leftArrow=$('tabLeft'), rightArrow=$('tabRight');
function updateArrows(){
  const remaining=tabStrip.scrollWidth-tabStrip.clientWidth-tabStrip.scrollLeft;
  leftArrow.disabled=tabStrip.scrollLeft<=0.5;
  rightArrow.disabled=remaining<=0.5;
}
function layoutTabs(){
  // Compare the full row with the bar before reserving space for arrows.
  const width=Array.from(tabStrip.children).reduce((sum,item)=>sum+item.offsetWidth,0);
  leftArrow.hidden=rightArrow.hidden=width<=tabBar.clientWidth;
  updateArrows();
}
function scrollTabs(direction){
  const step=Math.max(tabStrip.firstElementChild.offsetWidth,tabStrip.clientWidth*0.75);
  tabStrip.scrollBy({left:direction*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
leftArrow.onclick=()=>scrollTabs(-1);
rightArrow.onclick=()=>scrollTabs(1);
tabStrip.addEventListener('scroll',updateArrows,{passive:true});
new ResizeObserver(layoutTabs).observe(tabBar);

// Page swipes are independent of the scrollable tab strip, graphs and form controls.
const swipeSurface=$('main');
let pageSwipe=null;
function swipeExcluded(target){
 if(!target || target.closest('input,select,textarea,label,[contenteditable],.stackScroll,dialog,canvas,[data-no-page-swipe]'))return true;
 for(let el=target;el&&el!==swipeSurface;el=el.parentElement){
  if(el.scrollWidth>el.clientWidth+2 && /auto|scroll/.test(getComputedStyle(el).overflowX))return true;
 }
 return false;
}
swipeSurface.addEventListener('touchstart',e=>{
 pageSwipe=null;
 if(e.touches.length!==1||swipeExcluded(e.target)||watch!==null)return;
 const t=e.touches[0];
 pageSwipe={id:t.identifier,x:t.clientX,y:t.clientY,tab,axis:null};
},{passive:true});
swipeSurface.addEventListener('touchmove',e=>{
 const g=pageSwipe;
 if(!g)return;
 if(e.touches.length!==1||g.tab!==tab){pageSwipe=null;return}
 const t=e.touches[0];
 if(t.identifier!==g.id){pageSwipe=null;return}
 const dx=Math.abs(t.clientX-g.x),dy=Math.abs(t.clientY-g.y);
 if(!g.axis&&Math.max(dx,dy)>=12){
  if(dy>=dx/1.35){pageSwipe=null;return}
  g.axis='x';
 }
 if(g.axis==='x'&&e.cancelable)e.preventDefault();
},{passive:false});
swipeSurface.addEventListener('touchend',e=>{
 const g=pageSwipe;pageSwipe=null;
 if(!g||e.touches.length||g.tab!==tab||g.axis!=='x')return;
 const t=Array.from(e.changedTouches).find(t=>t.identifier===g.id);
 if(!t)return;
 const dx=t.clientX-g.x,dy=t.clientY-g.y;
 if(Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.5)return;
 if(e.cancelable)e.preventDefault();
 const next=tab+(dx<0?1:-1);
 if(next<0||next>=tabs.length)return;
 go(next);
},{passive:false});
swipeSurface.addEventListener('touchcancel',()=>{pageSwipe=null},{passive:true});

function render(){ const nav=$('nav');const oldScroll=nav.scrollLeft;nav.innerHTML=tabs.map((x,i)=>`<button type="button" class="${tab===i?'active':''}" aria-current="${tab===i?'page':'false'}" onclick="go(${i})">${tabIcon(i)}<span>${x}</span></button>`).join('');layoutTabs();nav.scrollLeft=oldScroll;const active=nav.children[tab];if(active){const a=active.getBoundingClientRect(),b=nav.getBoundingClientRect();if(a.left<b.left)nav.scrollLeft+=a.left-b.left;else if(a.right>b.right)nav.scrollLeft+=a.right-b.right;}updateArrows();if(tab===0)return home();if(tab===4)return photoPage();if(tab===5)return settings();form()}
let strengthSelection=null, retainedForms={};
function lastRecord(name=val('name')){return db.records.filter(r=>r.type===tab&&(tab===3||r.kind===val('kind'))&&(tab!==1||r.part===val('part'))&&r.name===name).slice().reverse().sort((a,b)=>b.date.localeCompare(a.date))[0]}
function initialStrengthRows(){const last=lastRecord();return [{w:val('kind')==='自重'?null:last?.sets?.[0]?.w??null,n:defaults(1).sets?.[0]?.n??10}]}
function resetStrengthRows(){rows=initialStrengthRows();drawSets()}
function form(){let r=edit||{...defaults(tab),...(tab===1?strengthSelection:retainedForms[tab])}, k=r.kind||kinds[0],p=r.part||parts[0];$('main').innerHTML=`<h2 class="trainingEntryTitle">${tabs[tab]}入力</h2><section class="trainingEntry">${edit&&!edit.id?'<p class="copyNotice" role="status">複製した内容を新規記録します</p>':''}${field('日付','date',r.date||today(),'date')}${select('場所','place',places,r.place)}${tab===1?select('種別','kind',kinds,k)+select('部位','part',parts,p):tab===2?select('エクササイズ','kind',Object.keys(exercises),r.kind):''}<div id="menus"></div><div id="details"></div>${field('メモ','note',r.note,'text')}<button class="primary" onclick="commit()">✓ ${edit&&!edit.id?'新規記録する':'記録する'}</button></section><section class="trainingActual"><div class="actualBanner"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18m6 4h2m3 0h2m-7 3h2"/></svg><h2>${tabs[tab]}実績</h2></div>${calendarMarkup(tab)}</section>`;drawCalendar(tab);if($('kind'))$('kind').onchange=()=>{menus();if(tab===1)resetStrengthRows()};if($('part'))$('part').onchange=()=>{menus();if(tab===1)resetStrengthRows()};menus(r.name);if(tab===1){rows=edit&&r.sets?.length?r.sets.map(x=>({...x})):initialStrengthRows();drawSets()}if(tab===2){$('details').innerHTML=field('運動秒数 / セット','work',r.work??180)+field('休憩秒数','rest',r.rest??60)+field('セット数','rounds',r.rounds??3)+'<button onclick="startTimer()">タイマー開始</button><h2 id="clock"></h2><button onclick="stopTimer()">停止</button>'}if(tab===3){$('details').innerHTML=field('時間（分）','minutes',r.minutes??30)+field('距離（km）','distance',r.distance??'')+field('速度（km/h）','speed',r.speed??'')+field('傾斜（%）','incline',r.incline??'')+field('心拍数','heart',r.heart??'')+'<button onclick="gpsStart()">GPS開始</button> <button onclick="gpsStop()">GPS終了</button><p id="gps"></p>';for(let id of ['minutes','distance','speed'])$(id).onchange=()=>{if(id==='speed'&&num('minutes')>0)$('distance').value=(num('speed')*num('minutes')/60).toFixed(3);else if(num('minutes')>0&&val('distance'))$('speed').value=(num('distance')*60/num('minutes')).toFixed(2)}}}
function menus(chosen){let a=tab===1?master[kinds.indexOf(val('kind'))][parts.indexOf(val('part'))].split(','):tab===2?exercises[val('kind')].split(','):cardio;let prev=db.records.filter(r=>r.type===tab&&(tab===3||r.kind===val('kind'))&&(tab!==1||r.part===val('part')));let recent=[...new Set(prev.slice().reverse().map(r=>r.name))].slice(0,5), freq=[...new Set(prev.map(r=>r.name))].sort((a,b)=>prev.filter(r=>r.name===b).length-prev.filter(r=>r.name===a).length).slice(0,5);a=[...new Set([...recent,...freq,...a,...prev.map(r=>r.name),...(chosen?[chosen]:[]),'＋自由入力'])];$('menus').innerHTML=select('メニュー（最近・頻出を優先）','name',a,chosen)+`<input id="custom" placeholder="独自メニュー名" hidden><div id="preview"></div>`;$('name').onchange=()=>{preview();if(tab===1)resetStrengthRows()};preview()}
function rowCue(name){
 if(val('kind')!=='ダンベル'||val('part')!=='背中')return '';
 if(name==='ワンハンドロー')return '（僧帽筋下部）<br>手の甲を外に向け、脇を締めて肘を腰へ引く';
 if(name==='ワンハンドロー(ワイド)')return '（僧帽筋中部）<br>手の甲を前に向け、肘を横に開いて引く';
 return '';
}
function preview(){let name=val('name');$('custom').hidden=name!=='＋自由入力';let r=lastRecord();$('preview').innerHTML=(tab===1?`<section><b>${esc(name)}</b><p>対象部位：${esc(val('part'))}${rowCue(name)}</p>${exerciseImages[[val('kind'),val('part'),name].join('|')]?`<img src="${exerciseImages[[val('kind'),val('part'),name].join('|')]}" alt="${esc(name)}の模式図" style="max-height:220px;object-fit:contain"><small>模式図（フォームの詳細は専門資料を参照）</small>`:'<small>独自メニューの画像は未登録</small>'}</section>`:'')+(r?`<small>前回：${esc(r.date)}${tab===1?'':' '+esc(summary(r))}</small>`:'')}

function drawSets(){$('details').innerHTML=`<div class="setGrid setHead ${val('kind')==='自重'?'bodyweight':''}"><small>セット</small>${val('kind')==='自重'?'':'<small>重量（kg）</small>'}<small>回数</small><span></span></div>`+rows.map((s,i)=>`<div class="setGrid ${val('kind')==='自重'?'bodyweight':''}"><small>${i+1}</small>${val('kind')==='自重'?'':`<input type="number" min="0" step="any" value="${s.w??''}" onfocus="this.dataset.old=this.value;this.value=''" oninput="rows[${i}].w=this.value===''?null:Number(this.value)" onblur="if(this.value===''){this.value=this.dataset.old||'';rows[${i}].w=this.value===''?null:Number(this.value)}">`}<input type="number" min="1" value="${s.n??''}" onfocus="this.dataset.old=this.value;this.value=''" oninput="rows[${i}].n=this.value===''?null:Number(this.value)" onblur="if(this.value===''){this.value=this.dataset.old||'';rows[${i}].n=this.value===''?null:Number(this.value)}"><button type="button" class="deleteSet" aria-label="セット${i+1}を削除" title="セット削除" onclick="rows.splice(${i},1);drawSets()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6"/></svg></button></div>`).join('')+'<div class="setActions"><button type="button" class="addSetAction" onclick="rows.push({...rows.at(-1)||{w:null,n:defaults(1).sets?.[0]?.n??10}});drawSets()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>セット追加</button></div>'}
function commit(){let name=val('name')==='＋自由入力'?val('custom').trim():val('name');if(!name||!val('date'))return alert('日付とメニューを入力してください');let r={id:edit?.id||crypto.randomUUID(),type:tab,date:val('date'),place:val('place'),kind:val('kind'),part:val('part'),name,note:val('note')};if(tab===1){if(!rows.length||rows.some(s=>(r.kind!=='自重'&&(s.w==null||!Number.isFinite(s.w)||s.w<0))||s.n<=0||!Number.isInteger(s.n)))return alert('重量・回数を確認してください');r.sets=rows.map(x=>r.kind==='自重'?{n:x.n}:{w:x.w??0,n:x.n})}if(tab===2){Object.assign(r,{work:num('work'),rest:num('rest'),rounds:num('rounds')});if(r.work<=0||r.rest<0||r.rounds<1||!Number.isInteger(r.rounds))return alert('時間・セット数を確認してください')}if(tab===3){for(let k of ['minutes','distance','speed','incline','heart'])r[k]=num(k);if(r.minutes<=0||r.distance<0||r.speed<0)return alert('時間・距離を確認してください')}db.records=db.records.filter(x=>x.id!==r.id);db.records.push(r);save();if(tab===1){strengthSelection={date:r.date,place:r.place,kind:r.kind,part:r.part,name:r.name,note:''};setCalendarDate(1,r.date)}else{retainedForms[tab]={...r};delete retainedForms[tab].id;for(const k of tab===2?['work','rest','rounds']:['minutes','distance','speed','incline','heart'])retainedForms[tab][k]=val(k);setCalendarDate(tab,r.date)}edit=null;render();alert('記録しました')}
function summary(r){return r.type===1?r.sets.map(s=>r.kind==='自重'?`${s.n}回`:`${s.w}kg×${s.n}`).join(' / '):r.type===2?`${r.work}秒 × ${r.rounds}セット`: `${r.minutes}分 / ${r.distance}km`};const colors={'胸':'#d98983','背中':'#79a9cf','肩':'#d5ad68','脚':'#83b49a','腹筋':'#b49ad1','腕':'#83bfc0'};
const reps=r=>(r.sets||[]).reduce((n,s)=>n+Number(s.n),0);const volume=r=>(r.sets||[]).reduce((n,s)=>n+Number(s.w??0)*Number(s.n),0);const fmt=n=>Number(n).toLocaleString('ja-JP',{maximumFractionDigits:2});
const trashIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6"/></svg>';
const editIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14z"/></svg>';
const copyIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
function strengthTable(r){
 const body=r.kind==='自重';
 return `<table class="recordSets"><thead><tr><th scope="col">セット</th>${body?'':'<th scope="col">重量（kg）</th>'}<th scope="col">回数</th></tr></thead><tbody>${(r.sets||[]).map((s,i)=>`<tr><td>${i+1}</td>${body?'':`<td>${esc(s.w??'—')}</td>`}<td>${esc(s.n??'—')}</td></tr>`).join('')}</tbody></table>`
}
function strengthVisual(r){
 const src=exerciseImages[[r.kind,r.part,r.name].join('|')];
 const table=strengthTable(r);
 if(!src)return table;
 return `<div class="recordVisual withThumbnail">${table}<button type="button" class="recordThumbnail" data-no-page-swipe aria-label="${esc(r.name)}の画像を拡大" title="画像を拡大" data-name="${esc(r.name)}" onclick="showExerciseImage(this)"><img src="${esc(src)}" alt="" loading="lazy" decoding="async" onerror="this.closest('.recordVisual').classList.remove('withThumbnail');this.closest('button').remove()"></button></div>`;
}
function showExerciseImage(button){
 const src=button.querySelector('img')?.getAttribute('src');
 if(!src)return;
 const dialog=$('exerciseImageDialog'),image=$('exerciseImageFull'),name=button.dataset.name;
 $('exerciseImageTitle').textContent=name;
 image.alt=name+'の模式図';
 image.src=src;
 dialog.showModal();
}
function history(a){
 return a.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(r=>`<article class="record" style="--part:${colors[r.part]||'#555'}"><div class="recordHeader"><div class="recordIdentity"><div class="recordtitle"><b>${esc(r.name)}</b></div><small>${r.type===1?`<span class="partlabel">${esc(r.part)}</span> / `:''}${esc(r.kind||tabs[r.type])} / ${esc(r.place)}</small></div><div class="recordActions"><button type="button" class="iconAction" aria-label="編集" data-id="${esc(r.id)}" onclick="editRecord(this.dataset.id)">${editIcon}</button><button type="button" class="iconAction" aria-label="複製" title="複製して新規記録" data-id="${esc(r.id)}" onclick="copyRecord(this.dataset.id)">${copyIcon}</button><button type="button" class="iconAction" aria-label="削除" data-id="${esc(r.id)}" onclick="removeRecord(this.dataset.id)">${trashIcon}</button></div></div>${r.type===1?strengthVisual(r)+`<small class="recordTotal">${r.kind==='自重'?`合計 ${fmt(reps(r))} 回`:`ボリューム ${fmt(volume(r))} kg`}</small>`:`<p>${esc(summary(r))}</p>`}${r.note?`<p class="muted recordNote">${esc(r.note)}</p>`:''}</article>`).join('')||'<p class="muted">記録なし</p>'
}
const dateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function bounds(mode,anchor=today()){let d=new Date(anchor+'T00:00:00'),a=new Date(d),b=new Date(d);if(mode==='週'){a.setDate(d.getDate()-(d.getDay()-weekStart()+7)%7);b=new Date(a);b.setDate(a.getDate()+6)}if(mode==='月'){a=new Date(d.getFullYear(),d.getMonth(),1);b=new Date(d.getFullYear(),d.getMonth()+1,0)}if(mode==='年'){a=new Date(d.getFullYear(),0,1);b=new Date(d.getFullYear(),11,31)}return [dateKey(a),dateKey(b)]}
function inPeriod(a,mode,anchor){let [lo,hi]=bounds(mode,anchor);return a.filter(r=>r.date>=lo&&r.date<=hi)}
const weekdays=['日','月','火','水','木','金','土'];const weekStart=()=>Number(db.weekStart??1);let dashDate=today();
function anchorInput(id,mode,date){if(mode==='年'){let y=Number(date.slice(0,4)),years=Array.from({length:101},(_,i)=>String(y-50+i));return select('基準年',id,years,String(y))}return field(mode==='月'?'基準月':mode==='週'?'基準日（週内）':'基準日',id,mode==='月'?date.slice(0,7):date,mode==='月'?'month':'date')}
function normalizeAnchor(v,mode,old){if(!v)return old;if(mode==='年')return v+'-01-01';if(mode==='月')return v+'-01';return v}
function editRecord(id){edit=db.records.find(r=>r.id===id);if(!edit)return;tab=edit.type;setCalendarDate(tab,edit.date);render();window.scrollTo({top:0,behavior:'auto'})}function copyRecord(id){
 const source=db.records.find(r=>r.id===id);
 if(!source||![1,2,3].includes(source.type))return;
 if(watch!==null){navigator.geolocation.clearWatch(watch);watch=null}
 const {id:originalId,...draft}=source;
 edit={...draft,date:today(),...(Array.isArray(draft.sets)?{sets:draft.sets.map(set=>({...set}))}:{})};
 tab=edit.type;
 setCalendarDate(tab,edit.date);
 render();
 window.scrollTo({top:0,behavior:'instant'});
}
function removeRecord(id){if(confirm('削除しますか？')){db.records=db.records.filter(r=>r.id!==id);save();render()}}
// Each calendar has an independent selected month and day.
const calendarState=Object.fromEntries([0,1,2,3].map(t=>[t,{month:today().slice(0,7),day:today()}]));
function setCalendarDate(t,date){calendarState[t]={month:date.slice(0,7),day:date}}
function calendarMarkup(t){return `<div class="calhead"><button type="button" aria-label="前の月" onclick="moveMonth(${t},-1)">‹</button><h3 id="monthTitle"></h3><button type="button" aria-label="次の月" onclick="moveMonth(${t},1)">›</button></div><div id="calendar"></div>${t===0?'<div class="legend"><span>● 筋トレ</span><span>● エクササイズ</span><span>● 有酸素</span></div>':`<div class="legend"><span class="typeLegend legendT${t}">● ${tabs[t]}実施日</span></div>`}<div id="dayDetails"></div>`}
function moveMonth(t,n){let d=new Date(calendarState[t].month+'-01T00:00:00');d.setMonth(d.getMonth()+n);let month=dateKey(d).slice(0,7);setCalendarDate(t,month===today().slice(0,7)?today():month+'-01');drawCalendar(t)}
function pickDay(t,d){setCalendarDate(t,d);drawCalendar(t)}
function drawCalendar(t){
 let {month,day}=calendarState[t], d=new Date(month+'-01T00:00:00'),offset=(d.getDay()-weekStart()+7)%7,last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),a=db.records.filter(r=>t===0||r.type===t);
 $('monthTitle').textContent=`${d.getFullYear()}年 ${d.getMonth()+1}月`;
 $('calendar').innerHTML='<div class="calgrid">'+Array.from({length:7},(_,i)=>weekdays[(i+weekStart())%7]).map(x=>`<small class="${x==='土'?'sat':x==='日'?'sun':''}">${x}</small>`).join('')+'<i></i>'.repeat(offset)+Array.from({length:last},(_,i)=>{let key=month+'-'+String(i+1).padStart(2,'0'),types=[...new Set(a.filter(r=>r.date===key).map(r=>r.type))];return `<button class="day ${key===day?'chosen':''} ${key===today()?'today':''}" aria-label="${key}${types.length?' 記録あり':''}" aria-pressed="${key===day}" onclick="pickDay(${t},'${key}')">${i+1}<span class="dots">${types.map(t=>`<i class="dot t${t}"></i>`).join('')}</span></button>`}).join('')+'</div>';
 $('dayDetails').innerHTML=`<h3>${esc(day)} の実績</h3>${history(a.filter(r=>r.date===day))}`
}
// Dashboard preferences remain device-local, separate from the training records.
const DASH_PREF_KEY='trelog.dashboard.v109';
const DASH_TYPES=['ウエイト','自重','エクササイズ','有酸素運動'];
// Exercise records store seconds per active set and exclude intervals from active time.
const exerciseMinutes=r=>Number(r.work)>0&&Number(r.rounds)>0?Number(r.work)*Number(r.rounds)/60:0;
const cardioMinutes=r=>Number(r.minutes)||0;
const DASH_METRICS={
 'ウエイト':{unit:'kg',value:volume,hint:'ウエイト：重量 × 回数',matches:r=>r.type===1&&r.kind!=='自重'},
 '自重':{unit:'回',value:reps,hint:'自重：合計回数',matches:r=>r.type===1&&r.kind==='自重'},
 'エクササイズ':{unit:'分',value:exerciseMinutes,hint:'運動時間 = 運動秒数 × セット数 ÷ 60（休憩を除く）',matches:r=>r.type===2,isTime:true},
 '有酸素運動':{unit:'分',value:cardioMinutes,hint:'運動時間：記録した時間（分）の合計',matches:r=>r.type===3,isTime:true}
};
function getDashPrefs(){try{let p=JSON.parse(localStorage.getItem(DASH_PREF_KEY)||'{}');return {mode:['年','月','週','日'].includes(p.mode)?p.mode:'週',type:DASH_TYPES.includes(p.type)?p.type:'ウエイト',hidden:p.hidden&&typeof p.hidden==='object'?p.hidden:{}}}catch{return {mode:'週',type:'ウエイト',hidden:{}}}}
let dashPrefs=getDashPrefs(),dashMode=dashPrefs.mode,dashType=dashPrefs.type;
function saveDashPrefs(){dashPrefs.mode=dashMode;dashPrefs.type=dashType;try{localStorage.setItem(DASH_PREF_KEY,JSON.stringify(dashPrefs))}catch{}}
let graphDistance=0,graphSyncing=false,graphSyncFrame=0;
let heatMode='ウエイト',heatAnchor=null,heatReturn=false;
const heatStops=[[0,120,125,133],[20,65,151,255],[35,72,223,68],[60,255,224,55],[75,255,132,37],[100,255,90,83]];
function heatColor(p){
 const v=Math.min(100,Math.max(0,p||0)),i=Math.max(1,heatStops.findIndex(s=>s[0]>=v)),a=heatStops[i-1],b=heatStops[i];
 return a.slice(1).map((c,j)=>Math.round(c+(b[j+1]-c)*(v-a[0])/(b[0]-a[0])));
}
function heatData(lo,hi){
 const m=DASH_METRICS[heatMode],goals=heatMode==='自重'?db.repGoals:db.volumeGoals;
 const totals=new Map(parts.map(p=>[p,0]));
 for(const r of db.records)if(m.matches(r)&&r.date>=lo&&r.date<=hi&&totals.has(r.part))totals.set(r.part,totals.get(r.part)+(m.value(r)||0));
 return parts.map(p=>{
  const value=totals.get(p),goal=Number(goals?.[p])||0,pct=goal>0?Math.floor(value*100/goal+1e-8):null;
  return {p,value,goal,pct,color:heatColor(pct),unit:m.unit};
 });
}
function heatMove(step){
 const d=new Date((heatAnchor||today())+'T12:00:00');d.setDate(d.getDate()+step*7);
 const next=dateKey(d);heatAnchor=bounds('週',next)[0]===bounds('週')[0]?null:next;drawHeat();
}
function openHeatGoals(){
 go(5);heatReturn=true;
 const section=$(heatMode==='自重'?'repTarget':'weightTarget');
 section.classList.add('heatTarget');section.scrollIntoView({block:'start'});
}
function finishGoals(){save();if(heatReturn)go(0);else alert('保存しました')}
function heatDetail(r){
 const dialog=$('heatDialog');
 dialog.innerHTML='<button onclick="this.parentNode.close()" aria-label="閉じる">×</button><h3>'+r.p+' ・ '+heatMode+'</h3><p>実績 '+fmt(r.value)+r.unit+'</p><p>週間目標 '+(r.goal?fmt(r.goal)+r.unit:'未設定')+'</p><strong>'+(r.goal?(r.pct>=100?'目標達成　'+fmt(r.pct)+'%':'残り '+fmt(r.goal-r.value)+r.unit):'目標を設定してください')+'</strong><button class="primary" onclick="this.parentNode.close();openHeatGoals()">目標設定</button>';
 dialog.showModal();
}
function drawHeat(){
 const [lo,hi]=bounds('週',heatAnchor||today()),data=heatData(lo,hi);
 const label=s=>{let d=new Date(s+'T12:00:00');return (d.getMonth()+1)+'/'+d.getDate()+'('+weekdays[d.getDay()]+')'};
 $('weeklyHeat').innerHTML=`<div class="heatTitle"><h2>週間トレーニング達成度</h2><button onclick="openHeatGoals()">⚙ 目標設定</button></div>
 <div class="heatWeek"><button aria-label="前週" onclick="heatMove(-1)">‹</button><button aria-label="今週に戻る" onclick="heatAnchor=null;drawHeat()">${lo.slice(0,4)!==today().slice(0,4)?lo.slice(0,4)+'/':''}${label(lo)} 〜 ${label(hi)}</button><button aria-label="翌週" onclick="heatMove(1)">›</button></div>
 <div class="heatTabs">${['ウエイト','自重'].map(t=>`<button aria-pressed="${t===heatMode}" onclick="heatMode='${t}';drawHeat()">${t}</button>`).join('')}</div>
 <canvas width="734" height="680" id="heatFigure" aria-label="部位ごとの週間達成度。下の一覧からも詳細を表示できます"></canvas>
 <div class="heatScale">0%<i></i>100%</div>
 ${[0,1,2,5,4,3].map(i=>{const r=data[i];return `<button class="heatRow" data-idx="${i}"><i style="background:rgb(${r.color})"></i><span>${r.p}</span><b>${r.pct===null?'―':fmt(r.pct)+'%'}</b><small>（${fmt(r.value)}${r.unit} / ${r.goal?fmt(r.goal)+r.unit:'未設定'}）</small></button>`}).join('')}
 <dialog id="heatDialog"></dialog>`;
 $('weeklyHeat').querySelectorAll('.heatRow').forEach(b=>b.onclick=()=>heatDetail(data[b.dataset.idx]));
 paintHeat($('heatFigure'),data);
}
// The two views share one texture. Its six base colors identify muscles independently of the current goals.
let heatTexture;
function paintHeat(canvas,data){
 const image=heatTexture??=new Image();
 const paint=()=>{
  if(!canvas.isConnected)return;
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  ctx.drawImage(image,0,0,w,h);
  const frame=ctx.getImageData(0,0,w,h),pixels=frame.data,hit=new Uint8Array(w*h);
  for(let k=0;k<h*w;k++){
   const j=k*4,r=pixels[j],g=pixels[j+1],b=pixels[j+2],max=Math.max(r,g,b),low=Math.min(r,g,b),diff=max-low;
   if(diff<9||diff<max*.12)continue;
   const x=k%w,y=Math.floor(k/w);
   const idx=y>345?3:x>154&&x<235&&y>181?4:g>r*1.09?5:g-b>diff*.6&&y<190?2:x<365?0:1;
   const region=data[idx],shade=region.pct===null&&((x+y)%18)<6?.5:1;
   hit[k]=idx+1;
   for(let c=0;c<3;c++)pixels[j+c]=(low*.48+(max-low*.48)*region.color[c]/255)*shade;
  }
  ctx.putImageData(frame,0,0);
  canvas.onclick=e=>{
   const box=canvas.getBoundingClientRect(),x=Math.floor((e.clientX-box.left)*w/box.width),y=Math.floor((e.clientY-box.top)*h/box.height);
   let i=hit[y*w+x];for(let d=1;!i&&d<=14;d++)i=hit[y*w+x+d]||hit[y*w+x-d]||hit[(y+d)*w+x]||hit[(y-d)*w+x];if(i)heatDetail(data[i-1]);
  };
 };
 if(image.naturalWidth)paint();else{image.onload=paint;image.onerror=()=>{canvas.hidden=true;image.removeAttribute('src');heatTexture=null};if(!image.src)image.src='heat.webp'}
}

function home(){$('main').innerHTML=`<section id="weeklyHeat"></section><section class="volumeSection"><h3 class="sectionTitle">ボリュームサマリ</h3><div class="volumeSwitch" role="group" aria-label="運動種別">${DASH_TYPES.map(x=>`<button type="button" aria-pressed="${x===dashType}" class="${x===dashType?'selected':''}" onclick="changeDashType('${x}')">${x}</button>`).join('')}</div><div class="periodFields"><div>${select('集計期間','dashMode',['年','月','週','日'],dashMode)}</div><div id="dashAnchor"></div></div><small id="volumeRange"></small><div id="volumes"></div><small id="volumeHint">${esc(DASH_METRICS[dashType].hint)}</small></section><section><h3>自己ベスト・成長</h3><select id="chartPick" onchange="chart()">${opt([...new Set(db.records.filter(r=>r.type===1).map(r=>r.kind+' / '+r.name))])}</select><div id="chart"></div></section><section><h3 class="sectionTitle">カレンダー</h3>${calendarMarkup(0)}</section>`;drawHeat();drawDashAnchor();$('dashMode').onchange=()=>{dashMode=val('dashMode');saveDashPrefs();graphDistance=0;drawDashAnchor();drawVolume()};drawVolume();chart();drawCalendar(0)}
function changeDashType(t){if(!DASH_TYPES.includes(t)||t===dashType)return;dashType=t;saveDashPrefs();const buttons=document.querySelectorAll('.volumeSwitch button');buttons.forEach(b=>{const active=b.textContent===t;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))});drawVolume();const hint=$('volumeHint');if(hint)hint.textContent=DASH_METRICS[t].hint}
function drawDashAnchor(){$('dashAnchor').innerHTML=anchorInput('dashDate',dashMode,dashDate);$('dashDate').onchange=()=>{dashDate=normalizeAnchor(val('dashDate'),dashMode,dashDate);graphDistance=0;drawVolume()}}
function graphPeriods(mode,anchor,count=90){
 const [start]=bounds(mode,anchor);
 const first=new Date(start+'T00:00:00');
 return Array.from({length:count},(_,i)=>{
  const delta=i-count+1,d=new Date(first);
  if(mode==='年')d.setFullYear(d.getFullYear()+delta);
  else if(mode==='月')d.setMonth(d.getMonth()+delta);
  else d.setDate(d.getDate()+delta*(mode==='週'?7:1));
  const [lo,hi]=bounds(mode,dateKey(d));
  return {lo,hi,label:mode==='年'?lo.slice(0,4):mode==='月'?lo.slice(2,7).replace('-','/'):`${d.getMonth()+1}/${d.getDate()}`};
 });
}
const menuPalette=['#ea994e','#6c9cc8','#85b97c','#b09aca','#cf8289','#d7bf71','#6bb6b3','#af9c83','#8792d0','#c096bb','#8bb0a2','#a5b4c4'];
function graphColor(name){let hash=0;for(const ch of name)hash=(Math.imul(hash,31)+ch.charCodeAt(0))|0;return menuPalette[(hash>>>0)%menuPalette.length]}
function menuColors(names){
 const used=new Set();
 return names.map(name=>{let c=graphColor(name);if(used.has(c))c=menuPalette.find(x=>!used.has(x))||c;used.add(c);return c})
}
function hiddenSeries(group){const h=dashPrefs.hidden[`${dashType}|${group}`];return Array.isArray(h)?h:[]}
function toggleSeries(group,key,checked){const h=new Set(hiddenSeries(group));checked?h.delete(key):h.add(key);dashPrefs.hidden[`${dashType}|${group}`]=[...h];saveDashPrefs();drawVolume()}
function stackModel(periods,records,series,keyOf,valueOf){
 const values=periods.map(()=>Object.create(null));
 const index=new Map(periods.map((p,i)=>[p.lo,i]));
 for(const r of records){
  if(r.date<periods[0].lo||r.date>periods.at(-1).hi)continue;
  const i=index.get(bounds(dashMode,r.date)[0]),key=keyOf(r),v=valueOf(r);
  if(i!==undefined&&Number.isFinite(v)&&v>=0)values[i][key]=(values[i][key]||0)+v;
 }
 return periods.map((p,i)=>({ ...p,values:series.map(name=>values[i][name]||0)}))
}
function niceMax(max){
 if(max<=4)return 4;const raw=max/4,power=10**Math.floor(Math.log10(raw)),ratio=raw/power;
 return (ratio<=1?1:ratio<=2?2:ratio<=2.5?2.5:ratio<=5?5:10)*power*4;
}
function axisNumber(n){return n>=1000000?`${fmt(n/1000000)}M`:n>=10000?`${fmt(n/1000)}k`:fmt(n)}
function graphCard(group,title,series,seriesColors,periods,records,keyOf){
 const metric=DASH_METRICS[dashType],unit=metric.unit,valueOf=metric.value,hidden=new Set(hiddenSeries(group)),data=stackModel(periods,records,series,keyOf,valueOf);
 const total=d=>d.values.reduce((a,v,i)=>a+(hidden.has(series[i])?0:v),0);
 const max=niceMax(Math.max(...data.map(total)));
 const period=periods.at(-1),dayCount=Math.round((new Date(period.hi)-new Date(period.lo))/86400000)+1;
 const goal=metric.isTime||group==='全体'?0:Number((dashType==='自重'?db.repGoals:db.volumeGoals)?.[group]||0)*dayCount/7;
 const goalInfo=goal>0&&hidden.size===0?`<div class="goalSummary">最新の期間：${fmt(total(data.at(-1)))} / 目標 ${fmt(goal)} ${unit}</div>`:'';

 return `<div class="stackCard" data-group="${esc(group)}"><div class="stackHeading"><h3>${esc(title)}</h3><small>${unit}</small></div><div class="stackLayout"><div class="stackAxis">${[1,.75,.5,.25,0].map(f=>`<span>${axisNumber(max*f)}</span>`).join('')}</div><div class="stackScroll" tabindex="0" aria-label="${esc(title)}のグラフ（横スクロール）"><div class="stackTrack">${data.map((d,i)=>{
  const sum=total(d),desc=d.values.map((v,j)=>hidden.has(series[j])||!v?'':`${series[j]} ${fmt(v)} ${unit}`).filter(Boolean).join(' / ');
  return `<div class="stackCol"><button class="stackBarSlot" type="button" data-group="${esc(group)}" data-period="${i}" aria-label="${esc(d.lo+'〜'+d.hi+' 合計 '+fmt(sum)+' '+unit+(desc?' '+desc:''))}" title="${esc(d.lo+'〜'+d.hi+' 合計 '+fmt(sum)+' '+unit)}"><span class="stackTotal" style="bottom:${sum/max*100}%">${sum?axisNumber(sum):''}</span><span class="stackBar" style="height:${sum/max*100}%">${d.values.map((v,j)=>hidden.has(series[j])||!v?'':`<span style="height:${sum?v/sum*100:0}%;background:${seriesColors[j]}"></span>`).join('')}</span></button><small class="stackX">${esc(d.label)}</small></div>`
 }).join('')}</div></div></div><div class="graphNav"><button type="button" class="graphOlder" aria-label="過去の期間">‹ 過去</button><small>横スクロール</small><button type="button" class="graphNewer" aria-label="新しい期間">最新 ›</button></div><div class="graphDetail" aria-live="polite"></div>${series.length?`<div class="stackLegend">${series.map((name,i)=>`<label><input type="checkbox" data-series="${esc(name)}" ${hidden.has(name)?'':'checked'}><i style="background:${seriesColors[i]}"></i><span>${esc(name)}</span></label>`).join('')}</div>`:'<p class="muted noSeries">記録されたメニューはありません</p>'}${goalInfo}</div>`
}
function bindGraphs(){
 const cards=[...document.querySelectorAll('.stackCard')],scrollers=cards.map(c=>c.querySelector('.stackScroll'));
 const start=Math.max(0,graphDistance);
 for(const c of cards){
  const scroll=c.querySelector('.stackScroll'),old=c.querySelector('.graphOlder'),next=c.querySelector('.graphNewer');
  const max=()=>Math.max(0,scroll.scrollWidth-scroll.clientWidth);
  const nav=()=>{old.disabled=scroll.scrollLeft<=1;next.disabled=max()-scroll.scrollLeft<=1};
  scroll.scrollLeft=Math.max(0,max()-start);nav();
  scroll.addEventListener('scroll',()=>{
   nav();if(graphSyncing)return;graphDistance=max()-scroll.scrollLeft;graphSyncing=true;
   for(const other of scrollers)if(other!==scroll)other.scrollLeft=Math.max(0,other.scrollWidth-other.clientWidth-graphDistance);
   cancelAnimationFrame(graphSyncFrame);graphSyncFrame=requestAnimationFrame(()=>{graphSyncing=false});
  },{passive:true});
  old.onclick=()=>scroll.scrollBy({left:-Math.max(1,scroll.clientWidth*.85),behavior:'smooth'});
  next.onclick=()=>scroll.scrollBy({left:Math.max(1,scroll.clientWidth*.85),behavior:'smooth'});
  c.querySelectorAll('input[data-series]').forEach(el=>el.onchange=()=>toggleSeries(c.dataset.group,el.dataset.series,el.checked));
  c.querySelectorAll('.stackBarSlot').forEach(el=>el.onclick=()=>{c.querySelector('.graphDetail').textContent=el.getAttribute('aria-label')});
 }
}
function drawVolume(){
 const periods=graphPeriods(dashMode,dashDate),metric=DASH_METRICS[dashType];
 const allRecords=db.records.filter(metric.matches);
 const records=allRecords.filter(r=>r.date>=periods[0].lo&&r.date<=periods.at(-1).hi);
 const menuNames=a=>[...new Set(a.map(r=>r.name))].sort((x,y)=>x.localeCompare(y,'ja'));
 $('volumeRange').textContent=`${periods[0].lo} 〜 ${periods.at(-1).hi}（90${{年:'年',月:'か月',週:'週',日:'日'}[dashMode]}）`;
 if(metric.isTime){
  const names=menuNames(allRecords);
  $('volumes').innerHTML=graphCard('全体','合計運動時間',names,menuColors(names),periods,records,r=>r.name);
 }else{
  const all=graphCard('全体','全体',parts,parts.map(p=>colors[p]),periods,records,r=>r.part);
  $('volumes').innerHTML=all+'<h3 class="sectionTitle breakdownHeading">部位別</h3>'+parts.map(p=>{
   const partRecords=records.filter(r=>r.part===p),names=menuNames(allRecords.filter(r=>r.part===p));
   return graphCard(p,p,names,menuColors(names),periods,partRecords,r=>r.name)
  }).join('');
 }
 bindGraphs()
}
function chart(){let a=db.records.filter(r=>r.type===1&&r.kind+' / '+r.name===val('chartPick')).sort((a,b)=>a.date.localeCompare(b.date));if(!a.length){$('chart').innerHTML='<p class="muted">記録なし</p>';return}let body=a[0].kind==='自重',unit=body?'回':'kg',v=a.map(r=>Math.max(...r.sets.map(s=>body?s.n:s.w??0))),max=Math.max(...v,1);$('chart').innerHTML=`<h2>${Math.max(...v)} ${unit}</h2><svg viewBox="0 0 300 110" width="100%"><polyline fill="none" stroke="#ff8426" stroke-width="3" points="${v.map((x,i)=>`${10+i*280/Math.max(1,v.length-1)},${100-x/max*90}`).join(' ')}"/>${v.map((x,i)=>`<circle fill="#ff8426" cx="${10+i*280/Math.max(1,v.length-1)}" cy="${100-x/max*90}" r="3"/>`).join('')}</svg>${a.map((r,i)=>`<small>${r.date}: ${v[i]}${unit} </small>`).join('')}`}

let timer;function stopTimer(){clearInterval(timer);if($('clock'))$('clock').textContent='停止'}function startTimer(){stopTimer();let w=num('work'),r=num('rest'),n=num('rounds');if(w<=0||r<0||n<1)return;let start=Date.now();timer=setInterval(()=>{let elapsed=Math.floor((Date.now()-start)/1000),cycle=w+r,i=Math.floor(elapsed/cycle),pos=elapsed%cycle;if(elapsed>=w*n+r*(n-1)){stopTimer();if($('clock'))$('clock').textContent='完了';navigator.vibrate?.(300);return}if($('clock'))$('clock').textContent=`${i+1}/${n} ${pos<w?'運動':'休憩'} ${Math.ceil(pos<w?w-pos:cycle-pos)}秒`;},200)}
function gpsStart(){if(!navigator.geolocation)return alert('GPS非対応');if(watch!==null)return;points=[];gps=0;let start=Date.now();watch=navigator.geolocation.watchPosition(p=>{let c=p.coords;if(c.accuracy>50)return;let last=points.at(-1);if(last){let rad=Math.PI/180,a=Math.sin((c.latitude-last.latitude)*rad/2)**2+Math.cos(last.latitude*rad)*Math.cos(c.latitude*rad)*Math.sin((c.longitude-last.longitude)*rad/2)**2;gps+=6371*2*Math.asin(Math.min(1,Math.sqrt(a)))}points.push(c);$('distance').value=gps.toFixed(3);$('minutes').value=((Date.now()-start)/60000).toFixed(2);$('speed').value=(gps*60/Math.max(.01,num('minutes'))).toFixed(2);$('gps').textContent='GPS測定中'},e=>alert(e.message),{enableHighAccuracy:true})}function gpsStop(){if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;$('gps').textContent='測定終了'}
function defaults(t){return db.defaults?.[t]||{}}
function defaultFields(){let a=defaults(1),b=defaults(2),c=defaults(3);return `<section><h3>週の開始曜日</h3>${select('曜日','weekStart',weekdays,weekdays[weekStart()])}<h3>筋トレ初期値</h3>${select('場所','d1place',places,a.place)}${select('種別','d1kind',kinds,a.kind)}${select('部位','d1part',parts,a.part)}${field('回数','d1reps',a.sets?.[0]?.n??10)}<h3>エクササイズ初期値</h3>${select('場所','d2place',places,b.place)}${select('種類','d2kind',Object.keys(exercises),b.kind)}${field('運動秒数','d2work',b.work??180)}${field('休憩秒数','d2rest',b.rest??60)}${field('セット数','d2rounds',b.rounds??3)}<h3>有酸素運動初期値</h3>${select('場所','d3place',places,c.place)}${select('メニュー','d3name',cardio,c.name)}${field('時間 分','d3minutes',c.minutes??30)}${field('距離 km（任意）','d3distance',c.distance??'')}${field('速度 km/h（任意）','d3speed',c.speed??'')}${field('傾斜 %','d3incline',c.incline??'')}${field('心拍数（任意）','d3heart',c.heart??'')}<button class="primary" onclick="saveDefaults()">初期値・曜日を保存</button></section>`}
function saveDefaults(){let n=1,r=num('d1reps'),q=num('d2rounds');if(![n,r,q].every(x=>Number.isInteger(x)&&x>0&&x<=1000)||num('d2work')<=0||num('d2rest')<0||num('d3minutes')<=0||['d3distance','d3speed','d3incline','d3heart'].some(k=>num(k)<0))return alert('初期値を確認してください');strengthSelection=null;retainedForms={};db.weekStart=weekdays.indexOf(val('weekStart'));db.defaults={1:{place:val('d1place'),kind:val('d1kind'),part:val('d1part'),sets:Array.from({length:n},()=>val('d1kind')==='自重'?{n:r}:{w:null,n:r})},2:{place:val('d2place'),kind:val('d2kind'),work:num('d2work'),rest:num('d2rest'),rounds:q},3:{place:val('d3place'),name:val('d3name'),minutes:num('d3minutes'),distance:val('d3distance'),speed:val('d3speed'),incline:val('d3incline'),heart:val('d3heart')}};save();alert('保存しました')}
function settings(){$('main').innerHTML=`<h2>設定・身体記録</h2><small>Ver.1.0.16</small>${defaultFields()}<section id="weightTarget"><h3>週間ボリューム目標（kg）</h3><small>未設定は0。日・月の目標は日数換算。</small>${parts.map(p=>field(p,p,db.volumeGoals?.[p]||0)).join('')}<button class="primary" onclick="db.volumeGoals={};parts.forEach(p=>db.volumeGoals[p]=Math.max(0,num(p)));finishGoals()">目標保存</button></section><section id="repTarget"><h3>自重の週間回数目標（回）</h3>${parts.map(p=>field(p,'rep'+p,db.repGoals?.[p]||0)).join('')}<button class="primary" onclick="db.repGoals={};parts.forEach(p=>db.repGoals[p]=Math.max(0,num('rep'+p)));finishGoals()">回数目標保存</button></section><section><h3>体重・体脂肪率</h3>${field('日付','bd',today(),'date')}${field('体重 kg','bw')}${field('体脂肪率 %','bf')}<button onclick="if(num('bw')>0){db.body.push({date:val('bd'),weight:num('bw'),fat:val('bf')});save();settings()}">記録</button>${db.body.map(b=>`<p>${esc(b.date)}　${b.weight}kg　${esc(b.fat)}%</p>`).join('')}</section>${cloudPanel()}<section><h3>バックアップ</h3><button onclick="download('trelog.json',JSON.stringify(db),'application/json')">JSON出力</button> <button onclick="csv()">CSV出力</button><label>JSON復元（この端末のみ上書き）</label><input type="file" accept=".json" onchange="restore(this)"><p>直前の退避データを保存</p><button onclick="downloadCheckpoint('local')">端末の退避JSON</button> <button onclick="downloadCheckpoint('cloud')">Driveの退避JSON</button><p>Health Connectは未実装です。</p></section>`;}let photoIndex=null;
function photoPage(){let photos=db.photos||[], ordered=photos.map((p,i)=>({...p,i})).sort((a,b)=>b.date.localeCompare(a.date)||b.i-a.i), current=ordered.find(p=>p.i===photoIndex)||ordered[0];let image=p=>p?.src?`<img class="compareImg" src="${esc(p.src)}" alt="体型写真">`:'<div class="compareEmpty">写真未登録</div>';let panel=(label,p,key)=>`<div class="compareCol"><b>${label}</b>${image(p)}<small>${esc(p?.date||'')}</small><label class="photoButton">${key==='current'?'写真追加':p?'写真変更':'写真登録'}<input type="file" accept="image/*" onchange="storePhoto(this,'${key}')"></label></div>`;$('main').innerHTML=`<h2>体型比較</h2><section><h3>スタート体型と現在</h3><div class="compareGrid">${panel('スタート',db.startPhoto,'start')}${panel('現在',current,'current')}</div></section><section><h3>現在と理想の体型</h3><p class="photoHint">目標となる画像があれば登録して下さい</p><div class="compareGrid">${panel('現在',current,'current')}${panel('理想',db.idealPhoto,'ideal')}</div></section><section><label>現在の写真の撮影日</label><input type="date" id="photoDate" value="${today()}"><label>比較する記録</label><select onchange="photoIndex=Number(this.value);photoPage()">${ordered.length?ordered.map(p=>`<option value="${p.i}" ${p.i===current?.i?'selected':''}>${esc(p.date)}${p.i===ordered[0].i?'（最新）':''}</option>`).join(''):'<option>未登録</option>'}</select><small>写真は端末内に保存されます。JSONバックアップに含まれます。</small></section><section><h3>体型写真の実績</h3>${ordered.map(p=>`<div class="row photoHistory"><img src="${esc(p.src)}" alt="体型写真"><div><b>${esc(p.date)}</b><br><button onclick="photoIndex=${p.i};photoPage()">比較</button> <button onclick="deletePhoto(${p.i})">削除</button></div></div>`).join('')||'<small>写真を追加してください。</small>'}</section>`}
function storePhoto(el,key){let f=el.files[0];if(!f)return;let date=key==='current'?val('photoDate')||today():today();el.value='';let url=URL.createObjectURL(f),im=new Image();im.onerror=()=>{URL.revokeObjectURL(url);alert('写真を読み込めません')};im.onload=()=>{URL.revokeObjectURL(url);openCrop(im,key,date)};im.src=url}
function openCrop(im,key,date){let dialog=document.createElement('dialog');dialog.className='cropDialog';dialog.innerHTML=`<h3>写真のトリミング</h3><small>枠内で移動・ピンチ操作して調整してください（3:5）</small><canvas width="600" height="1000" aria-label="トリミングプレビュー"></canvas><label>拡大率 <span class="zoomText">100%</span></label><input class="zoom" type="range" min="1" max="5" step="0.01" value="1"><div class="row"><button class="reset">リセット</button><button class="cancel">キャンセル</button></div><button class="primary confirm">この範囲で保存</button>`;document.body.append(dialog);let c=dialog.querySelector('canvas'),ctx=c.getContext('2d'),slider=dialog.querySelector('.zoom'),base=Math.max(600/im.width,1000/im.height),z=1,x=300,y=500,pts=new Map();function draw(){let w=im.width*base*z,h=im.height*base*z;x=Math.max(600-w/2,Math.min(w/2,x));y=Math.max(1000-h/2,Math.min(h/2,y));ctx.clearRect(0,0,600,1000);ctx.drawImage(im,x-w/2,y-h/2,w,h);slider.value=z;dialog.querySelector('.zoomText').textContent=Math.round(z*100)+'%'}function zoom(n,ax=300,ay=500){n=Math.max(1,Math.min(5,n));x=ax+(x-ax)*n/z;y=ay+(y-ay)*n/z;z=n;draw()}function pos(e){let r=c.getBoundingClientRect();return {x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*1000/r.height}}c.onpointerdown=e=>{if(pts.size>=2)return;c.setPointerCapture(e.pointerId);pts.set(e.pointerId,pos(e))};c.onpointermove=e=>{if(!pts.has(e.pointerId))return;let old=pts.get(e.pointerId),p=pos(e);if(pts.size===1){x+=p.x-old.x;y+=p.y-old.y;pts.set(e.pointerId,p);draw()}else{let q=[...pts.entries()].find(([id])=>id!==e.pointerId)[1],d=Math.hypot(old.x-q.x,old.y-q.y),nd=Math.hypot(p.x-q.x,p.y-q.y);if(d>0){x+=(p.x-old.x)/2;y+=(p.y-old.y)/2;zoom(z*nd/d,(p.x+q.x)/2,(p.y+q.y)/2)}pts.set(e.pointerId,p)}};c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>pts.delete(e.pointerId);slider.oninput=()=>zoom(Number(slider.value));dialog.querySelector('.reset').onclick=()=>{z=1;x=300;y=500;draw()};dialog.querySelector('.cancel').onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();dialog.querySelector('.confirm').onclick=()=>{let p={date,src:c.toDataURL('image/jpeg',.75)},old=JSON.stringify(db),oldIndex=photoIndex;if(key==='current'){db.photos.push(p);photoIndex=db.photos.length-1}else db[key==='start'?'startPhoto':'idealPhoto']=p;try{save()}catch{db=JSON.parse(old);photoIndex=oldIndex;return}dialog.close();photoPage()};dialog.showModal();draw()}
function deletePhoto(i){if(!confirm('この写真を削除しますか？'))return;let old=db.photos.slice();db.photos.splice(i,1);try{save()}catch{db.photos=old;return}photoIndex=null;photoPage()}
function download(name,data,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}function csv(){let q=x=>'"'+String(x??'').replace(/"/g,'""')+'"';download('trelog.csv','\ufeff'+[['日付','分類','場所','種別','部位','種目','実績','メモ','ウエイトボリューム(kg)','自重回数'],...db.records.map(r=>[r.date,tabs[r.type],r.place,r.kind,r.part,r.name,summary(r),r.note,r.type===1&&r.kind!=='自重'?volume(r):'',r.type===1&&r.kind==='自重'?reps(r):''])].map(a=>a.map(q).join(',')).join('\r\n'),'text/csv')}async function restore(el){
 if(!el.files.length)return;
 if(busy||welcomeConnecting||token){el.value='';return alert('同期を終了し、Google Driveを切断してから復元してください')}
 try{
  const x=JSON.parse(await el.files[0].text());
  if(!validSnapshot(x))throw Error('バックアップ形式が不正です');
  const original=JSON.stringify(db);
  if(!confirm('現在 '+overview(db)+'\n復元元 '+overview(x)+'\nこの端末のデータを退避し、選択した内容に置き換えます。Driveには送信しません。'))return;
  await checkpoint(original,'');
  if(token||busy||welcomeConnecting||JSON.stringify(db)!==original)throw Error('状態が変わりました。やり直してください');
  stopAuto();db=x;persistLocal();await pendingLocal;render();
  alert('端末に復元しました。'+overview(x));
 }catch(e){alert('復元を完了できませんでした。'+e.message)}
 finally{el.value=''}
}boot();if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(console.warn);
