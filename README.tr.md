[English](README.md) · [Türkçe](README.tr.md)

# Softably Flow · Windows bellek raporları

Ölçümleri 21–24 Aralık 2026 tarihlerinde tek bir Windows 11 bilgisayarında yaptık. Her raporda dayandığı kayıtlara bağlantı var. **Sonuçlar bu iş yükleri için geçerlidir. Genel bir tarayıcı sıralaması çıkarılamaz.**

| Rapor | Öne çıkan bulgu | Kayıt |
| --- | --- | --- |
| [Güncel test · 5 tarayıcı, 5 sekme](reports/windows-five-current.tr.md) | Aynı sayfaları üç kez açtık. Grafikteki **MB** değerleri ve her turun sonuçları bu raporda. | [Ham veri](data/windows-five-current/raw.json) |
| [Flow ve Brave](reports/flow-brave.tr.md) | Beş canlı sayfa ve beş turda özel fiziksel bellek medyanı **Flow için 203,7 MiB**, **Brave için 224,4 MiB** oldu. | [Ham veri](data/flow-brave/raw.json) |
| [Otomatik sekme boşaltma](reports/flow-sleep.tr.md) | Beş açık sayfadan Performans beşini, Eco dördünü, Ultra Eco ikisini canlı tuttu. Medyanlar sırasıyla **223,9, 199,8 ve 160,8 MiB** oldu. | [Ham veri](data/flow-sleep/raw.json) |
| [Beş tarayıcı ve önceki Flow derlemesi](reports/windows-five.tr.md) | Önceki üç turluk deneyde Brave 214,3 MiB ile ilk, Flow 238,3 MiB ile ikinci sıradaydı. | [Ham veri](data/windows-five/raw.json) |
| [Geçmiş bellek deneyleri](reports/legacy.tr.md) | İlk tek sayfa ölçümü ve 20 sitelik A/B deneyi. Canlı sekme sayıları farklıydı ve bir deneme zaman aşımına uğradı. | [Başlangıç](data/legacy/bench-baseline.json) · [Optimize](data/legacy/bench-optimized.json) |
| [İşlev testleri](reports/checks.tr.md) | Denenen özellikler ve açık kalan konular. | Proje test notları |

## Sonuçları doğrulama

[Depoyu ZIP olarak indirin](https://github.com/emomellow/softably-flow-benchmarks/archive/refs/heads/main.zip). Arşivi açıp ana klasörde Node.js 22 veya daha yeni bir sürümle aşağıdaki komutu çalıştırın.

```sh
node verify.mjs
```

Bu kontrol için ek paket, tarayıcı veya internet bağlantısı gerekmez. Betik [SHA-256 özetlerini](SHA256SUMS) ve ölçüm kodlarının kayıtlı özetlerini denetler. Süreç toplamlarını ve medyanları yeniden hesaplar. Dört güncel raporun iki dildeki tablolarını üretilen sonuçlarla karşılaştırır. Eski A/B deneyinde süreç toplamlarını kontrol eder. İlk düşük bellek deneyi ve işlev kontrolleri yalnızca özet kayıt olarak sunulmuştur.

## Sonuçları yorumlama

- **Özel çalışma kümesi** her sürece özel, fiziksel bellekte bulunan sayfaları ölçer. **Private Bytes** fiziksel RAM dışında bulunabilen özel tahsisleri de içerir. 1 MiB, 1.048.576 bayttır. Paylaşılan sayfalar, ayrı ekran kartı belleği ve harici hizmetler ana ölçütün dışındadır.
- Süreç ağacını [Windows performans sayaçlarıyla](scripts/ram-sample.ps1) ölçtük. Güncel deneylerde önce her açılışın üç eksiksiz örneğinin medyanını, ardından turların medyanını aldık. Yuvarlamayı hesaplama bittikten sonra yaptık.
- Dört güncel deney aynı yerel HTML sayfasını kullandı. Açılış sırası, sürümler, karşılama ekranları, görünürlük ve pencere boyutları sonuçları etkileyebilir. Sekme boşaltma deneyinde ayrı bir otomasyon derlemesi kullandık ve sayfaları sırayla açtık. **Her raporu kendi içinde değerlendirin.**
- Ölçümleri Flow projesi kapsamında yaptık. Dosya özetleri bütünlük kontrolü sağlar. Deneyin nasıl yürütüldüğünü bağımsız olarak kanıtlamaz. Bağımsız denetim veya istatistiksel anlamlılık iddiasında bulunmuyoruz.
- [Ölçüm betikleri](scripts/) yöntemi gösterir. Deneyi baştan çalıştırmak için Windows 11, PowerShell 7, Node.js, ilgili Flow derlemesi ve karşılaştırılan tarayıcılar gerekir. Bu depo yalnızca raporları ve ölçüm araçlarını içerir. Uygulama, özel profiller ve ürünün kaynak kodu dahil değildir.

Sabit kaynak bağlantısı için GitHub’da rapor sayfasını açıp **Y** tuşuna basın. Adres, raporun tam olarak o sürümüne bağlanır.
