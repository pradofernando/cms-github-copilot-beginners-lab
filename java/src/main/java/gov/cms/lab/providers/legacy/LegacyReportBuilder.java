package gov.cms.lab.providers.legacy;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import org.springframework.stereotype.Component;

import gov.cms.lab.providers.LicenseChecker;
import gov.cms.lab.providers.Provider;

@Component
public class LegacyReportBuilder {
    public static final int PAGE_SIZE = 10;

    public record Entry(Provider provider, String description, String standing) {}
    public record Report(LocalDate asOf, LocalDate cutoff, int total, List<Entry> items) {}

    public Report buildReport(List<Provider> rows, LocalDate asOf, Integer page, int pageSize) {
        ZoneId zone = ZoneId.systemDefault();
        Date now = asOf == null ? new Date() : Date.from(asOf.atStartOfDay(zone).toInstant());
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(now);
        calendar.add(Calendar.DAY_OF_MONTH, 30);
        LocalDate today = now.toInstant().atZone(zone).toLocalDate();
        LocalDate cutoff = calendar.toInstant().atZone(zone).toLocalDate();

        List<Entry> entries = new ArrayList<>();
        for (int i = 0; i < rows.size(); i++) {
            Provider provider = rows.get(i);
            String specialty = provider.specialty() == null ? "Not listed" : provider.specialty().trim();
            String description = specialty + " | " + provider.state();
            String standing = provider.status();
            if ("ACTIVE".equals(standing)) {
                if (LicenseChecker.isExpired(provider.expiresOn(), today)) {
                    standing = "EXPIRED";
                } else if (!provider.expiresOn().isAfter(cutoff)) {
                    standing = "EXPIRING_SOON";
                }
            }
            entries.add(new Entry(provider, description, standing));
        }
        List<Entry> items = page == null ? entries : buildPage(entries, page, pageSize);
        return new Report(today, cutoff, entries.size(), items);
    }

    public <T> List<T> buildPage(List<T> rows, int page, int pageSize) {
        if (page < 1 || pageSize < 1) {
            throw new IllegalArgumentException("Use a positive whole page number.");
        }
        List<T> result = new ArrayList<>();
        long start = (long) (page - 1) * pageSize;
        if (start >= rows.size()) return result;
        for (long i = start; i < rows.size() && i < start + pageSize; i++) {
            result.add(rows.get((int) i));
        }
        return result;
    }
}
