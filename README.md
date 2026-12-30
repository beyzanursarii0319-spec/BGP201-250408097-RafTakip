
# Raf Takip Uygulaması

**Ders:** BGP 201 Mobil Programlama – Dönem Projesi  
**Öğrenci:** Beyzanur Sarı  
**Öğrenci Numarası:** 250408097  
**Üniversite:** Ostim Teknik Üniversitesi

## 1. Projenin Amacı

Raf Takip Uygulaması, mağaza ve depo personelinin raflardaki ürünlerin doluluk oranlarını takip etmesini ve raf yönetimini kolaylaştırmasını amaçlayan bir mobil uygulamadır.

Uygulama sayesinde kullanıcılar yeni raflar ekleyebilir, mevcut raf bilgilerini güncelleyebilir, rafları silebilir ve doluluk oranlarını takip edebilir. Kritik doluluk seviyesine ulaşan raflar belirlenerek gerekli dolum işlemlerinin zamanında yapılması sağlanır.

## 2. Projenin Özellikleri

Uygulamada aşağıdaki özellikler bulunmaktadır:

- E-posta ve şifre ile kullanıcı kaydı ve girişi.
- Yeni raf ekleme, rafları listeleme, güncelleme ve silme.
- Ürün adı, kategori, raf konumu ve doluluk oranı bilgilerini kaydetme.
- Raf doluluk oranlarını yüzde olarak takip etme.
- Doluluk oranı %20'nin altına düşen raflar için kritik seviye uyarısı.
- Mobil cihaz kamerasıyla barkod okutma.
- Barkod numarasını manuel girerek ürün arama.
- Open Food Facts API ile barkod üzerinden ürün bilgisi getirme.
- Bulunan ürün bilgilerini raf ekleme formuna aktarma.
- Kamera ile raf fotoğrafı çekme ve çekilen fotoğrafı ekranda görüntüleme.
- Raflar arasında arama ve kritik rafları filtreleme.
- Raf ekleme, güncelleme, dolum ve silme işlemlerini geçmişte görüntüleme.
- Firebase Firestore ile verileri bulutta saklama.

## 3. Kullanılan Teknolojiler ve Araçlar

| Teknoloji | Kullanım Amacı |
|---|---|
| React Native | Mobil uygulama geliştirme |
| Expo | Uygulama geliştirme ve çalıştırma |
| TypeScript | Tip güvenli kod geliştirme |
| React Navigation | Ekranlar arası geçiş |
| Firebase Authentication | Kullanıcı kayıt ve giriş işlemleri |
| Firebase Firestore | Verilerin bulutta saklanması |
| AsyncStorage | Oturum bilgilerinin saklanması |
| Expo Camera | Kamera ve barkod tarama işlemleri |
| Open Food Facts API | Barkod üzerinden ürün bilgisi getirme |

## 4. Uygulama Ekranları

Uygulama aşağıdaki temel ekranlardan oluşmaktadır:

1. **Giriş Ekranı:** Kullanıcıların hesaplarına giriş yapmasını sağlar.
2. **Ana Sayfa:** Toplam raf sayısı ve kritik raf sayısı gibi özet bilgileri gösterir.
3. **Raf Listesi:** Sisteme kaydedilen rafların görüntülenmesini ve aranmasını sağlar.
4. **Raf Ekleme Ekranı:** Yeni raf oluşturma, raf bilgilerini düzenleme ve kamera ile fotoğraf çekme işlemlerini gerçekleştirir.
5. **Barkod ve Ürün Ekranı:** Barkod okutarak veya barkod numarası girerek ürün bilgilerini sorgular.
6. **İşlem Geçmişi Ekranı:** Gerçekleştirilen raf işlemlerini listeler.
7. **Profil Ekranı:** Kullanıcı hesabıyla ilgili işlemleri içerir.

## 5. Kurulum ve Çalıştırma

### Gereksinimler

