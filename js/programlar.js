
girisZorunlu();

var tablo = document.getElementById("program-listesi");
var bosSatir = document.getElementById("bos-satir");
var duzenleKutusu = document.getElementById("duzenle-kutusu");
var duzenleFormu = document.getElementById("duzenle-formu");
var iptalButonu = document.getElementById("iptal-butonu");

var program = programOku();

var duzenlenenId = null;


var kasAnahtarlari = {
  "Göğüs": "gogus",
  "Omuz": "omuz",
  "Kol": "kol",
  "Karın": "karin",
  "Bacak": "bacak",
  "Sırt": "sirt"
};

var seciliGun = "Tüm Hafta";
var gunler = ["Tüm Hafta", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
var gunButonlari = document.getElementById("gun-butonlari");
var kasOzet = document.getElementById("kas-ozet");

function kaslariGoster() {
  var calisan = [];

  for (var i = 0; i < program.length; i++) {
    if (seciliGun == "Tüm Hafta" || program[i].gun == seciliGun) {
      var kas = program[i].kas;

      if (kas == undefined) {
        kas = kasGrubuBul(program[i].ad);
      }

      if (calisan.indexOf(kas) == -1) {
        calisan.push(kas);
      }
    }
  }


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

  if (calisan.length == 0) {
    kasOzet.textContent = seciliGun + " için egzersiz yok.";
  } else {
    kasOzet.textContent = seciliGun + " çalışan kaslar: " + calisan.join(", ");
  }
}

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

for (var g = 0; g < gunler.length; g++) {
  gunButonlari.appendChild(butonOlustur(gunler[g], "gun-butonu", gunler[g], gunSec));
}

function tabloyuYenile() {
  listeyiCiz(tablo, program, bosSatir, egzersizSil, egzersizDuzenle);
  kaslariGoster();
}

function formuKapat() {
  duzenleKutusu.className = "kutu gizli";
  duzenlenenId = null;
}

function egzersizSil(id) {
  var onay = confirm("Bu egzersizi silmek istiyor musunuz?");

  if (onay == false) {
    return;
  }

  var yeniListe = [];
  for (var i = 0; i < program.length; i++) {
    if (program[i].id != id) {
      yeniListe.push(program[i]);
    }
  }

  program = yeniListe;
  programKaydet(program);


  if (duzenlenenId == id) {
    formuKapat();
  }

  tabloyuYenile();
}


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

iptalButonu.addEventListener("click", formuKapat);

tabloyuYenile();
gunSec("Tüm Hafta");
