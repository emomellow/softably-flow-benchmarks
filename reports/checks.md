[English](checks.md) · [Türkçe](checks.tr.md) · [All reports](../README.md)

# Functional verification notes

These summaries come from the project's Windows 11 test log. They are self-reported observations. The offline verifier checks the memory data only.

| Area | Recorded outcome |
| --- | --- |
| Early prototype | Four initial Rust tests passed. Google, Wikipedia and Microsoft rendered. Back, forward, reload, stop, popups, Ctrl+T, language, theme, bookmarks and settings persistence were exercised. |
| Isolation | Two renderer processes were restricted. An expired certificate failed, a microphone request was denied by default and a website could not invoke a privileged UI command. |
| Memory profiles | Nine Rust tests passed at this stage. An earlier eight-page debug run measured 421.14 MiB of private commit with eight live pages and 323.43 MiB with two live after switching to Ultra Eco. These were sequential snapshots. |
| Privacy and recovery | Local tests checked cookie and storage isolation, disposal after the last private tab, exclusion from history and recovery, and lazy recovery after forced termination. |
| Daily use | 13 Rust tests passed in the later build. Two local URLs tested launch and relaunch. Internal commands exercised find focus and reopening closed regular tabs. |
| Visibility | Background animation counters stopped during sampling. Draft input survived tab switches. Panel changes, minimization, restore and resizing were checked. |

The early launch crash and shared-window close issue were corrected during development. Physical keyboard dispatch for find and reopen, text highlighting, real device grants, complex unsaved forms, full download completion and multi-monitor scaling still need broader checks. The project has not undergone an independent security audit.
