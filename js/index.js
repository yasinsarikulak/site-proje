// Ana sayfa: giriş yapan kullanıcı için özet istatistikleri gösterir.
// Ortak fonksiyonlar ortak.js dosyasında.

var kullanici = aktifKullanici();
var mesaj = document.getElementById("istatistik-mesaj");
var kutular = document.getElementById("istatistik-kutular");
var heroButon = document.getElementById("hero-buton");

if (kullanici == null) {
  // Giriş yapılmamışsa istatistik yerine bir yönlendirme mesajı göster
  mesaj.innerHTML = "Özetinizi görmek için <a href='giris.html'>giriş yapın</a> ya da <a href='kayit.html'>kayıt olun</a>.";
} else {
  var uye = kullaniciBul(kullanici);
  var program = programOku();
  var gunler = [];
  var toplamSet = 0;

  // Egzersizleri gez: farklı günleri ve toplam set sayısını hesapla
  for (var i = 0; i < program.length; i++) {
    if (gunler.indexOf(program[i].gun) == -1) {
      gunler.push(program[i].gun);
    }
    toplamSet = toplamSet + Number(program[i].set);
  }

  var isim = kullanici;
  if (uye != null) {
    isim = uye.ad;
  }

  mesaj.textContent = "Merhaba " + isim + ", programının özeti:";
  document.getElementById("stat-egzersiz").textContent = program.length;
  document.getElementById("stat-gun").textContent = gunler.length;
  document.getElementById("stat-set").textContent = toplamSet;
  kutular.className = "istatistik-izgara";

  // Giriş yapan kullanıcıya "Kayıt Ol" yerine "Programlarım" butonu göster
  heroButon.textContent = "Programlarım";
  heroButon.href = "programlar.html";
}
