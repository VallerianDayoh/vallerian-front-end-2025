// Asynchronous & Synchronous Programming in JavaScript

// // Synchronous -> single thread -> blocking -> line by line execution
// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3"); //Jika proses memakan waktu yang lama, proses selanjutnya menunggu
// console.log("Proses 4");

// Asynchronous -> multi thread -> non-blocking -> parallel execution

// 1. Parallel
// setTimeout(() => {
//     console.log("Proses 1");
// }, 1000); //Proses 1 menunggu 1 detik, proses selanjutnya tetap berjalan
// setTimeout(() => {
//     console.log("Proses 2");
// }, 2000); //Proses 2 menunggu 2 detik, proses selanjutnya tetap berjalan
// setTimeout(() => {
//     console.log("Proses 3");
// }, 3000); //Proses 3 menunggu 3 detik, proses selanjutnya tetap berjalan
// setTimeout(() => {
//     console.log("Proses 4");
// }, 4000); //Proses 4 menunggu 4 detik, proses selanjutnya tetap berjalan

// perbedaan pararel dan concurrent
// paralel -> terjadi bersamaan
// concurrent -> terjadi bergantian

// 2. Concurrent
//callback 
// setTimeout(() => {
//     console.log("Proses 1");
//     setTimeout(() => {
//         console.log("Proses 2");
//         setTimeout(() => {
//             console.log("Proses 3");
//             setTimeout(() => {
//                 console.log("Proses 4");
//             }, 1000);
//         }, 1000);
//     }, 1000);
// }, 1000); //Proses 1 menunggu 1 detik, proses selanjutnya menunggu proses 1 selesai


//Callback Hell -> kode sulit dibaca dan dipelihara
//Solusi: Promise, Async/Await

//Promise
//Promise adalah objek yang mewakili keberhasilan atau kegagalan operasi asynchronous
//Promise memiliki 3 state: pending, fulfilled, rejected

// let condition = true; //Ubah nilai ini untuk melihat hasilnya
// const newPromise = new Promise((resolve, reject) => {
//     if (condition) {
//         resolve("Promise fulfilled");
//     } else {
//         reject("Promise rejected");
//     }
// });

// // Cara menggunakan Promise
// // 1. then() dan catch()
// newPromise
//     .then((result) => `${result}!!!`)
//     .then((result2) => console.log(result2))
//     .catch((error) => console.log(error))

// 2. async/await   
// Harus buat didalam function

// const getPromise = async() => {
//     try {
//         const result = await newPromise;
//     console.log(result);
//     } catch (error) {
//         console.log(error);
//     }
// };
// getPromise();


//Simulasi fetch data API dari JSONPlaceholder
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())
//     .then((json) => console.log(json));

// diubah menjadi async/await
const fetchData = async() => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    // tampilkan name dari setiap user
    data.forEach(user => {
        console.log(user.name);
    });
};

fetchData();

// pakai try catch
const fetchDataTryCatch = async() => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const json = await response.json();
        // tampilkan name dari setiap user
        json.forEach(user => {
            console.log(user.name);
        });
    } catch (error) {
        console.log(error);
    };
};

fetchDataTryCatch();

// pakai destructuring pada name
const fetchDataDestructuring = async() => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        // tampilkan name dari setiap user menggunakan destructuring
        data.forEach(({ name }) => {
            console.log(name);
        });
    } catch (error) {
        console.log(error);
    };
};

fetchDataDestructuring();
