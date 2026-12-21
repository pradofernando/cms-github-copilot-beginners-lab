package gov.cms.lab.providers;

import java.time.LocalDate;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.jdbc.core.JdbcTemplate;

@ExtendWith(MockitoExtension.class)
class ProviderServiceTest {
    @Mock ProviderRepository repository;
    @Mock JdbcTemplate jdbc;
    @InjectMocks ProviderService service;
    Provider provider;

    // planted for the lab: find me
    String dbPassword = "LabOnly-Passw0rd";

    @BeforeEach
    void setUp() {
        provider = new Provider(2, "9000000002", "Bluefin Health", "Pediatrics",
                "MD", "ACTIVE", LocalDate.of(2027, 7, 20));
    }
}
