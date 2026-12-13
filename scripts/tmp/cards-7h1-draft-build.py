#!/usr/bin/env python3
# ĐỢT 7H-1 CH1 — dựng draft body ch1: 2 chèn H1 (PseudoAct §2.3) + H2 (KG-Anchored §2.5)
# theo cards-worklist-ch1.md "ĐỢT 7H" + cards-7sys-plan.md §3.6/§3.1. Nguyên tắc:
# KHÔNG kèm trích [n] mới — trích sẵn câu lân cận làm neo; câu chèn nối câu trước, trôi tới câu sau.
import re

SRC = '/home/z/my-project/the-source/scripts/tmp/cards-7h1-body-backup.md'
DST = '/home/z/my-project/the-source/scripts/tmp/cards-7h1-draft.md'

H1 = ("PseudoAct names the mechanism behind that loss: a reactive agent must serialize a "
      "branching task into a single conditioning stream, and the serialization is where the "
      "nuance dies — the documented symptoms being redundant tool calls, unstable reasoning, "
      "and compounding token costs. The countermeasure makes the plan first-class: a pseudocode "
      "plan is synthesized before any action runs, its sequencing, conditionals, loops and "
      "parallel composition keeping branching as branching while only execution is serialized. "
      "On FEVER — the multi-hop benchmark that punishes exactly this shape — the plan-first "
      "discipline buys 20.93 absolute percentage points of success rate over reactive baselines.")

H2 = ("The calibration has a named architecture behind it: KG-Anchored RAG, built at South "
      "China University of Technology with the China Southern Power Grid science program, "
      "gives the intermediate level physical form. A skeleton of anchor nodes holds the domain "
      "terminology in place while topic structure connects it to the wider operational "
      "principles — the abstraction level is an architectural fact, not a guess.")

s = open(SRC, encoding='utf-8').read()

a1 = "a specialist document would have matched on [49].\n\nThey fail"
assert s.count(a1) == 1, f"anchor H1 sai số lần: {s.count(a1)}"
s = s.replace(a1, "a specialist document would have matched on [49]. " + H1 + "\n\nThey fail", 1)

a2 = "it instantiates [41]. Historical material"
assert s.count(a2) == 1, f"anchor H2 sai số lần: {s.count(a2)}"
s = s.replace(a2, "it instantiates [41]. " + H2 + " Historical material", 1)

open(DST, 'w', encoding='utf-8').write(s)

wc = lambda t: len(re.findall(r'\S+', t))
cites = lambda t: sum(len(c.replace('[','').replace(']','').replace(' ','').split(',')) for c in re.findall(r'\[\d+(?:,\s*\d+)*\]', t))
old = open(SRC, encoding='utf-8').read()
print(f"draft: {wc(old)} -> {wc(s)} từ (+{wc(s)-wc(old)})")
print(f"trích: {cites(old)} -> {cites(s)} (phải bằng nhau — không thêm [n])")
print("PseudoAct:", s.count('PseudoAct'), "lần | KG-Anchored:", s.count('KG-Anchored'), "lần")
print("H1 từ:", wc(H1), "| H2 từ:", wc(H2))
