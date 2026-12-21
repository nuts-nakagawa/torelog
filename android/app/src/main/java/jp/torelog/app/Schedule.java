package jp.torelog.app;

import java.time.*;

final class Schedule {
    // One reminder per inactive period. Never wake for a time already past.
    static ZonedDateTime next(LocalDate last, int days, LocalTime time, ZonedDateTime now) {
        LocalDate day = last.plusDays(days);
        if (day.isBefore(now.toLocalDate())) day = now.toLocalDate();
        ZonedDateTime target = day.atTime(time).atZone(now.getZone());
        if (!target.isAfter(now)) target = day.plusDays(1).atTime(time).atZone(now.getZone());
        return target;
    }
    static boolean due(LocalDate last, int days, LocalTime time, ZonedDateTime now) {
        return !now.isBefore(last.plusDays(days).atTime(time).atZone(now.getZone()));
    }
}
