// İletişim sayfası: form doğrulama (validation)

var form = document.getElementById("iletisim-formu");
var basariMesaji = document.getElementById("basari-mesaji");

form.addEventListener("submit", function (olay) {
  // Sayfanın yenilenmesini engelle, kontrolü biz yapacağız
  olay.preventDefault();

  var ad = document.getElementById("ad").value.trim();
  var eposta = document.getElementById("eposta").value.trim();
  var konu = document.getElementById("konu").value;
  var mesaj = document.getElementById("mesaj").value.trim();

  // Her şey doğru kabul edilir, hata bulunursa false yapılır
  var gecerli = true;

  // Önce eski hata mesajlarını temizle
  hataYaz("ad-hata", "");
  hataYaz("eposta-hata", "");
  hataYaz("konu-hata", "");
  hataYaz("mesaj-hata", "");
  basariMesaji.className = "basari gizli";

  // Ad soyad kontrolü
  if (ad == "") {
    hataYaz("ad-hata", "Ad soyad boş bırakılamaz.");
    gecerli = false;
  } else if (ad.length < 3) {
    hataYaz("ad-hata", "Ad soyad en az 3 karakter olmalı.");
    gecerli = false;
  }

  // E-posta kontrolü: @ işareti olmalı ve ondan sonra nokta gelmeli
  var at = eposta.indexOf("@");
  var nokta = eposta.lastIndexOf(".");

  if (eposta == "") {
    hataYaz("eposta-hata", "E-posta boş bırakılamaz.");
    gecerli = false;
  } else if (at < 1 || nokta < at + 2 || nokta == eposta.length - 1) {
    hataYaz("eposta-hata", "Geçerli bir e-posta giriniz. Örnek: ad@site.com");
    gecerli = false;
  }

  // Konu kontrolü
  if (konu == "") {
    hataYaz("konu-hata", "Lütfen bir konu seçiniz.");
    gecerli = false;
  }

  // Mesaj kontrolü
  if (mesaj == "") {
    hataYaz("mesaj-hata", "Mesaj boş bırakılamaz.");
    gecerli = false;
  } else if (mesaj.length < 10) {
    hataYaz("mesaj-hata", "Mesaj en az 10 karakter olmalı.");
    gecerli = false;
  }

  // Hata yoksa başarı mesajını göster ve formu temizle
  if (gecerli == true) {
    basariMesaji.className = "basari";
    form.reset();
  }
});
