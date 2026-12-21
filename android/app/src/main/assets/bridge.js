(() => {
  if(window!==top || location.href!=='https://nuts-nakagawa.github.io/torelog/' || !window.TorelogAndroid)return;
  const send=(type,data={})=>TorelogAndroid.postMessage(JSON.stringify({type,...data}));
  function latest(records,limit){
    return records.reduce((last,r)=>[1,2,3].includes(r.type)&&/^\d{4}-\d\d-\d\d$/.test(r.date)&&r.date<=limit&&r.date>last?r.date:last,'');
  }
  let backup=null,offset=0;
  function report(){send('record',{date:latest(db.records,today())})}
  function showPrefs(){
    if(document.getElementById('androidNotice'))return;
    const panel=document.createElement('section');
    panel.id='androidNotice';
    panel.innerHTML=`<small>Android 2.0 β · この端末のみ</small><h3>運動リマインダー</h3>
    <form><fieldset disabled style="padding:0;border:0;margin:0">
    <label style="font-size:16px;color:white"><input type="checkbox" style="width:auto;accent-color:#ff8426"> 通知を受け取る</label>
    <label>記録がない日数（1〜365日）<input type="number" min="1" max="365" required></label>
    <label>通知時刻の目安<input type="time" required></label>
    <p><small>最後の筋トレ・エクササイズ・有酸素運動から指定日数後に1回通知。記録がない場合は有効にした日から数えます。端末の省電力設定で遅れることがあります。</small></p>
    <button class="primary">通知設定を保存</button></fieldset></form>
    <p role="status"></p><button hidden>Androidの通知設定を開く</button>`;
    document.getElementById('main').append(panel);
    const [enabled,days,time]=panel.querySelectorAll('input');
    panel.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      send('settings',{enabled:enabled.checked,days:Number(days.value),time:time.value});
    };
    panel.lastElementChild.onclick=()=>send('permissions');
    send('state');
  }
  TorelogAndroid.onmessage=async e=>{
    const {type,value}=JSON.parse(e.data);
    if(type==='state'){
      const panel=document.getElementById('androidNotice');
      if(!panel)return;
      const s=JSON.parse(value),[on,days,time]=panel.querySelectorAll('input');
      on.checked=s.enabled;days.value=s.days;time.value=s.time;
      panel.querySelector('fieldset').disabled=false;
      panel.lastElementChild.hidden=!s.enabled||s.allowed;
      panel.querySelector('p[role]').textContent=!s.enabled?'通知オフ':s.allowed?'通知オン・'+s.days+'日後の'+s.time+'頃':'Android側で通知を許可してください';
    }else if(type==='auth'){
      try{
        if(!value)throw Error('Google連携が完了しませんでした。キャンセルまたはAndroidクライアントの設定を確認してください。');
        clearTimeout(cloudSyncTimer);remote=null;baseline='';token=value;
        await attachCloud();
        if(token&&baseline===JSON.stringify(db))finishWelcome();
      }catch(err){token='';status(err.message)}finally{welcomeBusy(false)}
    }else if(type==='next'&&backup!==null){
      let end=Math.min(offset+32768,backup.length);
      if(end<backup.length&&/[\uD800-\uDBFF]/.test(backup[end-1]))end--;
      send('part',{chunk:backup.slice(offset,end),end:end===backup.length});offset=end;
    }else if(['cancel','saved','error'].includes(type)){
      backup=null;
      if(type==='error')alert(value);
      if(type==='saved')alert('保存しました');
    }
  };
  document.addEventListener('DOMContentLoaded',()=>{
    const original=persistLocal,originalSettings=settings;
    persistLocal=function(){const date=latest(db.records,today());original();pendingLocal.then(()=>send('record',{date}),()=>{})};
    settings=function(){originalSettings();showPrefs()};
    connectCloud=function(){
      if(welcomeConnecting||busy)return;
      welcomeBusy(true);status('Google認証を開始しています…');send('authorize');
    };
    download=function(name,data){
      if(backup!==null)return;
      backup=data;offset=0;send('export',{csv:name==='trelog.csv'});
    };
    // Read the existing local snapshot only after the PWA has finished booting.
    const loaded=()=>{if(document.querySelector('#main > *')){report();return true}return false};
    if(!loaded()){
      const observer=new MutationObserver(()=>{if(loaded())observer.disconnect()});
      observer.observe(document.getElementById('main'),{childList:true});
    }
    if(tab===5)showPrefs();
    document.addEventListener('visibilitychange',()=>{
      if(!document.hidden){if(document.getElementById('androidNotice'))send('state');if(document.querySelector('#main > *'))report()}
    });
  });
})();
