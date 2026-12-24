[English](./windows-five.md) · [Türkçe](./windows-five.tr.md) · [All reports](../README.md)

# Five browsers · Earlier build

**Brave had the lowest median in this earlier test.** Flow reported all five pages as visible, including background pages. This run predates the visibility fix. The newer two-browser test cannot replace the Flow row in this table.

## Private working set by round · MiB

| Browser | Live | Round 1 | Round 2 | Round 3 | Median | Private Bytes median |
| --- | --- | --- | --- | --- | --- | --- |
| Brave | 5 | 212.7 | 224.6 | 214.3 | **214.3** | 412.6 |
| Softably Flow | 5 | 244.1 | 238.3 | 232.7 | **238.3** | 465.3 |
| Google Chrome | 5 | 276.7 | 268.0 | 277.5 | **276.7** | 511.1 |
| Microsoft Edge | 5 | 320.7 | 319.1 | 329.7 | **320.7** | 621.9 |
| Mozilla Firefox | 5 | 470.3 | 461.0 | 483.9 | **470.3** | 957.4 |

## Measurement record

| Participant | Version | Visible pages |
| --- | --- | --- |
| Brave | 159.1.101.68 | 0–1 |
| Softably Flow | Chromium 158.0.8127.108 | 5–5 |
| Google Chrome | 159.0.8154.113 | 0–1 |
| Microsoft Edge | 159.0.4402.78 | 0–1 |
| Mozilla Firefox | 162.0.2 | 0–1 |

2026-12-24T14:11:13.603Z → 2026-12-24T14:15:00.588Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

The order rotated each round. Each fresh profile opened five loopback pages with 160 text cards and 16 canvas charts per page. After a six-second wait, live pages answered before and after sampling. Visibility is the range of document.visibilityState counts. The number of incomplete counter samples recorded separately and retried was 1.

Flow DLL SHA-256  
`b809abf675886449956cec5094b55d008206536e09133daecdf29ef3a86f2391`

[Raw JSON](../data/windows-five/raw.json) · [Measurement script](../data/windows-five/ram-compare.mjs) · [Verification and limitations](../README.md)
