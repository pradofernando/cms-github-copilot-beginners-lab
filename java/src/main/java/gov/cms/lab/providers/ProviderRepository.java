package gov.cms.lab.providers;

import java.util.List;

import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

public interface ProviderRepository {
    List<Provider> findByState(String state);
}

@Repository
class JdbcProviderRepository implements ProviderRepository {
    static final RowMapper<Provider> MAPPER = DataClassRowMapper.newInstance(Provider.class);
    static final String WITH_LICENSES = """
            SELECT p.*, l.status, l.expires_on
            FROM (%s) p JOIN licenses l ON p.id = l.provider_id
            ORDER BY p.id
            """;

    private final JdbcTemplate jdbc;

    JdbcProviderRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public List<Provider> findByState(String state) {
        String sql = WITH_LICENSES.formatted("SELECT * FROM providers WHERE ? = '' OR state = ?");
        return jdbc.query(sql, MAPPER, state, state);
    }
}
