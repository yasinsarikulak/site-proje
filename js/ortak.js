
var anahtar = "fitolProgram";

var kasGruplari = {
  "Barbell Bench Press": "Göğüs",
  "Lat Pulldown": "Sırt",
  "Barbell Squat": "Bacak",
  "Dumbbell Shoulder Press": "Omuz",
  "Barbell Curl": "Kol",
  "Cable Pushdown": "Kol",
  "Plank": "Karın"
};

function kasGrubuBul(egzersizAdi) {
  return kasGruplari[egzersizAdi];
}

function programOku() {
  var veri = localStorage.getItem(anahtar);

  if (veri == null) {
    return [];
  }

  return JSON.parse(veri);
}

function programKaydet(liste) {
  localStorage.setItem(anahtar, JSON.stringify(liste));
}

function hucreEkle(satir, metin) {
  var hucre = document.createElement("td");
  hucre.textContent = metin;
  satir.appendChild(hucre);
}

function butonOlustur(yazi, sinif, id, fonksiyon) {
  var buton = document.createElement("button");
  buton.textContent = yazi;
  buton.className = sinif;
  buton.onclick = function () {
    fonksiyon(id);
  };
  return buton;
}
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
