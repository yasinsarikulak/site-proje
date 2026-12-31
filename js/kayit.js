// Kayıt Ol sayfası: formu doğrular ve yeni kullanıcıyı kaydeder.
// Ortak fonksiyonlar ortak.js dosyasında.

var form = document.getElementById("kayit-formu");

form.addEventListener("submit", function (olay) {
  olay.preventDefault();

  var ad = document.getElementById("ad").value.trim();
  var kullanici = document.getElementById("kullanici").value.trim().toLowerCase();
  var sifre = document.getElementById("sifre").value;
  var sifre2 = document.getElementById("sifre2").value;

  var gecerli = true;

  // Eski hata mesajlarını temizle
  hataYaz("ad-hata", "");
  hataYaz("kullanici-hata", "");
  hataYaz("sifre-hata", "");
  hataYaz("sifre2-hata", "");

  // Ad soyad kontrolü
  if (ad.length < 3) {
    hataYaz("ad-hata", "Ad soyad en az 3 karakter olmalı.");
    gecerli = false;
  }

  // Kullanıcı adı kontrolü
  if (kullanici.length < 3) {
    hataYaz("kullanici-hata", "Kullanıcı adı en az 3 karakter olmalı.");
    gecerli = false;
  } else if (kullanici.indexOf(" ") != -1) {
    hataYaz("kullanici-hata", "Kullanıcı adı boşluk içermemeli.");
    gecerli = false;
  } else if (kullaniciBul(kullanici) != null) {
    hataYaz("kullanici-hata", "Bu kullanıcı adı zaten alınmış.");
    gecerli = false;
  }

  // Şifre kontrolü
  if (sifre.length < 6) {
    hataYaz("sifre-hata", "Şifre en az 6 karakter olmalı.");
    gecerli = false;
  }

  if (sifre2 != sifre) {
    hataYaz("sifre2-hata", "Şifreler aynı değil.");
    gecerli = false;
  }

  // Hata yoksa kullanıcıyı kaydet, giriş yap ve program sayfasına git
  if (gecerli == true) {
    var kullanicilar = kullanicilariOku();

    kullanicilar.push({
      kullanici: kullanici,
      ad: ad,
      sifre: sifre
    });

    kullanicilariKaydet(kullanicilar);
    girisYap(kullanici);
    window.location.href = "program-ekle.html";
  }
});
