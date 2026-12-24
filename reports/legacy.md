[English](legacy.md) · [Türkçe](legacy.tr.md) · [All reports](../README.md)

# Historical memory experiments

## 23 December 2026 · Real-site A/B test

One debug automation run per configuration used the same 20 websites. The optimized run enabled both the live tab budget and ad/tracker blocking. The data cannot separate their effects. The baseline timed out at 20 tabs while waiting for loading to settle, leaving about 1.07 GiB free.

**The 53.8% drop at 20 tabs compares 20 live tabs with six live and 14 discarded.** It measures private committed memory. Summed working sets can count shared pages more than once.

| Stage | Private MiB off / on | Working set MiB off / on | Processes off / on | Live tabs off / on |
| --- | --- | --- | --- | --- |
| New tab | 221.4 / 215.4 | 338.7 / 339.6 | 6 / 6 | 0 / 0 |
| 1 | 291.9 / 302.5 | 449.5 / 451.9 | 7 / 7 | 1 / 1 |
| 5 | 700.3 / 689.4 | 971.8 / 955.6 | 11 / 11 | 5 / 5 |
| 10 | 1659.0 / 1069.6 | 2306.9 / 1382.7 | 23 / 14 | 10 / 6 |
| 20 | 5077.1 / 2348.0 | 7267.1 / 3169.1 | 70 / 28 | 20 / 6 |
| One tab left | 1431.2 / 1087.0 | 1728.3 / 1382.0 | 13 / 11 | 1 / 0 |
| Pages closed | 1226.4 / 1026.6 | 1477.4 / 1322.1 | 12 / 11 | 0 / 0 |
| Idle | 981.4 / 871.5 | 1197.4 / 1134.5 | 11 / 10 | 0 / 0 |

[Baseline](../data/legacy/bench-baseline.json) · [Optimized](../data/legacy/bench-optimized.json) · [Workload](../scripts/stress.mjs) · [Counters](../scripts/memory.ps1)

## 21–22 December 2026 · Early low-memory trial

The 16 GiB machine started with only about 272 MiB free. The safety threshold stopped the test after Wikipedia. Five, ten and twenty tabs were never reached in this session. Only the summary survives.

| Stage | App private MiB | Chromium private MiB | Total working set MiB | Processes |
| --- | --- | --- | --- | --- |
| New tab | 70.9 | 189.3 | 417.1 | 7 |
| Wikipedia | 70.9 | 260.3 | 521.2 | 8 |
| One tab left | 70.9 | 256.0 | 520.6 | 8 |
| Pages closed | 71.1 | 162.0 | 422.7 | 7 |
| Idle | 71.0 | 157.3 | 420.3 | 7 |
