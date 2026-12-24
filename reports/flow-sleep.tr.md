[English](./flow-sleep.md) · [Türkçe](./flow-sleep.tr.md) · [Tüm raporlar](../README.tr.md)

# Otomatik sekme boşaltma

Aynı deneyde Performans profiline göre özel fiziksel bellek medyanı Eco’da **%10,7**, Ultra Eco’da **%28,2** azaldı.

Beş sayfa sırayla açıldı. Süre dolmadan canlı sekme hedefi aşıldığı için sekmeler boşaltıldı. Boşaltma yapılan altı denemenin tamamında ilk boşaltılan sekme seçilince yeniden yüklendi. Düzenlemeler veya gezinme geçmişi kaybolabilir. Otomasyonlu Release derlemesi ve farklı canlı sekme sayıları nedeniyle sonuçlar Brave ile doğrudan kıyaslanamaz.

## Turlara göre özel çalışma kümesi · MiB

| Profil | Canlı | Tur 1 | Tur 2 | Tur 3 | Medyan | Private Bytes medyanı |
| --- | --- | --- | --- | --- | --- | --- |
| Performans | 5 | 222,1 | 225,7 | 223,9 | **223,9** | 455,2 |
| Eco | 4 | 203,3 | 199,8 | 198,9 | **199,8** | 412,7 |
| Ultra Eco | 2 | 160,8 | 163,2 | 159,0 | **160,8** | 340,1 |

## Ölçüm kaydı

| Katılımcı | Sürüm | Görünür sayfa |
| --- | --- | --- |
| Performans | Chromium 158.0.8127.108 | 1–1 |
| Eco | Chromium 158.0.8127.108 | 1–1 |
| Ultra Eco | Chromium 158.0.8127.108 | 1–1 |

2026-12-24T14:35:48.011Z → 2026-12-24T14:38:10.893Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

Sıra her turda değişti. Her temiz profilde beş yerel sayfa açıldı. Her sayfada 160 metin kartı ve 16 canvas grafiği vardı. Altı saniye beklendikten sonra canlı sayfalar ölçümden önce ve sonra yanıt verdi. Görünürlük sütunu document.visibilityState yanıtlarındaki görünür sayfa sayısı aralığıdır. Ayrı kaydedilip tekrarlanan eksik sayaç örneği sayısı 0.

Flow DLL SHA-256  
`5ad1745e836f6806fbd0202b8842025cb11a30ba7f9a549d2edeca9456965d74`

[Ham JSON](../data/flow-sleep/raw.json) · [Ölçüm betiği](../scripts/ram-sleep.mjs) · [Doğrulama ve sınırlar](../README.tr.md)
