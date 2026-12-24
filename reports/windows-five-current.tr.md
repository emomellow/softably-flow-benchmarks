[English](./windows-five-current.md) · [Türkçe](./windows-five-current.tr.md) · [Tüm raporlar](../README.tr.md)

# Beş tarayıcı · Beş açık sekme

Aynı bilgisayarda her tarayıcıda aynı beş yerel test sayfasını açtık. Beş sayfa da ölçümlerden önce ve sonra yanıt verdi. Flow bir sayfayı görünür, dördünü arka planda tuttu. Flow hiçbir sekmeyi boşaltmadı.

Aşağıda her tarayıcının üç denemesindeki ortanca sonuç en yakın tam MB değerine yuvarlandı. 1 MB, 1.000.000 bayttır. İkinci tabloda aynı ölçümler MiB olarak gösteriliyor. 1 MiB, 1.048.576 bayttır.

| Tarayıcı | Özel fiziksel bellek |
| --- | --- |
| Softably Flow | 219 MB |
| Brave | 220 MB |
| Google Chrome | 283 MB |
| Microsoft Edge | 349 MB |
| Mozilla Firefox | 493 MB |

Tek bilgisayardaki kısa bir deney bütün sitelerdeki RAM kullanımını göstermez. Görünür sayfa sayısı, tarayıcı sürümleri ve açılış ekranları farklıydı. Küçük farklar turlar arasında sıralamayı değiştirebilir. Bu deney önceki beş tarayıcı ve iki tarayıcı testlerinden ayrıdır.

## Turlara göre özel çalışma kümesi · MiB

| Tarayıcı | Canlı | Tur 1 | Tur 2 | Tur 3 | Medyan | Private Bytes medyanı |
| --- | --- | --- | --- | --- | --- | --- |
| Softably Flow | 5 | 203,6 | 211,7 | 208,5 | **208,5** | 398,2 |
| Brave | 5 | 209,7 | 206,3 | 211,1 | **209,7** | 402,7 |
| Google Chrome | 5 | 266,6 | 276,6 | 270,3 | **270,3** | 506,8 |
| Microsoft Edge | 5 | 339,7 | 329,8 | 333,1 | **333,1** | 647,2 |
| Mozilla Firefox | 5 | 516,9 | 461,5 | 470,0 | **470,0** | 923,9 |

## Ölçüm kaydı

| Katılımcı | Sürüm | Görünür sayfa |
| --- | --- | --- |
| Softably Flow | Chromium 158.0.8127.108 | 1–1 |
| Brave | 159.1.101.68 | 0–0 |
| Google Chrome | 159.0.8154.113 | 0–1 |
| Microsoft Edge | 159.0.4402.78 | 0–1 |
| Mozilla Firefox | 162.0.2 | 0–1 |

2026-12-24T14:48:58.724Z → 2026-12-24T14:52:47.973Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

Sıra her turda değişti. Her temiz profilde beş yerel sayfa açıldı. Her sayfada 160 metin kartı ve 16 canvas grafiği vardı. Altı saniye beklendikten sonra canlı sayfalar ölçümden önce ve sonra yanıt verdi. Görünürlük sütunu document.visibilityState yanıtlarındaki görünür sayfa sayısı aralığıdır. Ayrı kaydedilip tekrarlanan eksik sayaç örneği sayısı 1.

Flow DLL SHA-256  
`cb0d1e349466952091878c3464c352d4367ab22de1e6fbf1d6451d1988e0c3e0`

[Ham JSON](../data/windows-five-current/raw.json) · [Ölçüm betiği](../data/windows-five/ram-compare.mjs) · [Doğrulama ve sınırlar](../README.tr.md)
