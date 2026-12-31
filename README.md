# FitOl - Kişisel Antrenman ve Egzersiz Takip Asistanı

BLM2537 Ağ Tabanlı Programlamaya Giriş dersi dönem projesidir (2026-2027 Güz Yarıyılı).

| | |
| --- | --- |
| **Ad Soyad** | Yasin Sarıkulak |
| **Öğrenci No** | 25290656 |
| **GitHub kullanıcı adı** | [yasinsarikulak](https://github.com/yasinsarikulak) |
| **GitHub deposu** | https://github.com/yasinsarikulak/site-proje |
| **Google Drive klasörü** | https://drive.google.com/drive/folders/1S5-mZc8eherCigopKaruzZIx2WR__dZD?usp=drive_link |

## Proje Hakkında

FitOl, sporla ilgilenen ve antrenmanlarını dijital ortamda takip etmek isteyen kişiler için hazırlanmış bir web uygulamasıdır. Kullanıcılar kayıt olup giriş yaptıktan sonra 11 temel egzersizin açıklamalarını ve görsellerini inceleyebilir, kendi haftalık antrenman programlarını oluşturabilir, eklediklerini düzenleyip silebilir. Her kullanıcının programı kendi hesabına özel saklanır.

Uygulama tamamen istemci tarafında çalışır. Sunucu, veritabanı veya harici API kullanılmaz. Veriler tarayıcının `localStorage` alanında tutulur.

## Özellikler

- **Kayıt ve giriş:** Kullanıcılar hesap oluşturabilir, giriş ve çıkış yapabilir. Program sayfaları giriş yapmadan açılmaz.
- **Egzersiz rehberi:** 11 temel egzersizin hedef kas grubu, set-tekrar bilgisi, açıklaması ve görseli bulunur.
- **Program oluşturma:** Gün ve egzersiz seçilip set ile tekrar sayısı girilerek programa egzersiz eklenir. Hedef kas grubu seçilen egzersize göre otomatik belirlenir.
- **Programlarım:** Kayıtlı egzersizler tabloda listelenir, **düzenlenebilir** ve **silinebilir**.
- **Kas haritası:** Programlarım sayfasında, programdaki egzersizlerin çalıştırdığı kas grupları vücut görselinde (ön ve arka) kırmızı gösterilir. Tüm hafta ya da tek bir gün seçilebilir.
- **Ana sayfa özeti:** Giriş yapan kullanıcının egzersiz sayısı, antrenman günü sayısı ve toplam set sayısı gösterilir.
- **İletişim formu:** JavaScript ile doğrulanan bir geri bildirim formudur.
- **Duyarlı tasarım:** Flexbox, CSS Grid ve medya sorguları sayesinde masaüstü ve telefonda düzgün görünür.

## Kullanılan Teknolojiler

| Teknoloji | Kullanım amacı |
| --- | --- |
| HTML5 | Semantik yapı (`header`, `nav`, `main`, `section`, `footer`) |
| CSS3 | Flexbox, Grid, medya sorguları, hover efektleri |
| JavaScript | DOM işlemleri, olay yönetimi, form doğrulama, `localStorage` |
| Poppins yazı tipi | Projeye dahil edilmiştir (`fonts/` klasörü), internet gerekmez |

Harici kütüphane, CSS çerçevesi veya API kullanılmamıştır.

## Sayfalar

| Sayfa | Açıklama |
| --- | --- |
| `index.html` | Ana sayfa: tanıtım, kullanıcı özeti, özellikler ve egzersiz önizlemeleri |
| `hareketler.html` | 11 egzersizin detaylı açıklaması ve görselleri |
| `program-ekle.html` | Programa egzersiz ekleme formu ve eklenenlerin tablosu |
| `programlar.html` | Kayıtlı programın listesi, düzenleme, silme ve çalışan kasları gösteren kas haritası |
| `iletisim.html` | Doğrulamalı iletişim ve geri bildirim formu |
| `kayit.html` | Yeni hesap oluşturma |
| `giris.html` | Giriş yapma |

## Klasör Yapısı

```
├── index.html
├── hareketler.html
├── program-ekle.html
├── programlar.html
├── iletisim.html
├── kayit.html
├── giris.html
├── css/
│   └── still.css            Tüm sayfaların stilleri
├── js/
│   ├── ortak.js             Kullanıcı, menü ve localStorage fonksiyonları
│   ├── index.js             Ana sayfa özeti
│   ├── program-ekle.js      Egzersiz ekleme
│   ├── programlar.js        Listeleme, düzenleme ve silme
│   ├── iletisim.js          İletişim formu doğrulaması
│   ├── kayit.js             Kayıt formu doğrulaması ve kayıt işlemi
│   └── giris.js             Giriş kontrolü
├── fonts/                   Poppins yazı tipi dosyaları
└── img/                     Logo, 11 egzersiz görseli ve kas haritası görselleri
```

## Kurulum

Projenin çalışması için herhangi bir program veya paket kurmak gerekmez. Güncel bir web tarayıcısı (Chrome, Edge, Firefox veya Safari) yeterlidir.

1. Projeyi bilgisayara indirin. İki yol vardır:
   - Git ile: `git clone https://github.com/yasinsarikulak/site-proje.git`
   - ZIP ile: GitHub sayfasında **Code**, ardından **Download ZIP** seçeneğini kullanın.
2. ZIP indirdiyseniz dosyayı sağ tıklayıp **tümünü ayıklayın** (Extract All). ZIP'in içinden açarsanız JavaScript ve CSS dosyaları yüklenmez.
3. Ayıklanan klasörün içinde `index.html` dosyasının ve `css/`, `js/`, `fonts/`, `img/` klasörlerinin yan yana durduğunu kontrol edin. Klasör düzeni bozulursa sayfalar eksik görünür.

## Çalıştırma

**Yöntem 1: Doğrudan tarayıcıda**

1. Proje klasöründeki `index.html` dosyasına çift tıklayın. Tarayıcıda açılır.
2. Menüden diğer sayfalara geçebilirsiniz.

**Yöntem 2: VS Code ile (isteğe bağlı)**

1. Projeyi VS Code'da açın.
2. **Live Server** eklentisini kurun.
3. `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçin.

## Kullanım

1. **Kayıt olun:** Menüden **Kayıt Ol** sayfasına gidip ad soyad, kullanıcı adı ve şifre girin. Kayıttan sonra otomatik giriş yapılır.
2. **Egzersiz ekleyin:** **Program Oluştur** sayfasında gün ve egzersiz seçin, set ile tekrar sayısını girip **Egzersizi ekle** butonuna basın. Eklenen egzersiz altta tabloda görünür.
3. **Programı görün:** **Programlarım** sayfasında tüm egzersizlerinizi görürsünüz.
4. **Düzenleyin:** Satırdaki **Düzenle** butonu egzersizi forma yükler. Değişiklikleri **Kaydet** ile uygulayın, vazgeçmek için **İptal** butonuna basın.
5. **Silin:** **Sil** butonu onay sorduktan sonra egzersizi kaldırır.
6. **Kas haritasına bakın:** Programlarım sayfasının altındaki **Çalışan Kaslar** bölümünde gün seçerek o gün çalışan kasları kırmızı olarak görün.
7. **Özeti kontrol edin:** Ana sayfada egzersiz sayısı, antrenman günü ve toplam set görünür.
8. **Çıkış yapın:** Menüdeki **Çıkış** bağlantısı oturumu kapatır. Tekrar girmek için **Giriş Yap** sayfasını kullanın.

## Veri Yönetimi

Veriler `localStorage` içinde JSON olarak saklanır:

| Anahtar | İçerik |
| --- | --- |
| `fitolKullanicilar` | Kayıtlı kullanıcıların listesi |
| `fitolAktif` | Şu an giriş yapmış kullanıcının adı |
| `fitolProgram_<kullanıcı adı>` | O kullanıcının egzersiz listesi |

Bir egzersiz kaydı şu yapıdadır:

```json
{
  "id": 1795945701527,
  "gun": "Salı",
  "ad": "Plank",
  "kas": "Karın",
  "set": "3",
  "tekrar": "12"
}
```

`id` kayıt oluşturulduğu andaki zamandır, düzenleme ve silmede doğru kaydı bulmak için kullanılır. Kas grubu egzersiz adına göre otomatik atanır:

| Egzersiz | Kas grubu |
| --- | --- |
| Barbell Bench Press | Göğüs |
| Lat Pulldown | Sırt |
| Barbell Squat | Bacak |
| Dumbbell Shoulder Press | Omuz |
| Barbell Curl | Kol |
| Cable Pushdown | Kol |
| Plank | Karın |
| Deadlift | Sırt |
| Push Up | Göğüs |
| Dumbbell Lateral Raise | Omuz |
| Crunch | Karın |

Kayıtlı verileri görmek için tarayıcıda **F12** tuşuna basıp **Application**, ardından **Local Storage** bölümüne bakabilirsiniz.

## Form Doğrulama Kuralları

**Kayıt formu**
- Ad soyad en az 3 karakter olmalıdır.
- Kullanıcı adı en az 3 karakter olmalı, boşluk içermemeli ve daha önce alınmamış olmalıdır. Büyük küçük harf ayrımı yapılmaz.
- Şifre en az 6 karakter olmalıdır.
- Şifre tekrarı şifreyle aynı olmalıdır.

**Giriş formu**
- Kullanıcı adı veya şifre hatalıysa tek bir hata mesajı gösterilir.

**İletişim formu**
- Ad soyad boş olamaz ve en az 3 karakter olmalıdır.
- E-posta boş olamaz ve geçerli biçimde olmalıdır (örnek: `ad@site.com`).
- Konu seçilmelidir.
- Mesaj boş olamaz ve en az 10 karakter olmalıdır.

İletişim formu geçerliyse teşekkür mesajı gösterilir. Mesaj bir yere gönderilmez, yalnızca doğrulama gösterimi yapılır.

## Yapılan Testler

Proje gerçek bir tarayıcıda (Chromium) şu kontrollerden geçirilmiştir:

- 7 sayfanın tamamı masaüstü ve telefon genişliğinde açılmış, konsolda hata, kırık görsel veya yatay taşma görülmemiştir.
- Tüm iç bağlantıların ve dosya yollarının geçerli olduğu doğrulanmıştır.
- Kayıt, egzersiz ekleme, sayfa yenileme, düzenleme, silme, çıkış, hatalı şifre ve tekrar giriş akışı baştan sona denenmiştir.
- Giriş yapmadan program sayfası açılmak istendiğinde giriş sayfasına yönlendirildiği görülmüştür.
- Başka bir hesapla girildiğinde diğer hesabın programının görünmediği doğrulanmıştır.

## Performans

Egzersiz görselleri 900 piksel genişliğe küçültülmüştür (her biri yaklaşık 100 KB). Yazı tipi dosyaları projeyle birlikte geldiği için sayfalar internet bağlantısı olmadan da aynı görünür.

## Sınırlamalar

- Veriler yalnızca kullanıcının kendi tarayıcısında saklanır, başka cihaz veya tarayıcıda görünmez.
- Tarayıcı verileri temizlenirse hesaplar ve programlar silinir.
- Kayıt ve giriş sistemi sunucu olmadan çalıştığı için gerçek bir güvenlik sağlamaz. Şifreler tarayıcıda düz metin olarak tutulur, bu nedenle gerçek şifreler kullanılmamalıdır.
- İletişim formundaki mesajlar herhangi bir yere gönderilmez.
