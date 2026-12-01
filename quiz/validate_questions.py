#!/usr/bin/env python3
"""Validación reproducible del banco Professional original revisado (60 casos)."""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent / "original"
EXPECTED = {"01": 14, "02": 7, "03": 7, "04": 6, "05": 9,
            "06": 5, "07": 3, "08": 6, "09": 3}
questions = []
for domain, count in EXPECTED.items():
    path = ROOT / f"{domain}.json"
    doc = json.loads(path.read_text(encoding="utf-8"))
    rows = doc["questions"]
    assert doc["domain"] == domain, path
    assert len(rows) == count, (path, len(rows), count)
    for q in rows:
        key = q["id"]
        assert q["domain"] == domain, key
        assert q["objective"].startswith(domain + "."), key
        assert len(q["stem"]) >= 100, (key, "short scenario")
        assert len(q["code"]) >= 40, (key, "missing technical evidence/code")
        assert q["difficulty"] == "hard", key
        assert len(q["options"]) in (4, 5), (key, "option count")
        assert len(q["whyWrong"]) == len(q["options"]), (key, "distractor count")
        answer = q["answer"]
        assert answer and answer == "".join(sorted(set(answer))), key
        assert all("ABCDE".index(x) < len(q["options"]) for x in answer), key
        assert len(answer) in (1, 2), key
        for index, reason in enumerate(q["whyWrong"]):
            if "ABCDE"[index] in answer:
                assert reason == "", (key, "correct rationale must be empty")
            else:
                assert len(reason.strip()) >= 20, (key, "insufficient incorrect rationale")
        assert len(q["explanation"]) >= 60, key
        assert q["source"].startswith(
            ("https://docs.databricks.com/", "https://spark.apache.org/")
        ), (key, "missing source")
        assert q["reviewedFor"] == "2026-12-hard-scenario-calibration", key
        questions.append(q)

ids = [q["id"] for q in questions]
assert len(questions) == 60 and len(set(ids)) == 60
assert ids == [f"OF-{i:03d}" for i in range(1, 61)]
assert len({q["objective"] for q in questions}) == 45
multiple = [q for q in questions if len(q["answer"]) == 2]
single = Counter(q["answer"] for q in questions if len(q["answer"]) == 1)
assert len(multiple) == 15, f"Expected 15 multi-select, got {len(multiple)}"
assert single == Counter({"A": 12, "B": 11, "C": 11, "D": 11}), single
assert all(q["type"] == "multi" and len(q["options"]) == 5 for q in multiple)
print(f"QA OK: 60 casos, 45 objetivos, 15 multi-select, "
      f"{sum(bool(q['code']) for q in questions)} fragmentos técnicos.")
