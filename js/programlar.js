// Programlarım sayfası: egzersizleri listeler, düzenler ve siler.
// Ortak fonksiyonlar ortak.js dosyasında.

// Giriş yapılmadıysa giriş sayfasına yönlendir
girisZorunlu();

var tablo = document.getElementById("program-listesi");
var bosSatir = document.getElementById("bos-satir");
var duzenleKutusu = document.getElementById("duzenle-kutusu");
var duzenleFormu = document.getElementById("duzenle-formu");
var iptalButonu = document.getElementById("iptal-butonu");

var program = programOku();

// Şu an düzenlenen egzersizin id'si (yoksa null)
var duzenlenenId = null;

// Kas grubu adı (programda kayıtlı) -> görseldeki katman adı
var kasAnahtarlari = {
  "Göğüs": "gogus",
  "Omuz": "omuz",
  "Kol": "kol",
  "Karın": "karin",
  "Bacak": "bacak",
  "Sırt": "sirt"
};

// Kas haritasında şu an seçili gün ("Tüm Hafta" ya da bir gün adı)
var seciliGun = "Tüm Hafta";
var gunler = ["Tüm Hafta", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
var gunButonlari = document.getElementById("gun-butonlari");
var kasOzet = document.getElementById("kas-ozet");

// Seçili güne göre çalışan kasları kırmızı gösterir
function kaslariGoster() {
  var calisan = [];

  for (var i = 0; i < program.length; i++) {
    if (seciliGun == "Tüm Hafta" || program[i].gun == seciliGun) {
      var kas = program[i].kas;

      // Eski kayıtlarda kas bilgisi yoksa egzersiz adından bul
      if (kas == undefined) {
        kas = kasGrubuBul(program[i].ad);
      }

      if (calisan.indexOf(kas) == -1) {
        calisan.push(kas);
      }
    }
  }

  // Her kas katmanını aç ya da kapat
  var katmanlar = document.querySelectorAll(".kas-katman");

  for (var j = 0; j < katmanlar.length; j++) {
    var katmanAdi = katmanlar[j].getAttribute("data-kas");
    katmanlar[j].className = "kas-katman";

    for (var k = 0; k < calisan.length; k++) {
      if (kasAnahtarlari[calisan[k]] == katmanAdi) {
        katmanlar[j].className = "kas-katman acik";
      }
    }
  }

  // Altına çalışan kas gruplarını yaz
  if (calisan.length == 0) {
    kasOzet.textContent = seciliGun + " için egzersiz yok.";
  } else {
    kasOzet.textContent = seciliGun + " çalışan kaslar: " + calisan.join(", ");
  }
}

// Gün butonuna basılınca çalışır
function gunSec(gun) {
  seciliGun = gun;

  var butonlar = gunButonlari.querySelectorAll("button");
  for (var i = 0; i < butonlar.length; i++) {
    if (butonlar[i].textContent == gun) {
      butonlar[i].className = "gun-butonu gun-aktif";
    } else {
      butonlar[i].className = "gun-butonu";
    }
  }

  kaslariGoster();
}

// Gün butonlarını oluştur
for (var g = 0; g < gunler.length; g++) {
  gunButonlari.appendChild(butonOlustur(gunler[g], "gun-butonu", gunler[g], gunSec));
}

// Tabloyu yeniden çizer (Düzenle ve Sil butonlarıyla birlikte) ve kas haritasını günceller
function tabloyuYenile() {
  listeyiCiz(tablo, program, bosSatir, egzersizSil, egzersizDuzenle);
  kaslariGoster();
}

// Düzenleme formunu gizler
function formuKapat() {
  duzenleKutusu.className = "kutu gizli";
  duzenlenenId = null;
}

// SİLME: Sil butonuna basılınca çalışır
function egzersizSil(id) {
  var onay = confirm("Bu egzersizi silmek istiyor musunuz?");

  if (onay == false) {
    return;
  }

  // Silinecek egzersiz hariç diğerlerini yeni listeye koy
  var yeniListe = [];
  for (var i = 0; i < program.length; i++) {
    if (program[i].id != id) {
      yeniListe.push(program[i]);
    }
  }

  program = yeniListe;
  programKaydet(program);

  // Silinen egzersiz düzenleniyorsa formu kapat
  if (duzenlenenId == id) {
    formuKapat();
  }

  tabloyuYenile();
}

// GÜNCELLEME 1. adım: Düzenle butonuna basılınca egzersiz bilgileri forma doldurulur
function egzersizDuzenle(id) {
  for (var i = 0; i < program.length; i++) {
    if (program[i].id == id) {
      document.getElementById("d-gun").value = program[i].gun;
      document.getElementById("d-egzersiz").value = program[i].ad;
      document.getElementById("d-set").value = program[i].set;
      document.getElementById("d-tekrar").value = program[i].tekrar;
    }
  }

  duzenlenenId = id;
  duzenleKutusu.className = "kutu";
  duzenleKutusu.scrollIntoView();
}

// GÜNCELLEME 2. adım: Kaydet butonuna basılınca egzersiz güncellenir
duzenleFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();

  for (var i = 0; i < program.length; i++) {
    if (program[i].id == duzenlenenId) {
      program[i].gun = document.getElementById("d-gun").value;
      program[i].ad = document.getElementById("d-egzersiz").value;
      program[i].kas = kasGrubuBul(program[i].ad);
      program[i].set = document.getElementById("d-set").value;
      program[i].tekrar = document.getElementById("d-tekrar").value;
    }
  }

  programKaydet(program);
  tabloyuYenile();
  formuKapat();
});

// İptal butonu formu kapatır
iptalButonu.addEventListener("click", formuKapat);

// Sayfa açılınca tabloyu çiz ve "Tüm Hafta" butonunu seç
tabloyuYenile();
gunSec("Tüm Hafta");
