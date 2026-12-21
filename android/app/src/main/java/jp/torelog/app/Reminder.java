package jp.torelog.app;

import android.app.*;
import android.content.*;
import java.time.*;

public class Reminder extends BroadcastReceiver {
    static final String CHANNEL="training", FIRE="jp.torelog.app.REMIND";
    static SharedPreferences prefs(Context c){return c.getSharedPreferences("reminder",0);}
    static void channel(Context c){
        c.getSystemService(NotificationManager.class).createNotificationChannel(
            new NotificationChannel(CHANNEL,"運動リマインダー",NotificationManager.IMPORTANCE_DEFAULT));
    }
    static boolean allowed(Context c){
        NotificationManager m=c.getSystemService(NotificationManager.class);
        channel(c);
        return m.areNotificationsEnabled() && m.getNotificationChannel(CHANNEL).getImportance()!=NotificationManager.IMPORTANCE_NONE;
    }
    static LocalDate base(SharedPreferences p){
        String d=p.getString("last","");
        return d.isEmpty()?LocalDate.parse(p.getString("start",LocalDate.now().toString())):LocalDate.parse(d);
    }
    static void record(Context c,String last){
        SharedPreferences p=prefs(c);
        if(last.equals(p.getString("last","")))return;
        p.edit().putString("last",last).putBoolean("sent",false).apply();
        c.getSystemService(NotificationManager.class).cancel(1);
        schedule(c);
    }
    static void schedule(Context c){
        SharedPreferences p=prefs(c);
        AlarmManager a=c.getSystemService(AlarmManager.class);
        PendingIntent pi=PendingIntent.getBroadcast(c,1,new Intent(c,Reminder.class).setAction(FIRE),PendingIntent.FLAG_IMMUTABLE);
        a.cancel(pi);
        if(!p.getBoolean("enabled",false)||p.getBoolean("sent",false)){
            if(!p.getBoolean("enabled",false)) c.getSystemService(NotificationManager.class).cancel(1);
            return;
        }
        ZonedDateTime next=Schedule.next(base(p),p.getInt("days",3),LocalTime.parse(p.getString("time","19:00")),ZonedDateTime.now());
        a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,next.toInstant().toEpochMilli(),pi);
    }
    @Override public void onReceive(Context c, Intent intent){
        SharedPreferences p=prefs(c);
        if(!FIRE.equals(intent.getAction())){schedule(c);return;}
        if(!p.getBoolean("enabled",false)||p.getBoolean("sent",false))return;
        if(!Schedule.due(base(p),p.getInt("days",3),LocalTime.parse(p.getString("time","19:00")),ZonedDateTime.now())){schedule(c);return;}
        if(!allowed(c))return;
        PendingIntent tap=PendingIntent.getActivity(c,0,new Intent(c,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP),PendingIntent.FLAG_IMMUTABLE);
        Notification n=new Notification.Builder(c,CHANNEL).setSmallIcon(R.drawable.weight)
            .setContentTitle("トレログ").setContentText("今日は少し体を動かしてみませんか？")
            .setAutoCancel(true).setContentIntent(tap).build();
        try {
            c.getSystemService(NotificationManager.class).notify(1,n);
            p.edit().putBoolean("sent",true).apply();
        } catch(SecurityException ignored){}
    }
}
