#!/usr/bin/env python3
"""CI: comprueba que las 337 preguntas del simulador son estructuralmente válidas."""
from __future__ import annotations
from collections import Counter
import json
from pathlib import Path

root = Path(__file__).resolve().parent
bases = [(root / "original" / f"{n:02}.json", "original") for n in range(1, 10)]
bases += [(root / "advanced" / f"{n:02}.json", "advanced") for n in range(1, 4)]
bases += [(root / "advanced" / f"{n:02}.json", "refuerzo") for n in range(4, 6)]
bases += [(root / "pdf-aportado.json", "pdf")]
bases += [(root / "examen-2026-70.json", "pdf2")]
bases += [(root / "examen-3.json", "pdf3")]
all_q = []
seen = set()
expected = {"original": 60, "advanced": 45, "refuerzo": 25, "pdf": 67, "pdf2": 70, "pdf3": 70}
actual = Counter()
for source, category in bases:
    data = json.loads(source.read_text(encoding="utf-8"))
    rows = data.get("questions")
    assert isinstance(rows, list) and rows, f"{source}: no questions"
    for q in rows:
        key = q["id"]
        assert key not in seen, f"Duplicated question ID: {key}"
        seen.add(key)
        assert len(q["options"]) in (4, 5), (key, "option count")
        assert all(isinstance(v, str) and len(v) > 3 for v in q["options"]), key
        answer = q["answer"]
        assert answer and answer == "".join(sorted(set(answer))), (key, "answer not canonical")
        assert all("ABCDE".index(x) < len(q["options"]) for x in answer), (key, answer)
        assert 1 <= len(answer) <= 2, key
        assert q["domain"] in [f"{i:02}" for i in range(1, 10)], key
        assert q["objective"].startswith(q["domain"] + "."), key
        assert len(q["stem"]) > 50, (key, "stem")
        assert len(q["explanation"]) > 20, (key, "explanation")
        assert q["source"].startswith("https://"), (key, "source link")
        rationale = q["whyWrong"]
        assert len(rationale) == len(q["options"]), (key, "distractor rationales")
        for idx, item in enumerate(rationale):
            if "ABCDE"[idx] in answer:
                assert item == "", (key, "correct rationale must be empty")
            else:
                assert isinstance(item, str) and len(item.strip()) > 18, (key, "incomplete distractor rationale")
        actual[category] += 1
        all_q.append(q)
assert len(all_q) == 337, len(all_q)
assert actual == Counter(expected), (actual, expected)
assert sum(len(q["answer"]) > 1 for q in all_q) == 54, "Multi-select count"
assert len({q["objective"] for q in all_q}) >= 45
pdf = [q for q in all_q if q["id"].startswith("PDF-")]
assert len(pdf) == 67
assert {q["sourceNumber"] for q in pdf}.isdisjoint({9, 19, 64})
assert len([q for q in pdf if len(q["answer"]) == 2]) == 7
pdf2 = [q for q in all_q if q["id"].startswith("EX2-")]
assert len(pdf2) == 70, len(pdf2)
assert {q["sourceNumber"] for q in pdf2} == set(range(1, 71))
assert len([q for q in pdf2 if len(q["answer"]) == 2]) == 10
assert sum(bool(q.get("reviewWarnings")) for q in pdf2) == 9
assert all(q["origin"] == "Segundo PDF aportado por el usuario" for q in pdf2)
assert all(q["reviewStatus"] in {"respuesta_propuesta_pdf_sin_verificar", "requiere_revision_tecnica_prioritaria"} for q in pdf)
assert sum(q["reviewStatus"] == "requiere_revision_tecnica_prioritaria" for q in pdf) == 7
pdf3 = [q for q in all_q if q["id"].startswith("EX3-")]
assert len(pdf3) == 70
assert {q["sourceNumber"] for q in pdf3} == set(range(1,71))
assert sum(len(q["answer"]) == 2 for q in pdf3) == 10
assert len({q["id"] for q in all_q}) == len(all_q)
assert sum(bool(r) for q in pdf + pdf2 + pdf3 for r in q["whyWrong"]) == 621
assert next(q for q in pdf if q["id"] == "PDF-049")["answer"] == "D"
print(f"OK: {len(all_q)} preguntas, {dict(actual)} bancos, "
      f"{sum(len(q['answer']) > 1 for q in all_q)} múltiples, "
      f"{len(set(q['objective'] for q in all_q))} objetivos.")
