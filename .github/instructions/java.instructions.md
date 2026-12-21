---
applyTo: "java/**/*.java"
---

- Use PascalCase for classes, camelCase for methods and variables, and descriptive test names.
- Prefer `java.time`, constructor injection and clear collection operations in new code.
- Prefer parameterized SQL for new queries. Bind values with `JdbcTemplate`.
- Put JUnit 5 tests under `java/src/test/java/gov/cms/lab/providers/`, mirroring production packages.
- Use Mockito for collaborators when a unit test does not need a database.
- From `java/`, run `.\mvnw.cmd test` (Windows) or `sh mvnw test` (macOS/Linux).
