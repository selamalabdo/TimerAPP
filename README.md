# Üniversite React Native Ödevi: Zaman Takip Uygulaması

Bu proje, bir mobil uygulamada zaman takibi (Timer/Time Tracking) işlevselliğini göstermek amacıyla React Native ve Expo Router kullanılarak geliştirilmiştir. Uygulama, kullanıcının farklı projeler için zamanlayıcıları oluşturmasına, düzenlemesine, başlatıp durdurmasına ve silmesine olanak tanır.

## Proje Teknolojileri

* **Çerçeve:** React Native
* **Geliştirme Ortamı:** Expo (Expo Router ile dosya tabanlı navigasyon)
* **Dil:** TypeScript (TSX)
* **Durum Yönetimi:** React Hooks (`useState`, `useEffect`)

## Temel Özellikler

Uygulama, aşağıdaki temel işlevsellikleri içerir:

1.  **Zamanlayıcı Listesi:** Oluşturulan tüm zamanlayıcıların listelenmesi.
2.  **Zaman Takibi:** Her saniye güncellenen, çalışan zamanlayıcı süresinin gösterilmesi (`useEffect` ve `setInterval` ile yönetilir).
3.  **Başlat/Durdur:** Zamanlayıcıları başlatma (Yeşil `Start` düğmesi) ve durdurma (Kırmızı `Stop` düğmesi).
4.  **Ekleme:** Yeni bir zamanlayıcı oluşturma formu (`ToggleableTimerForm` bileşeni).
5.  **Düzenleme ve Silme:** Başlık ve Proje bilgilerini düzenleme (`TimerForm` bileşeni) ve zamanlayıcıyı listeden kaldırma.
6.  **Görünüm Yönetimi:** Zamanlayıcının normal görünümü (`Timer`) ile düzenleme formu (`TimerForm`) arasında dinamik geçiş (`EditableTimer` bileşeni).

## Proje Yapısı

Uygulamanın temel mantığı ve bileşen hiyerarşisi aşağıdaki gibidir:

| Dosya / Klasör | Açıklama |
| :--- | :--- |
| `app/index.tsx` | **Ana Sayfa (Veri Kaynağı):** Uygulamanın tüm `timers` state'ini tutar ve süreyi güncelleme (`useEffect` ile 1 saniyede bir) mantığını yönetir. |
| `components/` | Uygulamanın tekrar eden kullanıcı arayüzü (UI) bileşenlerini içerir. |
| `components/EditableTimer.tsx` | `Timer` ve `TimerForm` arasında geçişi sağlayan akıllı bileşen. |
| `components/Timer.tsx` | Zamanlayıcının görüntülenme modu (Başlık, Süre, Start/Stop düğmeleri). |
| `components/TimerForm.tsx` | Başlık ve Proje adının girildiği düzenleme formu. |
| `components/ToggleableTimerForm.tsx`| Yeni zamanlayıcı ekleme düğmesi ve formu açma/kapama mantığı. |
| `utils/TimerUtils.ts` | Milisaniye cinsinden süreyi **HH:MM:SS** formatına dönüştüren yardımcı fonksiyon. |
| `app/_layout.tsx` | Expo Router tarafından kullanılan ana navigasyon (Sekme Çubuğu) yapısını tanımlar. |

