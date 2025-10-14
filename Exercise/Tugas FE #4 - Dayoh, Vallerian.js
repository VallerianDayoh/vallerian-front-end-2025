// Exercise 4 - Dayoh, Vallerian Dava
//Ubahlah syntax ES5 berikut ke dalam ES6

//1
// function calculateAge(birthYear){
// 	return 2019 - birthYear;
// }

// function yearUntilRetirement(object){
// 	var age = calculateAge(object.year);
// 	var retirement = 60 - age;
// 	if(retirement > 0){
//     	console.log(object.firstName + ' retires in '+ retirement + ' years');
// 	} else {
//     	console.log(object.firstName + ' is already retired.');
// 	}
// }

// yearUntilRetirement({year: 1987, firstName: 'John'});

// No.1 versi ES6

// function calculateAge digunakan untuk menghitung umur seseorang berdasarkan tahun lahirnya
const calculateAge = birthYear => 2019 - birthYear;
console.log(calculateAge(1987));


// function yearUntilRetirement digunakan untuk menghitung sisa tahun hingga pensiun berdasarkan umur yang telah dihitung dari function calculateAge
const yearUntilRetirement = object => {
    let age = calculateAge(object.year);
    let retirement = 60 - age;
    // jika sisa tahun pensiun lebih dari 0, maka akan menampilkan pesan berapa tahun lagi seseorang akan pensiun
    if (retirement > 0) {
        console.log(`${object.firstName} retires in ${retirement} years`);
    // jika sisa tahun pensiun kurang dari atau sama dengan 0, maka akan menampilkan pesan bahwa seseorang sudah pensiun
    } else {
        console.log(`${object.firstName} is already retired.`);
    }
};
// memanggil function yearUntilRetirement dengan objek yang berisi tahun lahir dan nama depan seseorang
yearUntilRetirement({ year: 1987, firstName: 'John' });


//2.
// const addNumber = (a, b, c, d, e, f, g) => {
//  	var numbers = [a, b, c, d, e, f, g];
//  	var sum = 0;
//     //Change to map function
//  	for(var i=0;i<numbers.length;i++){
//      		sum += numbers[i];
//  	}
//  	return sum;
//  }

// console.log(addNumber(1,2,3,4,5,6,7));

// No.2 versi ES6
// function addNumber digunakan untuk menjumlahkan beberapa angka yang diberikan sebagai argumen
const addNumber = (a, b, c, d, e, f, g) => {
    const numbers = [a, b, c, d, e, f, g];
    let sum = 0;
    // Ubah ke map function
    numbers.map(number => sum += number);
    return sum;
}
// memanggil function addNumber dengan beberapa angka sebagai argumen dan menampilkan hasil penjumlahannya
console.log(addNumber(1, 2, 3, 4, 5, 6, 7));


//3.

// var phi = 3.14;
// var power = 2;
// var radius = 0;

// var calculateArea = function (obj) {
//   return phi * Math.pow(obj.radius, obj.power);
// };

// radius = 21;
// var area21 = calculateArea({radius: radius, power: 2 });

// radius = 7;
// var area7 = calculateArea({radius: radius, power: 2 });

// console.log('area with 21 radius: ' + area21 + ', and area with 7 radius: ' + area7);

// No.3 versi ES6

// Mendeklarasikan variabel phi, power, dan radius
const phi = 3.14;
const power = 2;
let radius = 0;

// function calculateArea digunakan untuk menghitung luas lingkaran berdasarkan jari-jari yang diberikan dalam objek
const calculateArea = obj => phi * Math.pow(obj.radius, obj.power);
// Menghitung luas lingkaran dengan jari-jari 21
radius = 21;
const area21 = calculateArea({ radius: radius, power: 2 });
// Menghitung luas lingkaran dengan jari-jari 7
radius = 7;
const area7 = calculateArea({ radius: radius, power: 2 });
// Menampilkan hasil luas lingkaran dengan jari-jari 21 dan 7
console.log(`area with 21 radius: ${area21}, and area with 7 radius: ${area7}`);

// 4.
// const makeAjaxRequest = (url, method) => {
// if(!method){
//    	method = 'GET'
// }
// console.log(url, method);
// }

// makeAjaxRequest('www.google.com');

//Ubahlah syntax ES5 berikut ke dalam ES6

// No.4 versi ES6
// function makeAjaxRequest digunakan untuk membuat permintaan AJAX ke URL tertentu dengan metode yang ditentukan (defaultnya adalah 'GET' jika tidak diberikan)
const makeAjaxRequest = (url, method = 'GET') => {
    // Menampilkan URL dan metode permintaan AJAX
    console.log(url, method);
}
// Memanggil function makeAjaxRequest dengan hanya URL, sehingga metode default 'GET' akan digunakan
makeAjaxRequest('www.google.com');


