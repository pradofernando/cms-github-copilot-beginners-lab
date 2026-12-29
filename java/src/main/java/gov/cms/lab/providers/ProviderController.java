package gov.cms.lab.providers;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import gov.cms.lab.providers.legacy.LegacyReportBuilder;
import gov.cms.lab.providers.legacy.LegacyReportBuilder.Report;

@RestController
public class ProviderController {
    private final ProviderService service;
    private final LegacyReportBuilder reports;

    public ProviderController(ProviderService service, LegacyReportBuilder reports) {
        this.service = service;
        this.reports = reports;
    }

    public record Page(int page, int pageSize, int total, List<Provider> items) {}

    @GetMapping("/providers")
    public Page search(@RequestParam(defaultValue = "") String state,
                       @RequestParam(defaultValue = "1") String page,
                       @RequestParam(defaultValue = "") String pageSize,
                       @RequestParam(defaultValue = "") String specialty) {
        int number = positive(page, "page number");
        List<Provider> providers = service.findByState(state);
        String term = specialty.strip().toLowerCase(Locale.ROOT);
        if (!term.isEmpty()) {
            providers = providers.stream()
                    .filter(provider -> provider.specialty() != null
                            && provider.specialty().toLowerCase(Locale.ROOT).contains(term))
                    .toList();
        }
        int size = sizeFor(pageSize, providers.size());
        return new Page(number, size, providers.size(), reports.buildPage(providers, number, size));
    }

    @GetMapping("/providers/report")
    public Report report(@RequestParam(defaultValue = "") String asOf,
                         @RequestParam(defaultValue = "") String state,
                         @RequestParam(defaultValue = "") String page,
                         @RequestParam(defaultValue = "") String pageSize) {
        LocalDate date = reportDate(asOf);
        List<Provider> providers = service.findByState(state);
        Integer number = page.isEmpty() ? null : positive(page, "page number");
        if (number == null && !pageSize.isEmpty()) number = 1;
        return reports.buildReport(providers, date, number, sizeFor(pageSize, providers.size()));
    }

    private int sizeFor(String choice, int total) {
        return switch (choice) {
            case "" -> LegacyReportBuilder.PAGE_SIZE;
            case "all" -> Math.max(total, 1);
            default -> positive(choice, "page size");
        };
    }

    private int positive(String value, String field) {
        if (value.matches("[0-9]{1,10}")) {
            long number = Long.parseLong(value);
            if (number > 0 && number <= Integer.MAX_VALUE) return (int) number;
        }
        throw new IllegalArgumentException("Use a positive whole " + field + ".");
    }

    private LocalDate reportDate(String value) {
        if (value.isEmpty()) return null;
        try {
            LocalDate date = LocalDate.parse(value);
            if (date.getYear() < 1 || date.isAfter(LocalDate.of(9999, 12, 1))) {
                throw new IllegalArgumentException("Use a date from 0001-01-01 through 9999-12-01.");
            }
            return date;
        } catch (DateTimeParseException error) {
            throw new IllegalArgumentException("Use a date in YYYY-MM-DD format.", error);
        }
    }

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> invalidSearch(IllegalArgumentException error) {
        return Map.of("detail", error.getMessage());
    }

}
