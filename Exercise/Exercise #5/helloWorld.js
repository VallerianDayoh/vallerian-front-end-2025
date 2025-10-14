// Exercise #5
// Dayoh, Vallerian Dava

// 1.

function helloWorld() { // Fungsi ini mengembalikan sebuah Promise yang akan diselesaikan setelah 2 detik
    return new Promise((resolve) => { // line ini mengembalikan sebuah Promise
        setTimeout(() => { // Fungsi ini menunda eksekusi selama 2 detik
            resolve("Hello World!");// Setelah 2 detik, Promise diselesaikan dengan mengembalikan string "Hello World!"
        }, 2000); 
    });
}

export default helloWorld; // Mengekspor fungsi helloWorld agar dapat digunakan di file lain
