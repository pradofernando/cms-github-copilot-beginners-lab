from app import providers


def test_find_by_state_returns_maryland_practices() -> None:
    rows = providers.find_by_state("MD")
    assert len(rows) == 11
    assert {row["state"] for row in rows} == {"MD"}


def test_search_accepts_a_text_page_number() -> None:
    result = providers.search("MD", page="2", page_size=5)
    assert result == providers.search("MD", page=2, page_size=5)
    assert result["page"] == 2
    assert result["pageSize"] == 5
    assert result["total"] == 11
    assert [row["id"] for row in result["items"]] == [22, 26, 29, 34, 38]
