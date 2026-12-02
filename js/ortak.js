// Ortak fonksiyonlar: birden fazla sayfa bu dosyayı kullanıyor.

var anahtar = "fitolProgram";

// Her egzersizin hedef kas grubu (egzersiz seçilince otomatik belirlenir)
var kasGruplari = {
  "Barbell Bench Press": "Göğüs",
  "Lat Pulldown": "Sırt",
  "Barbell Squat": "Bacak",
  "Dumbbell Shoulder Press": "Omuz",
  "Barbell Curl": "Kol",
  "Cable Pushdown": "Kol",
  "Plank": "Karın"
};

// Egzersiz adına göre kas grubunu döndürür
function kasGrubuBul(egzersizAdi) {
  return kasGruplari[egzersizAdi];
}

// Kayıtlı egzersizleri localStorage'dan okur
function programOku() {
  var veri = localStorage.getItem(anahtar);

  if (veri == null) {
    return [];
  }

  return JSON.parse(veri);
}

// Egzersiz listesini localStorage'a kaydeder
function programKaydet(liste) {
  localStorage.setItem(anahtar, JSON.stringify(liste));
}

// Satıra bir hücre (td) ekler
function hucreEkle(satir, metin) {
  var hucre = document.createElement("td");
  hucre.textContent = metin;
  satir.appendChild(hucre);
}

// Tıklanınca fonksiyonu çalıştıran bir buton oluşturur
function butonOlustur(yazi, sinif, id, fonksiyon) {
  var buton = document.createElement("button");
  buton.textContent = yazi;
  buton.className = sinif;
  buton.onclick = function () {
    fonksiyon(id);
  };
  return buton;
}

// Bir egzersiz için tablo satırı oluşturur.
// silFonk ve duzenleFonk verilirse satırın sonuna Düzenle ve Sil butonları eklenir.
function satirOlustur(egzersiz, silFonk, duzenleFonk) {
  var satir = document.createElement("tr");

  hucreEkle(satir, egzersiz.gun);
  hucreEkle(satir, egzersiz.ad);
  hucreEkle(satir, egzersiz.kas);
  hucreEkle(satir, egzersiz.set);
  hucreEkle(satir, egzersiz.tekrar);

  if (silFonk != undefined) {
    var islemHucresi = document.createElement("td");
    islemHucresi.appendChild(butonOlustur("Düzenle", "buton-kucuk", egzersiz.id, duzenleFonk));
    islemHucresi.appendChild(butonOlustur("Sil", "buton-kucuk buton-sil", egzersiz.id, silFonk));
    satir.appendChild(islemHucresi);
  }

  return satir;
}

// Listeyi tabloya yazar. Liste boşsa "henüz egzersiz yok" satırını gösterir
function listeyiCiz(tablo, liste, bosSatir, silFonk, duzenleFonk) {
  tablo.innerHTML = "";

  if (liste.length == 0) {
    tablo.appendChild(bosSatir);
  } else {
    for (var i = 0; i < liste.length; i++) {
      var satir = satirOlustur(liste[i], silFonk, duzenleFonk);
      tablo.appendChild(satir);
    }
  }
}
