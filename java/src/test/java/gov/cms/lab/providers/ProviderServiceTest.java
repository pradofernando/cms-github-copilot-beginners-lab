package gov.cms.lab.providers;

import java.time.LocalDate;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.jdbc.core.JdbcTemplate;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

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

    @Test
    void returnsTheRepositoryResultsForMaryland() {
        var rows = List.of(provider);
        when(repository.findByState("MD")).thenReturn(rows);

        var result = service.searchByState("MD");

        assertEquals(rows, result);
        verify(repository).findByState("MD");
    }
}
