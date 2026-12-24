[English](./flow-sleep.md) · [Türkçe](./flow-sleep.tr.md) · [All reports](../README.md)

# Automatic tab discard

Against Performance in this run, Eco reduced median private resident memory by **10.7%** and Ultra Eco by **28.2%**.

Five pages opened sequentially. The live-tab target triggered eviction before the idle timer. After each of the six trials with eviction, the first discarded page loaded again when selected. A reload can lose edits or navigation history. The automation-enabled Release build and different live counts preclude a direct comparison with Brave.

## Private working set by round · MiB

| Profile | Live | Round 1 | Round 2 | Round 3 | Median | Private Bytes median |
| --- | --- | --- | --- | --- | --- | --- |
| Performance | 5 | 222.1 | 225.7 | 223.9 | **223.9** | 455.2 |
| Eco | 4 | 203.3 | 199.8 | 198.9 | **199.8** | 412.7 |
| Ultra Eco | 2 | 160.8 | 163.2 | 159.0 | **160.8** | 340.1 |

## Measurement record

| Participant | Version | Visible pages |
| --- | --- | --- |
| Performance | Chromium 158.0.8127.108 | 1–1 |
| Eco | Chromium 158.0.8127.108 | 1–1 |
| Ultra Eco | Chromium 158.0.8127.108 | 1–1 |

2026-12-24T14:35:48.011Z → 2026-12-24T14:38:10.893Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

The order rotated each round. Each fresh profile opened five loopback pages with 160 text cards and 16 canvas charts per page. After a six-second wait, live pages answered before and after sampling. Visibility is the range of document.visibilityState counts. The number of incomplete counter samples recorded separately and retried was 0.

Flow DLL SHA-256  
`5ad1745e836f6806fbd0202b8842025cb11a30ba7f9a549d2edeca9456965d74`

[Raw JSON](../data/flow-sleep/raw.json) · [Measurement script](../scripts/ram-sleep.mjs) · [Verification and limitations](../README.md)
