// Meeting 11
// Rest Parameter & Spread Operato
// Semua code dalam bahasa indonesia

//1. Rest Parameter

// Sebelum Menggunakan rest parameter
const funct1 = (param1, param2, param3) => {
    let array = [param1, param2, param3];
    let result = 0;
    array.forEach((item) => (result += item));
    console.log(result);
}

funct1(1, 2, 3);

// Setelah Menggunakan rest parameter
const funct2 = (...rest) => {
    let result = 0;
    rest.forEach((item) => (result += item));
    console.log(result);
}

funct2(1, 2, 3);

const funct3 = (param1, param2, ...rest) => {
    let array = [param1, param2, ...rest];
    let result = 0;
    array.forEach((item) => (result += item));
    console.log(result);
}

funct3(1,2,3,4,5,6,7,8,9);

let a = 1+2+3+4+5+6+7+8+9;
console.log(a);

// 2. Spread Operator

// Sebelum Menggunakan Spread Operator
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log(...numbers);

//Kegunaan Spread Operator pada array
//1. Duplikasi array
const numbers2 = [...numbers];
console.log(numbers2);
//2. Menggabungkan array
let num1 = [1,2,3];
let num2 = [4,5,6];
let num3 = [7,8,9];

// cara lama
let combineNum1 = num1.concat(num2).concat(num3);
console.log(combineNum1);

// cara baru
let combineNum2 = [...num1, ...num2, ...num3];
console.log(combineNum2);

//Kegunaan Spread Operator pada object
//1. Duplikasi object
const student = {
    name: "John",
    status: "active"
};

const student2 = {...student, address: "Manado"};
console.log(student2);

//2. Menggabungkan object
const obj1 = {a:1, b:2};
const obj2 = {c:3, d:4};

const combineObj = {...obj1, ...obj2};
console.log(combineObj);
