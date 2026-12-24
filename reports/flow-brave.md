[English](./flow-brave.md) · [Türkçe](./flow-brave.tr.md) · [All reports](../README.md)

# Flow and Brave · Five live pages

Flow used **9.2% less private resident memory** than Brave by the ratio of medians. Flow used less in 5 of 5 rounds. The closest round differed by just 1.6 MiB.

Both browsers kept the five local pages loaded. Flow reported one visible page at every check. Brave reported zero or one. First-run screens and window focus may have affected the result.

## Private working set by round · MiB

| Browser | Live | Round 1 | Round 2 | Round 3 | Round 4 | Round 5 | Median | Private Bytes median |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Softably Flow | 5 | 203.7 | 205.7 | 203.2 | 208.5 | 202.3 | **203.7** | 394.7 |
| Brave | 5 | 224.4 | 226.6 | 228.0 | 210.1 | 211.2 | **224.4** | 419.3 |

## Measurement record

| Participant | Version | Visible pages |
| --- | --- | --- |
| Softably Flow | Chromium 158.0.8127.108 | 1–1 |
| Brave | 159.1.101.68 | 0–1 |

2026-12-24T14:30:55.317Z → 2026-12-24T14:33:18.775Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

The order rotated each round. Each fresh profile opened five loopback pages with 160 text cards and 16 canvas charts per page. After a six-second wait, live pages answered before and after sampling. Visibility is the range of document.visibilityState counts. The number of incomplete counter samples recorded separately and retried was 4.

Flow DLL SHA-256  
`cb0d1e349466952091878c3464c352d4367ab22de1e6fbf1d6451d1988e0c3e0`

[Raw JSON](../data/flow-brave/raw.json) · [Measurement script](../scripts/ram-compare.mjs) · [Verification and limitations](../README.md)
