package gov.cms.lab.providers;

import java.util.stream.IntStream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.equalTo;
import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProviderControllerTest {
    @Autowired MockMvc client;

    @Test
    void matchesPartialSpecialty() throws Exception {
        client.perform(get("/providers").param("state", "MD").param("specialty", " CaRdIo ")
                        .param("pageSize", "all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(1))
                .andExpect(jsonPath("$.pageSize").value(1))
                .andExpect(jsonPath("$.items[*].id", contains(26)));
    }

    @Test
    void filtersBeforePaging() throws Exception {
        client.perform(get("/providers").param("state", "PA").param("specialty", "cardio")
                        .param("page", "2").param("pageSize", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(3))
                .andExpect(jsonPath("$.items[*].id", contains(40)));
    }

    @Test
    void clearingSpecialtyKeepsState() throws Exception {
        client.perform(get("/providers").param("state", "VA").param("specialty", "cardio"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(2))
                .andExpect(jsonPath("$.items[*].id", contains(1, 18)));

        client.perform(get("/providers").param("state", "VA").param("specialty", "  ")
                        .param("pageSize", "all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(15))
                .andExpect(jsonPath("$.items[*].id", hasItem(27)));
    }

    @Test
    void returnsNoSpecialtyMatches() throws Exception {
        client.perform(get("/providers").param("state", "MD").param("specialty", "Oncology"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(0))
                .andExpect(jsonPath("$.items").isEmpty());
    }

    @Test
    void stateSearchIgnoresCase() throws Exception {
        for (String state : new String[] {"va", "VA", " vA "}) {
            client.perform(get("/providers").param("state", state).param("pageSize", "10"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.total").value(15))
                    .andExpect(jsonPath("$.items[*].id", contains(1, 6, 8, 12, 16, 18, 21, 24, 27, 30)));
        }
    }

    @Test
    void reportKeepsProvidersWithoutSpecialty() throws Exception {
        client.perform(get("/providers/report").param("state", "VA").param("asOf", "2026-03-15"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(15))
                .andExpect(jsonPath("$.items.length()").value(15))
                .andExpect(jsonPath("$.items[8].provider.id").value(27))
                .andExpect(jsonPath("$.items[8].provider.specialty", nullValue()))
                .andExpect(jsonPath("$.items[8].description").value("Not listed | VA"))
                .andExpect(jsonPath("$.items[14].provider.id").value(43));
    }

    @Test
    void lastPageIncludesRemainingProviders() throws Exception {
        client.perform(get("/providers").param("state", "MD").param("page", "2").param("pageSize", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(11))
                .andExpect(jsonPath("$.items[*].id", contains(41)));

        for (int page = 1; page <= 6; page++) {
            var ids = IntStream.rangeClosed((page - 1) * 10 + 1, Math.min(page * 10, 43)).boxed().toList();
            client.perform(get("/providers").param("page", Integer.toString(page)).param("pageSize", "10"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.total").value(43))
                    .andExpect(jsonPath("$.items[*].id", equalTo(ids)));
        }
    }

    @ParameterizedTest
    @CsvSource({
        "'', 43, Aster Grove Clinic, 9000000001, VA, Cardiology",
        "VA, 15, Aster Grove Clinic, 9000000001, VA, Cardiology",
        "MD, 11, Bluefin Health, 9000000002, MD, Pediatrics"
    })
    void returnsTheFirstDirectoryPage(String query, int total, String name, String npi,
                                      String state, String specialty) throws Exception {
        client.perform(get("/providers").param("state", query))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(total))
                .andExpect(jsonPath("$.page").value(1))
                .andExpect(jsonPath("$.pageSize").value(10))
                .andExpect(jsonPath("$.items.length()").value(10))
                .andExpect(jsonPath("$.items[0].name").value(name))
                .andExpect(jsonPath("$.items[0].npi").value(npi))
                .andExpect(jsonPath("$.items[0].state").value(state))
                .andExpect(jsonPath("$.items[0].specialty").value(specialty));
    }

    @ParameterizedTest
    @ValueSource(ints = {5, 7, 20, 25})
    void usesTheRequestedPageSize(int size) throws Exception {
        client.perform(get("/providers").param("pageSize", Integer.toString(size)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.pageSize").value(size))
                .andExpect(jsonPath("$.total").value(43))
                .andExpect(jsonPath("$.items.length()").value(size));
    }

    @ParameterizedTest
    @CsvSource({
        "MD, 2026-01-20, 2026-02-19, 0, Bluefin Health, ACTIVE",
        "PA, 2026-03-20, 2026-04-19, 0, Cloudberry Care, EXPIRING_SOON",
        "PA, 2026-05-01, 2026-05-31, 0, Cloudberry Care, EXPIRED",
        "PA, 2026-12-20, 2027-01-19, 1, Glasswing Care, SUSPENDED",
        "DC, 2026-04-02, 2026-05-02, 0, Dovetail Medical, EXPIRED"
    })
    void reportsLicenseStanding(String state, String date, String cutoff, int index,
                                String name, String standing) throws Exception {
        String item = "$.items[" + index + "]";
        client.perform(get("/providers/report").param("state", state).param("asOf", date))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.asOf").value(date))
                .andExpect(jsonPath("$.cutoff").value(cutoff))
                .andExpect(jsonPath(item + ".provider.name").value(name))
                .andExpect(jsonPath(item + ".standing").value(standing));
    }
}
