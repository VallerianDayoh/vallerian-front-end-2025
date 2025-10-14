//variable & operators

// 1. JavaScript Variables
// let & const muncul di v.es6

// let fullName = "Vallerian Dayoh"; //camel case
// let full_name = "John Doe"; //snake case
// let FULLNAME = "John Doe"; //pascal case

// console.log(fullName);
// // Tipe data
// // perbedaan const dan let
// // const tidak bisa diubah, let bisa diubah
// let gender = "Laki-laki"; //string
// let age = 30; //number integer
// let weight = 70.5; //number float
// let isStudent = false; //boolean
// let hobbies = ["Reading", "Gaming", "Traveling"]; //array
// let grade = null; //null
// let address; //undefined

// console.log(gender, age, weight, isStudent, hobbies, grade, address);

//Script diatas di-comment-kan karena bentrok dengan yang dibawah!

// 2. JavaScript Operators
// a. Arithmetic Operators
let a = 10;
let b = 5;
console.log("hasil dari penjumlahan: " + (a + b)); // Penjumlahan
console.log("hasil dari pengurangan: " + (a - b)); // Pengurangan
console.log("hasil dari perkalian: " + (a * b)); // Perkalian
console.log("hasil dari pembagian: " + (a / b)); // Pembagian
console.log("hasil dari modulus: " + (a % b)); // Modulus
console.log("hasil dari dipangkatkan: " + (a ** b)); // dipangkatkan

// Mini exercise
// Buatlah program yang menghitung luas segitiga 
let alas = 5;
let tinggi = 5;
let luas = 0.5 * alas * tinggi;
console.log("Luas segitiga: " + luas);

// b. Assignment Operators (=, +=, -=, *=, /=, %=)
let bilangan = 5;
bilangan = bilangan + 10; // Penambahan
bilangan += 10; // Penambahan
console.log(bilangan);

// c. String Operators (+) string concatenation 

let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log("Nama Lengkap: " + fullName);

// d. Relational Operators (==, ===, !=, !==, >, <, >=, <=)
let bil1 = 10
let bil2 = "10"
let bil3 = 20
console.log(bil1 == bil2); // true, karena nilainya sama walau tipe data berbeda
console.log(bil1 === bil2); // false, karena tipe data berbeda (number vs string)
console.log(bil1 != bil3); // true, karena nilainya berbeda
console.log(bil1 !== bil3); // true, karena tipe data berbeda (number vs string)
console.log(bil1 > bil3); // false, karena bil1 lebih kecil dari bil3
console.log(bil1 < bil3); // true, karena bil1 lebih kecil dari bil3
console.log(bil1 >= bil2); // true, karena bil1 lebih besar dari bil2
console.log(bil1 <= bil2); // true, karena bil1 lebih kecil dari bil2

// e. Logical Operators (&&, ||, !)

console.log(true && true); // true
console.log(true && false); // false
console.log(false && true); // false
console.log(false && false); // false

console.log(true || true); // true
console.log(true || false); // true
console.log(false || true); // true
console.log(false || false); // false

console.log(!true); // false

// f. Ternary Operators
let age = 20;
let isEligible = (age >= 18) ? "Bisa buat KTP" : "belum bisa buat KTP";
console.log(isEligible);

// Mini Exercise (Program yang menghitung BMI)

let beratBadan = 60; // dalam kg
let tinggiBadan = 1.70; // dalam meter
let bmi = beratBadan / (tinggiBadan ** 2);
console.log("BMI: " + bmi);

// Jika bmi lebih besar dari 25
if (bmi > 25) {
    console.log("Kelebihan berat badan");
} else {
    console.log("Berat badan normal");
}

let bmiCategory = (bmi >= 25) ? "Kelebihan berat badan" : "Berat badan normal";
console.log("Kategori BMI: " + bmiCategory);
