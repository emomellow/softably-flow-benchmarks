[English](checks.md) · [Türkçe](checks.tr.md) · [Tüm raporlar](../README.tr.md)

# İşlev testlerinin özeti

Bu özetler projenin Windows 11 test kayıtlarına dayanır. Bulgular proje ekibine aittir. Çevrimdışı doğrulama aracı yalnızca bellek verilerini denetler.

| Alan | Kaydedilen sonuç |
| --- | --- |
| İlk prototip | İlk dört Rust testi geçti. Google, Wikipedia ve Microsoft açıldı. Geri, ileri, yenileme, durdurma, açılır pencere, Ctrl+T, dil, tema, favoriler ve ayarların korunması denendi. |
| İzolasyon | İki sayfa işlemi kısıtlı çalıştı. Süresi dolmuş sertifika kabul edilmedi. Varsayılan mikrofon isteği reddedildi. Web sitesi ayrıcalıklı arayüz komutunu çalıştıramadı. |
| Bellek profilleri | Bu aşamada dokuz Rust testi geçti. Önceki sekiz sayfalık debug deneyinde sekiz canlı sayfayla özel tahsis 421,14 MiB idi. Ultra Eco’ya geçip iki canlı sayfa kaldığında 323,43 MiB ölçüldü. Bunlar aynı oturumdaki ardışık ölçümlerdi. |
| Gizlilik ve kurtarma | Yerel testlerde çerez ve depolama ayrımı, son gizli sekme kapanınca verilerin bırakılması, gizli adreslerin geçmiş ve kurtarmadan hariç tutulması ve beklenmedik kapanıştan sonra isteğe bağlı yükleme kontrol edildi. |
| Günlük kullanım | Sonraki derlemede 13 Rust testi geçti. İki yerel adresle ilk ve ikinci açılış denendi. Arama kutusunun odaklanması ve kapanan normal sekmenin yeniden açılması dahili komutlarla sınandı. |
| Görünürlük | Ölçüm sırasında arka plan animasyon sayaçları durdu. Sekmeler arası geçişte yazı korundu. Panel açma, simge durumuna küçültme, geri getirme ve boyut değiştirme kontrol edildi. |

Geliştirme sırasında ilk açılış çökmesi ve ortak pencere kapanış sorunu düzeltildi. Arama ve sekme geri açmanın fiziksel klavye kısayolları, eşleşme vurgusu, gerçek cihaz izinleri, karmaşık form verileri, indirme tamamlama ve çoklu monitör ölçeklemesi daha kapsamlı test gerektiriyor. Proje bağımsız güvenlik denetiminden geçmedi.
