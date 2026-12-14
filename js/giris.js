
var form = document.getElementById("giris-formu");

form.addEventListener("submit", function (olay) {
  olay.preventDefault();

  var kullanici = document.getElementById("kullanici").value.trim().toLowerCase();
  var sifre = document.getElementById("sifre").value;

  hataYaz("giris-hata", "");

  var uye = kullaniciBul(kullanici);


  if (uye == null || uye.sifre != sifre) {
    hataYaz("giris-hata", "Kullanıcı adı veya şifre hatalı.");
  } else {
    girisYap(kullanici);
    window.location.href = "programlar.html";
  }
});
