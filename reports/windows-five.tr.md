[English](./windows-five.md) · [Türkçe](./windows-five.tr.md) · [Tüm raporlar](../README.tr.md)

# Beş tarayıcı · Önceki derleme

**Bu eski ölçümde en düşük medyan Brave’e aitti.** Flow arka plandakiler dahil beş sayfayı da görünür bildiriyordu. Bu test görünürlük düzeltmesinden öncedir. Yeni iki tarayıcı testinin Flow değeri bu tabloya taşınamaz.

## Turlara göre özel çalışma kümesi · MiB

| Tarayıcı | Canlı | Tur 1 | Tur 2 | Tur 3 | Medyan | Private Bytes medyanı |
| --- | --- | --- | --- | --- | --- | --- |
| Brave | 5 | 212,7 | 224,6 | 214,3 | **214,3** | 412,6 |
| Softably Flow | 5 | 244,1 | 238,3 | 232,7 | **238,3** | 465,3 |
| Google Chrome | 5 | 276,7 | 268,0 | 277,5 | **276,7** | 511,1 |
| Microsoft Edge | 5 | 320,7 | 319,1 | 329,7 | **320,7** | 621,9 |
| Mozilla Firefox | 5 | 470,3 | 461,0 | 483,9 | **470,3** | 957,4 |

## Ölçüm kaydı

| Katılımcı | Sürüm | Görünür sayfa |
| --- | --- | --- |
| Brave | 159.1.101.68 | 0–1 |
| Softably Flow | Chromium 158.0.8127.108 | 5–5 |
| Google Chrome | 159.0.8154.113 | 0–1 |
| Microsoft Edge | 159.0.4402.78 | 0–1 |
| Mozilla Firefox | 162.0.2 | 0–1 |

2026-12-24T14:11:13.603Z → 2026-12-24T14:15:00.588Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

Sıra her turda değişti. Her temiz profilde beş yerel sayfa açıldı. Her sayfada 160 metin kartı ve 16 canvas grafiği vardı. Altı saniye beklendikten sonra canlı sayfalar ölçümden önce ve sonra yanıt verdi. Görünürlük sütunu document.visibilityState yanıtlarındaki görünür sayfa sayısı aralığıdır. Ayrı kaydedilip tekrarlanan eksik sayaç örneği sayısı 1.

Flow DLL SHA-256  
`b809abf675886449956cec5094b55d008206536e09133daecdf29ef3a86f2391`

[Ham JSON](../data/windows-five/raw.json) · [Ölçüm betiği](../data/windows-five/ram-compare.mjs) · [Doğrulama ve sınırlar](../README.tr.md)
