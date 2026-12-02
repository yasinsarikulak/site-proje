

var form = document.getElementById("iletisim-formu");
var basariMesaji = document.getElementById("basari-mesaji");


function hataYaz(hataId, mesaj) {
  document.getElementById(hataId).textContent = mesaj;
}

form.addEventListener("submit", function (olay) {

  olay.preventDefault();

  var ad = document.getElementById("ad").value.trim();
  var eposta = document.getElementById("eposta").value.trim();
  var konu = document.getElementById("konu").value;
  var mesaj = document.getElementById("mesaj").value.trim();

  var gecerli = true;


  hataYaz("ad-hata", "");
  hataYaz("eposta-hata", "");
  hataYaz("konu-hata", "");
  hataYaz("mesaj-hata", "");
  basariMesaji.className = "basari gizli";


  if (ad == "") {
    hataYaz("ad-hata", "Ad soyad boş bırakılamaz.");
    gecerli = false;
  } else if (ad.length < 3) {
    hataYaz("ad-hata", "Ad soyad en az 3 karakter olmalı.");
    gecerli = false;
  }

  var at = eposta.indexOf("@");
  var nokta = eposta.lastIndexOf(".");

  if (eposta == "") {
    hataYaz("eposta-hata", "E-posta boş bırakılamaz.");
    gecerli = false;
  } else if (at < 1 || nokta < at + 2 || nokta == eposta.length - 1) {
    hataYaz("eposta-hata", "Geçerli bir e-posta giriniz. Örnek: ad@site.com");
    gecerli = false;
  }


  if (konu == "") {
    hataYaz("konu-hata", "Lütfen bir konu seçiniz.");
    gecerli = false;
  }


  if (mesaj == "") {
    hataYaz("mesaj-hata", "Mesaj boş bırakılamaz.");
    gecerli = false;
  } else if (mesaj.length < 10) {
    hataYaz("mesaj-hata", "Mesaj en az 10 karakter olmalı.");
    gecerli = false;
  }


  if (gecerli == true) {
    basariMesaji.className = "basari";
    form.reset();
  }
});
