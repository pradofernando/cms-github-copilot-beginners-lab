package gov.cms.lab.providers.legacy;

import java.time.LocalDate;
import java.util.ArrayList;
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
        LocalDate today = asOf == null ? LocalDate.now() : asOf;
        LocalDate cutoff = today.plusDays(30);

        List<Entry> entries = new ArrayList<>(rows.size());
        for (Provider provider : rows) {
            String specialty = provider.specialty() == null ? "Not listed" : provider.specialty().trim();
            String description = specialty + " | " + provider.state();
            entries.add(new Entry(provider, description, standingFor(provider, today, cutoff)));
        }
        List<Entry> items = page == null ? entries : buildPage(entries, page, pageSize);
        return new Report(today, cutoff, entries.size(), items);
    }

    private String standingFor(Provider provider, LocalDate today, LocalDate cutoff) {
        if (!"ACTIVE".equals(provider.status())) return provider.status();
        if (LicenseChecker.isExpired(provider.expiresOn(), today)) return "EXPIRED";
        return provider.expiresOn().isAfter(cutoff) ? "ACTIVE" : "EXPIRING_SOON";
    }

    public <T> List<T> buildPage(List<T> rows, int page, int pageSize) {
        if (page < 1 || pageSize < 1) {
            throw new IllegalArgumentException("Use a positive whole page number.");
        }
        long start = (long) (page - 1) * pageSize;
        if (start >= rows.size()) return new ArrayList<>();
        int end = (int) Math.min(start + pageSize, rows.size());
        return new ArrayList<>(rows.subList((int) start, end));
    }
}
