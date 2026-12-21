package gov.cms.lab.providers;

import java.time.LocalDate;

public record Provider(
        int id,
        String npi,
        String name,
        String specialty,
        String state,
        String status,
        LocalDate expiresOn) {
}
