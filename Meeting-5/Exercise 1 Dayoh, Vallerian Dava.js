// Exercise #01, Dayoh Vallerian Dava

// 1. Hitung BMI menggunakan IIFE
let hasilBMI = (function(berat, tinggi){
    let bmi = berat / (tinggi * tinggi);
    let kategoriBMI = (bmi >= 25) ? "Kelebihan berat badan" : "Berat badan normal";
    return "BMI anda : " + bmi + ", " + "Kategori BMI: " + kategoriBMI;
})(70, 1.75);

console.log(hasilBMI);

// 2. Hitung BMI pakai callback function

function menghitungBMI(callback) {
    let tinggi = 1.75;
    let berat = 70;
    let bmi = callback(tinggi, berat);
    let kategoriBMI = (bmi >= 25) ? "Kelebihan berat kamu badan" : "Berat badan kamu normal";
    return "BMI anda : " + bmi + ", " + "Kategori BMI: " + kategoriBMI;
}

let output3 = menghitungBMI(function(tinggi, berat) {
    return berat / (tinggi * tinggi);
});

console.log(output3);