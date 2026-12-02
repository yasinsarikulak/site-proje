// Programlarım sayfası: egzersizleri listeler, düzenler ve siler.
// Ortak fonksiyonlar ortak.js dosyasında.

var tablo = document.getElementById("program-listesi");
var bosSatir = document.getElementById("bos-satir");
var duzenleKutusu = document.getElementById("duzenle-kutusu");
var duzenleFormu = document.getElementById("duzenle-formu");
var iptalButonu = document.getElementById("iptal-butonu");

var program = programOku();

// Şu an düzenlenen egzersizin id'si (yoksa null)
var duzenlenenId = null;

// Tabloyu yeniden çizer (Düzenle ve Sil butonlarıyla birlikte)
function tabloyuYenile() {
  listeyiCiz(tablo, program, bosSatir, egzersizSil, egzersizDuzenle);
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

// Sayfa açılınca tabloyu çiz
tabloyuYenile();
