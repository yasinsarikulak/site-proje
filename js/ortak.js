// Ortak fonksiyonlar: tüm sayfalar bu dosyayı kullanıyor.

// ---------- Kullanıcı işlemleri ----------

// Kayıtlı kullanıcıları localStorage'dan okur
function kullanicilariOku() {
  var veri = localStorage.getItem("fitolKullanicilar");

  if (veri == null) {
    return [];
  }

  return JSON.parse(veri);
}

// Kullanıcı listesini localStorage'a kaydeder
function kullanicilariKaydet(liste) {
  localStorage.setItem("fitolKullanicilar", JSON.stringify(liste));
}

// Kullanıcı adına göre kullanıcıyı bulur, yoksa null döndürür
function kullaniciBul(kullaniciAdi) {
  var liste = kullanicilariOku();

  for (var i = 0; i < liste.length; i++) {
    if (liste[i].kullanici == kullaniciAdi) {
      return liste[i];
    }
  }

  return null;
}

// Şu an giriş yapmış kullanıcının adını döndürür (kimse yoksa null)
function aktifKullanici() {
  return localStorage.getItem("fitolAktif");
}

// Giriş yapar: kullanıcı adı "aktif kullanıcı" olarak saklanır
function girisYap(kullaniciAdi) {
  localStorage.setItem("fitolAktif", kullaniciAdi);
}

// Çıkış yapar ve giriş sayfasına gider
function cikisYap() {
  localStorage.removeItem("fitolAktif");
  window.location.href = "giris.html";
}

// Giriş yapılmadıysa giriş sayfasına gönderir
function girisZorunlu() {
  if (aktifKullanici() == null) {
    window.location.href = "giris.html";
  }
}

// ---------- Menü ----------

// Menüye bir bağlantı ekler
function menuLinkiEkle(liste, yazi, adres) {
  var li = document.createElement("li");
  var a = document.createElement("a");
  a.textContent = yazi;
  a.href = adres;

  // Açık olan sayfanın bağlantısını vurgula
  if (window.location.href.indexOf(adres) != -1) {
    a.className = "aktif";
  }

  li.appendChild(a);
  liste.appendChild(li);
  return a;
}

// Menünün sonuna giriş durumuna göre bağlantıları ekler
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

// ---------- Form yardımcısı ----------

// Bir alanın altına hata mesajı yazar
function hataYaz(hataId, mesaj) {
  document.getElementById(hataId).textContent = mesaj;
}

// ---------- Program verileri (her kullanıcının kendi programı) ----------

// Her egzersizin hedef kas grubu (egzersiz seçilince otomatik belirlenir)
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

// Egzersiz adına göre kas grubunu döndürür
function kasGrubuBul(egzersizAdi) {
  return kasGruplari[egzersizAdi];
}

// Programın saklanacağı anahtar, kullanıcı adına göre değişir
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

// Egzersiz listesini giriş yapan kullanıcı için kaydeder
function programKaydet(liste) {
  localStorage.setItem(programAnahtari(), JSON.stringify(liste));
}

// ---------- Tablo işlemleri ----------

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

// Sayfa açılınca menüyü giriş durumuna göre güncelle
menuyuGuncelle();
