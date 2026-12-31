
function kullanicilariOku() {
  var veri = localStorage.getItem("fitolKullanicilar");

  if (veri == null) {
    return [];
  }

  return JSON.parse(veri);
}

function kullanicilariKaydet(liste) {
  localStorage.setItem("fitolKullanicilar", JSON.stringify(liste));
}

function kullaniciBul(kullaniciAdi) {
  var liste = kullanicilariOku();

  for (var i = 0; i < liste.length; i++) {
    if (liste[i].kullanici == kullaniciAdi) {
      return liste[i];
    }
  }

  return null;
}

function aktifKullanici() {
  return localStorage.getItem("fitolAktif");
}

function girisYap(kullaniciAdi) {
  localStorage.setItem("fitolAktif", kullaniciAdi);
}

function cikisYap() {
  localStorage.removeItem("fitolAktif");
  window.location.href = "giris.html";
}

function girisZorunlu() {
  if (aktifKullanici() == null) {
    window.location.href = "giris.html";
  }
}


function menuLinkiEkle(liste, yazi, adres) {
  var li = document.createElement("li");
  var a = document.createElement("a");
  a.textContent = yazi;
  a.href = adres;

  if (window.location.href.indexOf(adres) != -1) {
    a.className = "aktif";
  }

  li.appendChild(a);
  liste.appendChild(li);
  return a;
}

function menuyuGuncelle() {
  var liste = document.querySelector("header nav ul");

  if (liste == null) {
    return;
  }

  var kullanici = aktifKullanici();

  if (kullanici == null) {
    menuLinkiEkle(liste, "Giriş Yap", "giris.html");
    menuLinkiEkle(liste, "Kayıt Ol", "kayit.html");
  } else {
    var bilgi = document.createElement("li");
    var uye = kullaniciBul(kullanici);
    bilgi.className = "kullanici";

    if (uye != null) {
      bilgi.textContent = "Merhaba, " + uye.ad;
    } else {
      bilgi.textContent = "Merhaba, " + kullanici;
    }

    liste.appendChild(bilgi);

    var cikis = menuLinkiEkle(liste, "Çıkış", "#");
    cikis.onclick = function (olay) {
      olay.preventDefault();
      cikisYap();
    };
  }
}


function hataYaz(hataId, mesaj) {
  document.getElementById(hataId).textContent = mesaj;
}


var kasGruplari = {
  "Barbell Bench Press": "Göğüs",
  "Lat Pulldown": "Sırt",
  "Barbell Squat": "Bacak",
  "Dumbbell Shoulder Press": "Omuz",
  "Barbell Curl": "Kol",
  "Cable Pushdown": "Kol",
  "Plank": "Karın",
  "Deadlift": "Sırt",
  "Push Up": "Göğüs",
  "Dumbbell Lateral Raise": "Omuz",
  "Crunch": "Karın"
};

function kasGrubuBul(egzersizAdi) {
  return kasGruplari[egzersizAdi];
}


function programAnahtari() {
  var kullanici = aktifKullanici();

  if (kullanici == null) {
    kullanici = "misafir";
  }

  return "fitolProgram_" + kullanici;
}

// Giriş yapan kullanıcının egzersizlerini localStorage'dan okur
function programOku() {
  var veri = localStorage.getItem(programAnahtari());

  if (veri == null) {
    return [];
  }

  return JSON.parse(veri);
}

function programKaydet(liste) {
  localStorage.setItem(programAnahtari(), JSON.stringify(liste));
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

// Sayfa açılınca menüyü giriş durumuna göre güncelle
menuyuGuncelle();
