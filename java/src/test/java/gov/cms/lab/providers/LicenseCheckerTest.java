package gov.cms.lab.providers;

import java.time.LocalDate;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

class LicenseCheckerTest {
    @Test
    void licenseIsValidOnExpirationDate() {
        LocalDate expiry = LocalDate.of(2026, 4, 3);
        assertFalse(LicenseChecker.isExpired(expiry, expiry));
    }

    @ParameterizedTest
    @CsvSource({
        "2026-04-02, 2026-04-12, true",
        "2026-04-23, 2026-04-12, false",
        "2026-01-31, 2026-02-01, true",
        "2026-02-01, 2026-01-31, false",
        "2025-12-31, 2026-01-01, true",
        "2027-01-01, 2026-12-31, false",
        "2024-02-29, 2024-03-01, true",
        "2028-03-01, 2028-02-29, false"
    })
    void checksLicenseTerm(LocalDate expiresOn, LocalDate today, boolean expired) {
        assertEquals(expired, LicenseChecker.isExpired(expiresOn, today));
    }
}
