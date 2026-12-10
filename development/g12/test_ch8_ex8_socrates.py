"""Independent Chapter 8 SOCRATES route, evidence and numerical checks."""
from collections import Counter
from fractions import Fraction as F
from xml.etree import ElementTree as ET

from build import HERE, content
from socrates_inventory import inventory, load_data


def verify():
    rows = {r["id"]: r for r in content()
            if r.get("chapter") == 8 and r.get("kind") != "textbook-example"}
    registry = inventory()
    overlay = load_data(HERE / "web" / "socrates-ch6-data.js")
    assert set(rows) == {rid for rid in overlay if rid.startswith("g12-ch8-ex8.")}
    assert Counter(r["exercise"] for r in rows.values()) == {
        f"8.{n}": count for n, count in enumerate((14, 17, 8, 18, 4, 9, 9, 15), 1)
    }
    assert len(rows) == 94
    assert sum(bool(r.get("options")) for r in rows.values()) == 15
    assert sum(rid.startswith("g12-ch8-example-") for rid in overlay) == 22
    figures = set()
    for rid, row in rows.items():
        item = overlay[rid]
        assert item["diagram"] is None, rid
        assert all(item[k].strip() for k in ("planEn", "planTa", "checkEn", "checkTa")), rid
        assert any(s["math"] for s in item["steps"]), rid
        assert bool(row.get("figure")) == item.get("figureRequired", False), rid
        marks = sum(step["m"] for step in item["steps"])
        exact = [e for e in registry[rid]["exact"]
                 if not row.get("options") or e["marks"] == 1]
        if exact:
            assert item["historical"] in exact and item["historical"]["marks"] == marks, rid
        else:
            assert "historical" not in item, rid
        if row.get("options"):
            assert [s["m"] for s in item["steps"]] == [1], rid
        else:
            assert marks in (2, 3, 5), rid
        if row.get("figure"):
            src = row["figure"]["src"]
            figures.add(src)
            svg = ET.parse(HERE / "web" / src).getroot()
            assert svg.tag.endswith("}svg") and svg.get("viewBox"), rid
    assert sum(bool(r.get("figure")) for r in rows.values()) == 11
    assert len(figures) == 10
    assert sum("historical" in overlay[rid] for rid in rows) == 13

    # Exact arithmetic cross-checks, independent of the display strings.
    assert 3 + F(1, 5) / 27 == F(406, 135)
    assert 25 - F(2, 15) * 2 == F(371, 15)
    assert 2 - F(1, 32) == F(63, 32)
    assert 3 - F(1, 27) == F(80, 27)
    exact_area = F("12.65")**2 - F("12.5")**2
    linear_area = 2 * F("12.5") * F("0.15")
    assert exact_area == F("3.7725")
    assert exact_area - linear_area == F("0.0225")
    assert (exact_area - linear_area) / exact_area == F(3, 503)
    assert F(4, 3) * (F("5.3")**3 - 125) == F("31.836")
    assert F("10.4")**3 - 1000 == F("124.864")
    assert 4 * (100 - F("9.8")**2) == F("15.84")
    # Two distinct approaches for x^2 y / (x^4 + y^2).
    for x in (F(1, 10), F(1, 100), F(-1, 100)):
        assert x*x*(x*x)/(x**4+(x*x)**2) == F(1, 2)
        assert x*x*0/(x**4) == 0
    assert F("1.01")**3 - 1 == F("0.030301")
    print("PASS 94 Chapter 8 SOCRATES routes, 15 MCQs, 11 figure routes, 13 exam matches and independent exact arithmetic.")


if __name__ == "__main__":
    verify()
