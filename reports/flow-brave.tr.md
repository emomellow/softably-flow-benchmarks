[English](./flow-brave.md) · [Türkçe](./flow-brave.tr.md) · [Tüm raporlar](../README.tr.md)

# Flow ve Brave · Beş canlı sayfa

Flow, medyanlar üzerinden Brave’e göre **%9,2 daha az özel fiziksel bellek** kullandı. Flow’un değeri 5 turun 5’inde de daha düşüktü. En yakın turda fark yalnızca 1,6 MiB oldu.

İki tarayıcı da beş yerel sayfayı yüklü tuttu. Flow her kontrolde bir sayfayı görünür bildirdi. Brave sıfır veya bir sayfa bildirdi. İlk açılış ekranları ve pencere odağı ölçümü etkilemiş olabilir.

## Turlara göre özel çalışma kümesi · MiB

| Tarayıcı | Canlı | Tur 1 | Tur 2 | Tur 3 | Tur 4 | Tur 5 | Medyan | Private Bytes medyanı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Softably Flow | 5 | 203,7 | 205,7 | 203,2 | 208,5 | 202,3 | **203,7** | 394,7 |
| Brave | 5 | 224,4 | 226,6 | 228,0 | 210,1 | 211,2 | **224,4** | 419,3 |

## Ölçüm kaydı

| Katılımcı | Sürüm | Görünür sayfa |
| --- | --- | --- |
| Softably Flow | Chromium 158.0.8127.108 | 1–1 |
| Brave | 159.1.101.68 | 0–1 |

2026-12-24T14:30:55.317Z → 2026-12-24T14:33:18.775Z · Microsoft Windows 11 Pro 26300 · AMD Ryzen 5 PRO 4650G with Radeon Graphics · 15.8 GiB

Sıra her turda değişti. Her temiz profilde beş yerel sayfa açıldı. Her sayfada 160 metin kartı ve 16 canvas grafiği vardı. Altı saniye beklendikten sonra canlı sayfalar ölçümden önce ve sonra yanıt verdi. Görünürlük sütunu document.visibilityState yanıtlarındaki görünür sayfa sayısı aralığıdır. Ayrı kaydedilip tekrarlanan eksik sayaç örneği sayısı 4.

Flow DLL SHA-256  
`cb0d1e349466952091878c3464c352d4367ab22de1e6fbf1d6451d1988e0c3e0`

[Ham JSON](../data/flow-brave/raw.json) · [Ölçüm betiği](../scripts/ram-compare.mjs) · [Doğrulama ve sınırlar](../README.tr.md)
