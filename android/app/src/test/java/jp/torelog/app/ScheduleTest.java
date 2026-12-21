package jp.torelog.app;
import org.junit.Test;
import static org.junit.Assert.*;
import java.time.*;
public class ScheduleTest {
    @Test public void verify(){main(new String[0]);}
    public static void main(String[] args){
        ZonedDateTime now=ZonedDateTime.parse("2026-12-21T18:59:00+09:00[Asia/Tokyo]");
        LocalDate last=LocalDate.of(2026,12,18);LocalTime at=LocalTime.of(19,0);
        check(Schedule.next(last,3,at,now).equals(now.plusMinutes(1)));
        check(!Schedule.due(last,3,at,now));
        check(Schedule.due(last,3,at,now.plusMinutes(1)));
        check(!Schedule.due(last.plusDays(3),3,at,now.plusMinutes(2)));
        check(Schedule.next(last,3,at,now.plusMinutes(2)).equals(now.plusDays(1).plusMinutes(1)));
        check(Schedule.next(last.plusDays(3),3,at,now).equals(now.plusDays(3).plusMinutes(1)));
        check(Schedule.next(last,14,at,now).toLocalDate().equals(LocalDate.of(2027,1,1)));
    }
    static void check(boolean b){if(!b)throw new AssertionError();}
}
