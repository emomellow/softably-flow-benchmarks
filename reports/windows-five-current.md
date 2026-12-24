[English](./windows-five-current.md) · [Türkçe](./windows-five-current.tr.md) · [All reports](../README.md)

# Five browsers · Five open tabs

We opened the same five local test pages in each browser on one PC. All five pages responded before and after sampling. Flow kept one page visible and four in the background. No pages were discarded by Flow.

The values below show the middle result of three runs for each browser, rounded to whole MB (1,000,000 bytes). The next table gives the same measurements in MiB (1,048,576 bytes).

| Browser | Private resident memory |
| --- | --- |
| Softably Flow | 219 MB |
| Brave | 220 MB |
| Google Chrome | 283 MB |
| Microsoft Edge | 349 MB |
| Mozilla Firefox | 493 MB |

A short test on one computer cannot predict memory use on all websites. The visibility counts, browser versions and startup screens varied. Small differences can change order between runs. This is a separate experiment from the earlier five-browser test and the two-browser test.

## Private working set by round · MiB

| Browser | Live | Round 1 | Round 2 | Round 3 | Median | Private Bytes median |
| --- | --- | --- | --- | --- | --- | --- |
| Softably Flow | 5 | 203.6 | 211.7 | 208.5 | **208.5** | 398.2 |
| Brave | 5 | 209.7 | 206.3 | 211.1 | **209.7** | 402.7 |
| Google Chrome | 5 | 266.6 | 276.6 | 270.3 | **270.3** | 506.8 |
| Microsoft Edge | 5 | 339.7 | 329.8 | 333.1 | **333.1** | 647.2 |
| Mozilla Firefox | 5 | 516.9 | 461.5 | 470.0 | **470.0** | 923.9 |

## Measurement record

| Participant | Version | Visible pages |
| --- | --- | --- |
| Softably Flow | Chromium 158.0.8127.108 | 1–1 |
| Brave | 159.1.101.68 | 0–0 |
| Google Chrome | 159.0.8154.113 | 0–1 |
| Microsoft Edge | 159.0.4402.78 | 0–1 |
| Mozilla Firefox | 162.0.2 | 0–1 |

2026-12-24T14:48:58.724Z → 2026-12-24T14:52:47.973Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

The order rotated each round. Each fresh profile opened five loopback pages with 160 text cards and 16 canvas charts per page. After a six-second wait, live pages answered before and after sampling. Visibility is the range of document.visibilityState counts. The number of incomplete counter samples recorded separately and retried was 1.

Flow DLL SHA-256  
`cb0d1e349466952091878c3464c352d4367ab22de1e6fbf1d6451d1988e0c3e0`

[Raw JSON](../data/windows-five-current/raw.json) · [Measurement script](../data/windows-five/ram-compare.mjs) · [Verification and limitations](../README.md)
