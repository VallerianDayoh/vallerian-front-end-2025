//IIFE & Callback Function (Self executing anonymous function)

// 1. IIFE (Immediately Invoked Function Expression)
(function() {
    console.log("This is an IIFE");
})();

(function(){
    console.log("This is another IIFE");
})();

//with parameter & argument
(function(fullName, gender){
    console.log("Hello! " + (gender === "male" ? "Mr." : "Ms.") + " " + fullName);
})("Vallerian Dayoh", "male");

// Assign ke variable
let output = (function(fullName){
    return "Hello! " + fullName;
})("Vallerian Dayoh");

console.log(output);

// 2. Callback Function
// Function based into another function as an argument
function greetings(callback){
    let output = callback("Vallerian Dava");
    return output;
}
// Function as args must be a anonymous function
let output2 = greetings(function(fullName){
    return "Hello! " + fullName;
});

console.log(output2);


// Exercise #01

// Hitung BMI menggunakan IIFE
let hasilBMI = (function(berat, tinggi){
    let bmi = berat / (tinggi * tinggi);
    let kategoriBMI = (bmi >= 25) ? "Kelebihan berat badan" : "Berat badan normal";
    return "BMI anda : " + bmi + ", " + "Kategori BMI: " + kategoriBMI;
})(70, 1.75);

console.log(hasilBMI);

// Hitung BMI pakai callback function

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
