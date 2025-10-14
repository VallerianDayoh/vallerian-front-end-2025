// Exercise #5
// Dayoh, Vallerian Dava

import helloWorld from './helloWorld.js';

async function messages() {
    const msg = await helloWorld();
    console.log(msg);
}

messages();

// 1. Mengapa kita perlu menambahkan await di dalam messages?
// Karena helloWorld() mengembalikan sebuah Promise, kita perlu menunggu hingga Promise tersebut diselesaikan untuk mendapatkan hasilnya.

// 2. Apa yang terjadi jika await dihapus?
// Jika await dihapus, msg akan berisi Promise itu sendiri, bukan hasil dari Promise tersebut.

// 3. Mengapa kita perlu menggunakan export dan import di sini?
// Kita perlu menggunakan export dan import agar dapat menggunakan fungsi helloWorld di file lain.