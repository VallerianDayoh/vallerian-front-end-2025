// Meeting 4 - JavaScript Function

// Function declaration
function greet() {
    console.log("Hello, Joshua!");
}

greet()

// Function expression
const greet1 = function() {
    console.log("Hello, Vallerian!");
};

greet1();

// Function with return value (output) and argument (input)

//              parameter
function greet2(fullName) {
    return "Hello, " + fullName + "!";
}

//                      argument
let greeting = greet2("Vallerian Dava Dayoh");
console.log(greeting);

console.log(greet2("Vallerian Dava Dayoh"));


// Global, Local, Block Scope Variable
let global = "I am a global variable"; // Global

function localScope() {
    let local = "I am a local variable"; // Local
    console.log(local);
    if (true) {
        let block = "I am a block variable"; // Block
        console.log(block);
    }

}

console.log(global);
localScope();

// fungsi yang menghitung bmi 

function hitungBMI(berat, tinggi) {
    let bmi = berat / (tinggi * tinggi);

    // Pakai ternary operators
    let bmiCategory = (bmi >= 25) ? "Kelebihan berat badan" : "Berat badan normal";
        return "BMI anda : " + bmi + ", " + "Kategori BMI: " + bmiCategory;

    // // Pakai If Else
    // if (bmi < 18.5) {
    //     return "BMI anda : " + bmi + ", " + "Kekurangan berat badan";
    // } else if (bmi >= 18.5 && bmi < 24.9) {
    //     return "BMI anda : " + bmi + ", " + "Berat badan normal";
    // } else {
    //     return "BMI anda : " + bmi + ", " + "Kelebihan berat badan";
    // }
}

// Function expression
let hasil = hitungBMI(60, 1.70);
console.log(hasil);

// Pelajari tentang IIFE & Callback Function
