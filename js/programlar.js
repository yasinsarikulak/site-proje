
girisZorunlu();

var tablo = document.getElementById("program-listesi");
var bosSatir = document.getElementById("bos-satir");
var duzenleKutusu = document.getElementById("duzenle-kutusu");
var duzenleFormu = document.getElementById("duzenle-formu");
var iptalButonu = document.getElementById("iptal-butonu");

var program = programOku();

var duzenlenenId = null;

function tabloyuYenile() {
  listeyiCiz(tablo, program, bosSatir, egzersizSil, egzersizDuzenle);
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
