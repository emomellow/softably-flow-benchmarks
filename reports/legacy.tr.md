[English](legacy.md) · [Türkçe](legacy.tr.md) · [Tüm raporlar](../README.tr.md)

# Geçmiş bellek deneyleri

## 23 Aralık 2026 · Gerçek sitelerle A/B testi

Aynı 20 siteyi iki farklı ayarla, otomasyonlu debug derlemesinde birer kez açtık. Optimize edilmiş koşuda canlı sekme sınırıyla reklam ve izleyici engellemeyi birlikte açtık. Veriler iki özelliğin etkisini ayırmaya yetmez. İlk koşuda 20 sekmenin yüklenmesi beklenirken süre doldu ve yaklaşık 1,07 GiB boş bellek kaldı.

**20 sekmedeki %53,8 düşüş, 20 canlı sekme ile altısı canlı, 14’ü boşaltılmış sekmeleri karşılaştırır.** Bu oran özel tahsisler üzerinden hesaplandı. Çalışma kümesi toplamları paylaşılan sayfaları birden fazla kez sayabilir.

| Aşama | Özel tahsis MiB kapalı / açık | Çalışma kümesi MiB kapalı / açık | Süreç kapalı / açık | Canlı sekme kapalı / açık |
| --- | --- | --- | --- | --- |
| Yeni sekme | 221.4 / 215.4 | 338.7 / 339.6 | 6 / 6 | 0 / 0 |
| 1 | 291.9 / 302.5 | 449.5 / 451.9 | 7 / 7 | 1 / 1 |
| 5 | 700.3 / 689.4 | 971.8 / 955.6 | 11 / 11 | 5 / 5 |
| 10 | 1659.0 / 1069.6 | 2306.9 / 1382.7 | 23 / 14 | 10 / 6 |
| 20 | 5077.1 / 2348.0 | 7267.1 / 3169.1 | 70 / 28 | 20 / 6 |
| Tek sekmeye dönüş | 1431.2 / 1087.0 | 1728.3 / 1382.0 | 13 / 11 | 1 / 0 |
| Sayfalar kapalı | 1226.4 / 1026.6 | 1477.4 / 1322.1 | 12 / 11 | 0 / 0 |
| Boşta | 981.4 / 871.5 | 1197.4 / 1134.5 | 11 / 10 | 0 / 0 |

[Başlangıç](../data/legacy/bench-baseline.json) · [Optimize](../data/legacy/bench-optimized.json) · [İş yükü](../scripts/stress.mjs) · [Sayaçlar](../scripts/memory.ps1)

## 21–22 Aralık 2026 · İlk düşük bellek deneyi

16 GiB belleğe sahip bilgisayarda başlangıçta yaklaşık 272 MiB boştu. Bellek sınırına ulaşıldığı için Wikipedia’dan sonra test durdu. Bu oturumda 5, 10 ve 20 sekme denenmedi. Yalnızca özet kayıt mevcut.

| Aşama | Uygulama özel MiB | Chromium özel MiB | Çalışma kümesi MiB | Süreç |
| --- | --- | --- | --- | --- |
| Yeni sekme | 70.9 | 189.3 | 417.1 | 7 |
| Wikipedia | 70.9 | 260.3 | 521.2 | 8 |
| Tek sekmeye dönüş | 70.9 | 256.0 | 520.6 | 8 |
| Sayfalar kapalı | 71.1 | 162.0 | 422.7 | 7 |
| Boşta | 71.0 | 157.3 | 420.3 | 7 |