- Node.js (LTS sürümü önerilir)
- npm
- Visual Studio Code
- Expo Go mobil uygulaması
- Firebase hesabı

### Kurulum Adımları

1. Proje dosyaları bilgisayara indirilir.
2. Proje klasörü Visual Studio Code ile açılır.
3. Terminal üzerinden gerekli paketler yüklenir:

```bash
npm install
```

4. Firebase Console üzerinden yeni bir Firebase projesi oluşturulur.
5. Authentication bölümünden E-posta/Şifre ile giriş etkinleştirilir.
6. Firestore Database oluşturulur.
7. Projedeki `firestore.rules` dosyasının içeriği Firebase Firestore Rules bölümüne eklenip yayımlanır.
8. Firebase proje ayarlarından Web uygulaması oluşturulur.
9. `.env.example` dosyası `.env` adıyla kopyalanır ve Firebase yapılandırma bilgileri ilgili alanlara girilir.
10. Uygulama aşağıdaki komutla başlatılır:

```bash
npx expo start
```

11. Terminalde oluşan QR kod Expo Go uygulamasıyla okutularak mobil uygulama çalıştırılır.

**Not:** Gerçek Firebase bilgilerini içeren `.env` dosyası GitHub'a yüklenmemelidir. Yalnızca boş değişkenleri içeren `.env.example` dosyası paylaşılmalıdır.

## 6. Veri Güvenliği

- Kullanıcı kimlik doğrulaması Firebase Authentication ile gerçekleştirilir.
- Raf ve işlem verileri Firebase Firestore üzerinde saklanır.
- Firestore erişimi güvenlik kurallarıyla sınırlandırılır.
- Firebase yapılandırma bilgileri yerel `.env` dosyasında tutulur.
- `.gitignore` dosyası kullanılarak gizli ve gereksiz dosyaların GitHub'a yüklenmesi önlenir.

## 7. Ekran Görüntüleri

Uygulamanın temel ekranlarına ait görüntüler `docs/` klasöründe bulunmaktadır.

- Giriş Ekranı
- Ana Sayfa
- Raf Listesi
- Raf Ekleme Ekranı
- Profil Ekranı

## 8. Demo Videosu

Demo videosunda uygulamanın temel kullanım adımları ve özellikleri gösterilecektir.

Videoda aşağıdaki işlemlere yer verilecektir:

- Kullanıcı kaydı ve girişi.
- Ana sayfanın ve raf listesinin görüntülenmesi.
- Yeni raf ekleme ve raf bilgilerini güncelleme.
- Kamera ile raf fotoğrafı çekme.
- Barkod okutma ve ürün bilgilerini getirme.
- Ürünü rafa ekleme.
- Kritik raf uyarılarını görüntüleme.
- Raf dolum işlemi gerçekleştirme.
- İşlem geçmişini görüntüleme.

**Demo Video Bağlantısı:** (Video bağlantısı eklenecek.)

## 9. Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirilme sürecinde yapay zekâ araçlarından kod geliştirme, hata ayıklama, teknik konuları anlama ve dokümantasyon hazırlama aşamalarında destek alınmıştır. Projenin geliştirme sürecinde kullanılan araçlar ve katkıları gerçeğe uygun şekilde belirtilmiştir.

## 10. Sonuç

Raf Takip Uygulaması, mağaza ve depo ortamlarında raf doluluk oranlarının izlenmesini, kritik seviyelerin belirlenmesini ve raf işlemlerinin kayıt altına alınmasını sağlayan bir mobil uygulamadır.

Firebase altyapısı sayesinde veriler bulut ortamında saklanırken, barkod okuma ve Open Food Facts API entegrasyonu sayesinde ürün bilgilerine hızlı bir şekilde ulaşılabilmektedir.

Kamera özelliği sayesinde rafların fotoğrafları çekilerek uygulama içerisinde görüntülenebilmektedir.

Proje, BGP 201 Mobil Programlama dersi kapsamında React Native ve TypeScript kullanılarak geliştirilmiştir.
