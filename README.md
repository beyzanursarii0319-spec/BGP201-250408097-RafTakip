# Raf Takip

**Ders:** BGP 201 Mobil Programlama – Dönem Projesi
**Öğrenci:** Beyzanur Sarı – 250408097

## Amaç
Mağaza personelinin raf doluluk oranlarını takip etmesini, kritik seviyedeki (%20 altı) rafları görmesini ve dolum işlemlerini kaydetmesini sağlar.

## Özellikler
- E-posta ile kayıt ve giriş
- Raf ekleme, listeleme, güncelleme, silme
- Barkoddan ürün bilgisi getirme
- Arama, kritik raf filtresi ve işlem geçmişi

## Kütüphaneler ve API
Expo, React Native, TypeScript, React Navigation (Stack + Tab), Firebase (Authentication, Firestore), AsyncStorage, Open Food Facts API.

## Kurulum
1. Node.js (LTS) kurun; telefona Expo Go uygulamasını indirin.
2. console.firebase.google.com adresinde proje açın: Authentication > E-posta/Şifre'yi etkinleştirin, Firestore veritabanı oluşturun, `firestore.rules` içeriğini Rules sekmesine yapıştırın.
3. Proje ayarlarından bir Web uygulaması ekleyin, `.env.example` dosyasını `.env` adıyla kopyalayıp değerleri doldurun.
4. `npm install`
5. `npx expo start` ve QR kodu Expo Go ile okutun.

## Ekran Görüntüleri
En az 5 görüntüyü `docs/` klasörüne ekleyin (Giriş, Ana Sayfa, Raflar, Form, Geçmiş).

## Demo Videosu
Bağlantı: (eklenecek)

## Yapay Zekâ Kullanım Beyanı
Bu projede yapay zekâ aracı Claude kullanılmıştır: önceki Flutter uygulaması temel alınarak React Native + TypeScript kodları ve bu README hazırlanmıştır.
