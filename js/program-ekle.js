
// Giriş yapılmadıysa giriş sayfasına yönlendir
girisZorunlu();

var form = document.getElementById("egzersiz-formu");
var tablo = document.getElementById("egzersiz-listesi");
var bosSatir = document.getElementById("bos-satir");


var program = programOku();
listeyiCiz(tablo, program, bosSatir);

form.addEventListener("submit", function (olay) {
 
  olay.preventDefault();

  var egzersiz = {
    id: Date.now(),
    gun: document.getElementById("gun").value,
    ad: document.getElementById("egzersiz").value,
    kas: kasGrubuBul(document.getElementById("egzersiz").value),
    set: document.getElementById("set").value,
    tekrar: document.getElementById("tekrar").value
  };

  program.push(egzersiz);
  programKaydet(program);
  listeyiCiz(tablo, program, bosSatir);


  form.reset();
});
