CREATE TABLE providers (
    id INTEGER PRIMARY KEY,
    npi VARCHAR(10) NOT NULL UNIQUE CHECK (LENGTH(npi) = 10 AND npi LIKE '9%'),
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(60),
    state VARCHAR(2) NOT NULL CHECK (LENGTH(state) = 2 AND state = UPPER(state))
);

CREATE TABLE licenses (
    id INTEGER PRIMARY KEY,
    provider_id INTEGER NOT NULL REFERENCES providers(id),
    status VARCHAR(10) NOT NULL CHECK (status IN ('ACTIVE', 'EXPIRED', 'SUSPENDED')),
    expires_on DATE NOT NULL
);
