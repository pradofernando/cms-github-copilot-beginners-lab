package gov.cms.lab.providers;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProviderControllerTest {
    @Autowired MockMvc client;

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
