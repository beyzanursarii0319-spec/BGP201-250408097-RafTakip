
# Raf Takip Uygulaması

**Ders:** BGP 201 Mobil Programlama – Dönem Projesi  
**Öğrenci:** Beyzanur Sarı  
**Öğrenci Numarası:** 250408097  
**Üniversite:** Ostim Teknik Üniversitesi

## 1. Projenin Amacı

Raf Takip Uygulaması, mağaza ve depo personelinin raflardaki ürünlerin doluluk oranlarını takip etmesini ve raf yönetimini kolaylaştırmasını amaçlayan mobil bir uygulamadır.

Uygulama sayesinde kullanıcılar raf ekleyebilir, mevcut raf bilgilerini güncelleyebilir, rafları silebilir ve doluluk oranlarını takip edebilir. Kritik doluluk seviyesine ulaşan raflar görsel olarak belirlenerek kullanıcıların gerekli dolum işlemlerini zamanında yapması sağlanır.

## 2. Projenin Özellikleri

Uygulamada aşağıdaki özellikler bulunmaktadır:

- **Kullanıcı Kayıt ve Giriş:** E-posta ve şifre ile kullanıcı hesabı oluşturma ve giriş yapma.
- **Raf Ekleme:** Ürün adı, kategori, raf konumu, barkod ve doluluk oranı bilgileriyle yeni raf oluşturma.
- **Raf Listeleme:** Sisteme kaydedilen rafları görüntüleme.
- **Raf Güncelleme:** Mevcut raf bilgilerini düzenleme.
- **Raf Silme:** İstenmeyen raf kayıtlarını silme.
- **Doluluk Takibi:** Rafların doluluk oranlarını yüzde olarak görüntüleme.
- **Kritik Seviye Uyarısı:** Doluluk oranı %20'nin altına düşen rafları kritik olarak gösterme.
- **Barkod Okutma:** Mobil cihazın kamerasını kullanarak ürün barkodlarını tarama.
- **Ürün Arama:** Barkod numarası üzerinden Open Food Facts API ile ürün bilgilerini sorgulama.
- **Rafa Ürün Ekleme:** Bulunan ürünün adını, kategorisini ve barkodunu raf ekleme formuna otomatik aktarma.
- **Arama ve Filtreleme:** Raf kayıtları arasında arama yapma ve kritik rafları görüntüleme.
- **İşlem Geçmişi:** Raf ekleme, güncelleme, dolum ve silme işlemlerini kayıt altında tutma.
- **Veri Saklama:** Raf ve işlem bilgilerinin Firebase Firestore üzerinde saklanması.

## 3. Kullanılan Teknolojiler ve Araçlar

| Teknoloji | Kullanım Amacı |
|---|---|
| React Native | Mobil uygulama geliştirme |
| Expo | Uygulama geliştirme ve çalıştırma |
| TypeScript | Tip güvenli kod geliştirme |
| React Navigation | Ekranlar arası geçiş |
| Firebase Authentication | Kullanıcı kayıt ve giriş işlemleri |
| Firebase Firestore | Verilerin bulutta saklanması |
| AsyncStorage | Oturum bilgilerinin cihazda saklanması |
| Expo Camera | Barkod tarama işlemi |
| Open Food Facts API | Barkod üzerinden ürün bilgisi getirme |

## 4. Uygulama Ekranları

Uygulama aşağıdaki temel ekranlardan oluşmaktadır:

1. **Giriş Ekranı:** Kullanıcıların hesaplarına giriş yapmasını sağlar.
2. **Kayıt Ekranı:** Yeni kullanıcı hesabı oluşturulmasını sağlar.
3. **Ana Sayfa:** Toplam raf sayısı ve kritik raf sayısı gibi özet bilgileri gösterir.
4. **Raflar Ekranı:** Kayıtlı rafların listelenmesini ve aranmasını sağlar.
5. **Raf Formu:** Yeni raf ekleme ve mevcut raf bilgilerini güncelleme işlemlerini gerçekleştirir.
6. **Ürün ve Barkod Ekranı:** Barkod okutarak veya numarasını girerek ürün bilgilerini sorgular.
7. **İşlem Geçmişi Ekranı:** Gerçekleştirilen raf işlemlerini listeler.
8. **Profil Ekranı:** Kullanıcı hesabıyla ilgili işlemleri içerir.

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
3. Terminal üzerinden bağımlılıklar yüklenir:

```bash
npm install
```

4. Firebase Console üzerinden yeni bir Firebase projesi oluşturulur.
5. Authentication bölümünden E-posta/Şifre ile giriş etkinleştirilir.
6. Firestore Database oluşturulur ve `firestore.rules` dosyasındaki kurallar Firebase'e eklenir.
7. Firebase Web uygulaması yapılandırma bilgileri `.env` dosyasına girilir. Bu dosya GitHub'a yüklenmemelidir.
8. Uygulama aşağıdaki komutla başlatılır:

```bash
npx expo start
```

9. Terminalde görüntülenen QR kod Expo Go uygulamasıyla okutularak mobil uygulama çalıştırılır.

## 6. Veri Güvenliği

- Kullanıcı kimlik doğrulaması Firebase Authentication ile gerçekleştirilir.
- Raf ve işlem verileri Firebase Firestore üzerinde saklanır.
- Firebase yapılandırma bilgileri yerel `.env` dosyasında tutulur.
- `.env` dosyası GitHub deposuna yüklenmez.
- `.gitignore` dosyası kullanılarak gereksiz ve gizli dosyaların sürüm kontrolüne eklenmesi önlenir.

## 7. Ekran Görüntüleri

Uygulamanın ekran görüntüleri `docs/` klasöründe bulunmaktadır.

Bu bölümde aşağıdaki ekranlara ait görüntüler yer alacaktır:

- Giriş ekranı
- Ana sayfa
- Raf listesi
- Raf ekleme ve düzenleme
- Ürün ve barkod işlemleri
- İşlem geçmişi

## 8. Demo Videosu

Uygulamanın temel özelliklerini gösteren demo videosunun bağlantısı:

**Video bağlantısı:** Henüz eklenmedi.

## 9. Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirilme sürecinde yapay zekâ araçlarından kod geliştirme, hata ayıklama, teknik konuları anlama ve dokümantasyon hazırlama aşamalarında destek alınmıştır.

Kullanılan yapay zekâ araçları ve katkıları, proje geliştirme sürecinde gerçekten yararlanılan araçlara göre belirtilmiştir.

## 10. Sonuç

Raf Takip Uygulaması, mağaza ve depo ortamlarında raf doluluk oranlarının izlenmesini, kritik seviyelerin belirlenmesini ve raf işlemlerinin kayıt altına alınmasını sağlayan bir mobil uygulamadır.

Firebase altyapısı sayesinde veriler bulut ortamında saklanırken, barkod okuma ve Open Food Facts API entegrasyonu sayesinde ürün bilgilerine hızlı bir şekilde ulaşılabilmektedir.

Proje, mobil programlama kapsamında React Native ve TypeScript kullanılarak geliştirilmiştir.
