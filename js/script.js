const tombolMulai = document.getElementById('mulai');
let statusGame = "belum";
const playSection = document.getElementById('play');
const mulaiSection = document.getElementById('mulai');
const tombolTebak = document.getElementById('tebak');
let histori = [];
const tombolRestart = document.getElementById('restart');
let statusJawaban = "salah";
let randomNumber = 0;

playSection.style.display = "none";
mulaiSection.style.display = "flex";

tombolMulai.addEventListener('click', function generateRandomNumber() {
    randomNumber = Math.floor(Math.random() * 100);
    statusGame = "sudah";

    if (statusGame === "sudah") {
        mulaiSection.style.display = "none";
        playSection.style.display = "flex";
    } 

    document.getElementById('random').innerHTML = "?";
});

tombolTebak.addEventListener('click', () => {
    const jawaban = Number(document.getElementById('jawaban').value);
    randomNumber = Number(randomNumber);
    let skor = "belum ditebak";

    if(jawaban === randomNumber) {
        skor = "Selamat, tebakanmu benar!";
        statusJawaban = "benar";
    }else if(jawaban < randomNumber) {
        skor = "Tebakanmu terlalu rendah, coba lagi!";
        statusJawaban = "salah";
    }else if(jawaban > randomNumber) {
        skor = "Tebakanmu terlalu tinggi, coba lagi!";
        statusJawaban = "salah";
    }

    histori.push(skor);

    if(histori.length > 10) {
        histori.shift();
    }

    document.getElementById('histori').innerHTML = histori.join('<br>');

    if(statusJawaban === "benar") {
        return document.getElementById('random').innerHTML = randomNumber;
    }else {
        document.getElementById('random').innerHTML = "?";
    }

    console.log(statusJawaban);
});

tombolRestart.addEventListener('click', () => {
    statusGame = "belum";
    playSection.style.display = "none";
    mulaiSection.style.display = "flex";
    histori = [];
    document.getElementById('histori').innerHTML = "";
    document.getElementById('jawaban').value = "0";
});