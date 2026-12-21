package gov.cms.lab.providers;

import java.time.LocalDate;

public class LicenseChecker {
    public static boolean isExpired(LocalDate expiresOn, LocalDate today) {
        return !expiresOn.isAfter(today);
    }
}
