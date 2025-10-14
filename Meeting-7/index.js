// JavaScript Conditional & Loop


let nama = ["Vallerian"]

if (nama[0] === "Vallerian") {
  console.log("Nama ditemukan");
}

// Suhu
let suhu = 39;

if (suhu >= 37) {
    console.log("Demam");
} else {
    console.log("Tidak Demam");
}
console.log("Karena Suhu :", suhu, "derajat Celsius");

// Umur
let umur = 25;

// Jika umur 0 - 5 = balita
if (umur >= 0 && umur <= 5) {
    console.log("Balita");
} else if (umur >= 6 && umur <= 11) {
    console.log("Anak-anak");
} else if (umur >= 12 && umur <= 17) {
    console.log("Remaja");
} else if (umur >=18 && umur <= 23){
    console.log("Dewasa Muda");
} else if (umur >= 24 && umur <= 41){
    console.log("Dewasa");
} else {
    console.log("Orang Tua");
}

// Switch & Case
// Switch adalah alternatif dari if-else yang lebih mudah dibaca
let grade = "A";

switch (grade) {
  case "A":
    console.log("Nilai Anda Sangat Baik");
    break;
  case "B":
    console.log("Nilai Anda Baik");
    break;
  case "C":
    console.log("Nilai Anda Cukup");
    break;
  default:
    console.log("Nilai Anda Kurang");
}

let hari = 1

switch (hari) {
    case 1:
        console.log("Hari Senin");
        break;
    case 2:
        console.log("Hari Selasa");
        break;
    case 3:
        console.log("Hari Rabu");
        break;
    case 4:
        console.log("Hari Kamis");
        break;
    case 5:
        console.log("Hari Jumat");
        break;
    case 6:
        console.log("Hari Sabtu");
        break;
    case 7:
        console.log("Hari Minggu");
        break;
    default:
        console.log("Hari tidak valid");
}


// Pakai loop
let kumpulanUmur = [25,26,3,1,56,24];

for (let i = 0; i < kumpulanUmur.length; i++) {
    let umur = kumpulanUmur[i];
    if (umur >= 0 && umur <= 5) {
        console.log("Balita");
    } else if (umur >= 6 && umur <= 11) {
        console.log("Anak-anak");
    } else if (umur >= 12 && umur <= 17) {
        console.log("Remaja");
    } else if (umur >=18 && umur <= 23){
        console.log("Dewasa Muda");
    } else if (umur >= 24 && umur <= 41){
        console.log("Dewasa");
    } else {
        console.log("Orang Tua");
    }
}

// Array
let people = ["John", "Jane", "Mary", "Mark"];

// Menggunakan for-loop
for (let i = 0; i < people.length; i++) {
  console.log(people[i]); // Menampilkan elemen
  if (people[i]==="Jane"){
    break;
  }
}

let nilai = [90, 85, 70, 60, 95];

for (let i = 0; i < nilai.length; i++) {
  if (nilai[i] >= 80) {
    console.log("A");
  } else if (nilai[i] >= 70) {
    console.log("B");
  } else if (nilai[i] >= 60) {
    console.log("C");
  } else {
    console.log("D");
  }
}

// while loop
let i = 0;

while (i <= 10) {
  console.log(i);           
  i++;
}

// do-while loop
let j = 0;

do {
  console.log(j);
  j++;
} while (j <= 10);

// Array Built-in method
let numbers = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(numbers); // Menampilkan panjang array
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

// 1. forEach()
numbers.forEach(function(number) {
  console.log(number);
});


let colors = ["Merah", "Hijau", "Biru", "Kuning"];
colors.forEach(function(element) {
    console.log(element);
});

// 2. map()
let output = colors.map(function(element) {
    return element.toUpperCase();
});

console.log(output);

// 3. filter() adalah untuk memfilter elemen yang memenuhi kondisi tertentu
let filter = numbers.filter(function(element){
    return element > 5;
});
console.log(filter)

let filterWarna = colors.filter(function(element){
    return element === "Merah";
});
console.log(filterWarna)

// 4. find() adalah untuk menemukan elemen pertama yang memenuhi kondisi tertentu
let find = numbers.find(function (element) {
  return element > 1;
});
console.log(find);
