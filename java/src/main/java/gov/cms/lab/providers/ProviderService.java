package gov.cms.lab.providers;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class ProviderService {
    private final ProviderRepository repository;
    private final JdbcTemplate jdbc;

    public ProviderService(ProviderRepository repository, JdbcTemplate jdbc) {
        this.repository = repository;
        this.jdbc = jdbc;
    }

    public List<Provider> searchByState(String state) {
        return repository.findByState(stateCode(state));
    }

    public List<Provider> findByState(String state) {
        state = stateCode(state);
        String sql = state.isEmpty() ? "SELECT * FROM providers"
                : "SELECT * FROM providers WHERE state = '" + state + "'";
        return jdbc.query(JdbcProviderRepository.WITH_LICENSES.formatted(sql), JdbcProviderRepository.MAPPER);
    }

    private String stateCode(String state) {
        String code = state.strip();
        if (!code.isEmpty() && !code.matches("[A-Za-z]{2}")) {
            throw new IllegalArgumentException("Use a two-letter state code.");
        }
        return code.toUpperCase(java.util.Locale.ROOT);
    }
}
