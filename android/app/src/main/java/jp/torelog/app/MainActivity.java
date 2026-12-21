package jp.torelog.app;

import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import androidx.webkit.*;
import com.google.android.gms.auth.api.identity.*;
import com.google.android.gms.common.api.Scope;
import org.json.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.time.*;
import java.util.Collections;

public class MainActivity extends Activity {
    static final String ORIGIN="https://nuts-nakagawa.github.io", URL=ORIGIN+"/torelog/";
    static final int AUTH=7, FILE=8, EXPORT=9, GPS=10, NOTIFY=11;
    private WebView web;
    private JavaScriptReplyProxy auth,download,permission;
    private ValueCallback<Uri[]> file;
    private GeolocationPermissions.Callback location;
    private String locationOrigin;
    private OutputStream out;
    private boolean trusted(){return web!=null&&URL.equals(web.getUrl());}
    private boolean granted(String p){return checkSelfPermission(p)==PackageManager.PERMISSION_GRANTED;}
    private void reply(JavaScriptReplyProxy proxy,String type,String value){
        if(proxy==null||!trusted())return;
        try{proxy.postMessage(new JSONObject().put("type",type).put("value",value).toString());}catch(JSONException ignored){}
    }
    @Override protected void onCreate(Bundle b){
        super.onCreate(b);
        if(!WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER) ||
           !WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)){
            TextView t=new TextView(this);t.setText("Android System WebView と Chrome を更新してください。");setContentView(t);return;
        }
        Reminder.channel(this);
        web=new WebView(this);
        web.setOnApplyWindowInsetsListener((view,insets)->{
            view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());return insets;});
        setContentView(web);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return !URL.equals(r.getUrl().toString());}
            @Override public void onReceivedError(WebView v,WebResourceRequest r,android.webkit.WebResourceError e){
                if(r.isForMainFrame()&&!isFinishing())new AlertDialog.Builder(MainActivity.this)
                    .setMessage("読み込めませんでした。通信状態を確認してください。")
                    .setPositiveButton("再試行",(d,i)->v.loadUrl(URL)).setNegativeButton("閉じる",(d,i)->finish()).show();
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> cb,FileChooserParams params){
                if(!trusted()||file!=null)return false;
                file=cb;
                Intent pick=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                for(String accept:params.getAcceptTypes())if(accept.startsWith("image"))pick.setType("image/*");
                startActivityForResult(pick,FILE);return true;
            }
            @Override public void onGeolocationPermissionsShowPrompt(String origin,GeolocationPermissions.Callback cb){
                if(!trusted()||!ORIGIN.equals(origin)||location!=null){cb.invoke(origin,false,false);return;}
                if(granted(Manifest.permission.ACCESS_COARSE_LOCATION)){cb.invoke(origin,true,false);return;}
                location=cb;locationOrigin=origin;
                requestPermissions(new String[]{Manifest.permission.ACCESS_COARSE_LOCATION,Manifest.permission.ACCESS_FINE_LOCATION},GPS);
            }
        });
        WebViewCompat.addWebMessageListener(web,"TorelogAndroid",Collections.singleton(ORIGIN),
            (v,message,origin,main,proxy)->{
                if(!main||!trusted()||!ORIGIN.equals(origin.toString()))return;
                try{handle(new JSONObject(message.getData()),proxy);}
                catch(Exception e){closeExport();reply(proxy,"error","操作を完了できませんでした");}
            });
        try(InputStream in=getAssets().open("bridge.js");ScannerReader reader=new ScannerReader(in)){
            WebViewCompat.addDocumentStartJavaScript(web,reader.text(),Collections.singleton(ORIGIN));
        }catch(IOException e){throw new IllegalStateException(e);}
        web.loadUrl(URL);
    }
    static class ScannerReader implements AutoCloseable {
        private final java.util.Scanner scanner;
        ScannerReader(InputStream in){scanner=new java.util.Scanner(in,"UTF-8").useDelimiter("\\A");}
        String text(){return scanner.next();}
        public void close(){scanner.close();}
    }
    private void state(JavaScriptReplyProxy proxy)throws JSONException{
        SharedPreferences p=Reminder.prefs(this);
        reply(proxy,"state",new JSONObject().put("enabled",p.getBoolean("enabled",false)).put("allowed",Reminder.allowed(this))
            .put("days",p.getInt("days",3)).put("time",p.getString("time","19:00")).toString());
    }
    private void handle(JSONObject msg,JavaScriptReplyProxy proxy)throws Exception{
        SharedPreferences p=Reminder.prefs(this);
        switch(msg.getString("type")){
            case "state": state(proxy);break;
            case "record":
                String date=msg.getString("date");
                if(date.isEmpty()||date.length()==10&&!LocalDate.parse(date).isAfter(LocalDate.now()))Reminder.record(this,date);
                break;
            case "settings":
                int days=msg.getInt("days");String time=msg.getString("time");boolean on=msg.getBoolean("enabled");
                if(days<1||days>365||time.length()!=5)throw new IllegalArgumentException();
                LocalTime.parse(time);
                SharedPreferences.Editor edit=p.edit();
                if(!p.getBoolean("enabled",false))edit.putString("start",LocalDate.now().toString());
                edit.putBoolean("enabled",on).putInt("days",days).putString("time",time).putBoolean("sent",false).apply();
                Reminder.schedule(this);
                if(on&&Build.VERSION.SDK_INT>=33&&!granted(Manifest.permission.POST_NOTIFICATIONS)){
                    permission=proxy;requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},NOTIFY);
                }else state(proxy);
                break;
            case "permissions":
                startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName()));break;
            case "authorize":
                if(auth!=null)return;
                auth=proxy;
                AuthorizationRequest request=AuthorizationRequest.builder().setRequestedScopes(Collections.singletonList(new Scope("https://www.googleapis.com/auth/drive.file"))).build();
                Identity.getAuthorizationClient(this).authorize(request).addOnSuccessListener(this,result->{
                    if(result.hasResolution()){
                        try{startIntentSenderForResult(result.getPendingIntent().getIntentSender(),AUTH,null,0,0,0);}
                        catch(Exception e){finishAuth(null);}
                    }else finishAuth(result.getAccessToken());
                }).addOnFailureListener(this,e->finishAuth(null));break;
            case "export":
                if(download!=null)return;
                boolean csv=msg.optBoolean("csv");
                download=proxy;
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(csv?"text/csv":"application/json").putExtra(Intent.EXTRA_TITLE,csv?"trelog.csv":"trelog.json"),EXPORT);break;
            case "part":
                if(out==null||proxy!=download)return;
                String s=msg.getString("chunk");if(s.length()>65536)throw new IOException();
                out.write(s.getBytes(StandardCharsets.UTF_8));
                if(msg.getBoolean("end")){out.close();closeExport();reply(proxy,"saved","");}else reply(proxy,"next","");
                break;
        }
    }
    private void closeExport(){
        try{if(out!=null)out.close();}catch(IOException ignored){}
        out=null;download=null;
    }
    private void finishAuth(String token){reply(auth,"auth",token==null?"":token);auth=null;}
    @Override public void onRequestPermissionsResult(int id,String[] names,int[] results){
        super.onRequestPermissionsResult(id,names,results);
        if(id==GPS&&location!=null){location.invoke(locationOrigin,granted(Manifest.permission.ACCESS_COARSE_LOCATION),false);location=null;}
        if(id==NOTIFY){try{state(permission);}catch(JSONException ignored){}permission=null;}
    }
    @Override protected void onActivityResult(int id,int code,Intent data){
        super.onActivityResult(id,code,data);
        Uri uri=code==RESULT_OK&&data!=null?data.getData():null;
        if(uri!=null&&!"content".equals(uri.getScheme()))uri=null;
        if(id==FILE&&file!=null){file.onReceiveValue(uri==null?null:new Uri[]{uri});file=null;}
        if(id==EXPORT){
            try{
                if(uri==null){reply(download,"cancel","");closeExport();return;}
                out=getContentResolver().openOutputStream(uri,"wt");
                if(out==null)throw new IOException();
                reply(download,"next","");
            }catch(Exception e){reply(download,"error","書き出しに失敗しました");closeExport();}
        }
        if(id==AUTH){
            try{finishAuth(code==RESULT_OK?Identity.getAuthorizationClient(this).getAuthorizationResultFromIntent(data).getAccessToken():null);}
            catch(Exception e){finishAuth(null);}
        }
    }
    @Override protected void onResume(){super.onResume();Reminder.schedule(this);}
    @Override protected void onDestroy(){closeExport();if(web!=null){web.destroy();web=null;}super.onDestroy();}
}
