[English](README.md) · [Türkçe](README.tr.md)

# Softably Flow · Windows memory reports

Project measurements from one Windows 11 PC, 21–24 December 2026. Each report links to its supporting records. **These results describe the tested workloads. They do not establish a general browser ranking.**

| Report | Main observation | Evidence |
| --- | --- | --- |
| [Latest test · 5 browsers, 5 tabs](reports/windows-five-current.md) | Three rounds with the same pages. The report includes whole **MB** values used in the chart and results for each round. | [Raw data](data/windows-five-current/raw.json) |
| [Flow and Brave](reports/flow-brave.md) | Five live pages, five rounds. Median private working set was **203.7 MiB for Flow** and **224.4 MiB for Brave**. | [Raw data](data/flow-brave/raw.json) |
| [Automatic tab discard](reports/flow-sleep.md) | Five open pages. Performance kept five live, Eco four and Ultra Eco two. Medians were **223.9, 199.8 and 160.8 MiB**. | [Raw data](data/flow-sleep/raw.json) |
| [Five browsers, earlier Flow build](reports/windows-five.md) | Brave led the earlier three-round run at 214.3 MiB. Flow followed at 238.3 MiB. | [Raw data](data/windows-five/raw.json) |
| [Historical memory tests](reports/legacy.md) | Early single-page measurements and a 20-site A/B experiment with different live tab counts and a timeout. | [Baseline](data/legacy/bench-baseline.json) · [Optimized](data/legacy/bench-optimized.json) |
| [Functional checks](reports/checks.md) | What was tested and which questions remain open. | Project test notes |

## How to verify the numbers

Download the [repository ZIP](https://github.com/emomellow/softably-flow-benchmarks/archive/refs/heads/main.zip), extract it and run the following command from the extracted root with Node.js 22 or later.

```sh
node verify.mjs
```

No packages, browsers or network access are needed for this check. It verifies [SHA-256 hashes](SHA256SUMS), checks the measurement scripts against the recorded hashes, recomputes process totals and medians, and compares the four modern reports in both languages with the generated tables. For the historical A/B runs it verifies the process totals. The initial low-memory run and functional notes are available as summaries only.

## How to read the results

- **Private working set** measures resident pages exclusive to each process. **Private Bytes** measures private committed memory, including memory outside physical RAM. One MiB is 1,048,576 bytes. Shared pages, dedicated GPU memory and external services are outside the primary metric.
- Windows process trees were sampled through [Win32_Process and performance counters](scripts/ram-sample.ps1). Each modern trial uses the median of three complete snapshots. The report then takes the median across trials. Calculations use bytes before rounding.
- The four modern runs used the same local HTML. Opening order, browser versions, first-run screens, visibility and viewport sizes can affect results. The tab-discard test used a separate automation build and sequential loading. Compare values **within each report**.
- The measurements came from the Flow project. File hashes support integrity checks. They cannot independently establish how the experiments were performed. No independent audit or statistical significance is claimed.
- The [measurement scripts](scripts/) document the procedures. A fresh run requires Windows 11, PowerShell 7, Node.js, the corresponding Flow build and the installed comparison browsers. This repository contains reports and measurement tools only. The application, private profiles and source tree are excluded.

For a stable citation, press **Y** on a GitHub report page to link to that exact commit.
