// Array & Object in JavaScript

// Tanpa array
let student = "Vallerian"
let student1 = "Josh"
let student2 = "Dava"
let student3 = "Rasi"

// Array (element Array di javascript bisa lebih dari satu type data)
let students = ["Vallerian", "Josh", "Dava", "Rasi"];
let random = [1, "Hello", true, null,];
let murid = [student, student1, student2, student3];

// Menampilkan semua isi dari array
console.log(students); 
console.log(random); 

murid[3] = "Jori" // Mengubah nilai index ke-3 menjadi "Jori"
console.log(murid[3]); // Menampilkan isi array menggunakan index
console.log(murid.length); // Menampilkan panjang array

// Akses element terakhir dalam array
console.log(murid[murid.length - 1]); // Menampilkan elemen terakhir

// Array Method
let array = [1, 2, 3, "Hello", false, true];
// 1. toString()
console.log(array.toString()); // Menampilkan array sebagai string
// 2. join()
console.log(array.join(" - ")); // Menampilkan array sebagai string dengan pemisah " - "
// 3. pop()
array.pop()
console.log(array); // Menghapus elemen terakhir dari array
// 4. push()
array.push("Michael Jordan");
console.log(array); // Menambahkan elemen baru ke akhir array
// 5. shift()
array.shift();
console.log(array); // Menghapus elemen pertama dari array
// 6. unshift()
array.unshift("Lebron James");
console.log(array); // Menambahkan elemen baru ke awal array
// 7. splice()
array.splice(2, 0, "Kobe Bryant");
console.log(array); // Menambahkan "Kobe Bryant" pada index 2
// 8. slice()
let goatBasket = array.slice(0, 1);
console.log(goatBasket); // Mengambil elemen dari index 0 hingga 1 (tidak termasuk 1)
// 9. Concat
let pemainLegend = ["Magic Johnson", "Larry Bird"];
let arrayGabungan = array.concat(pemainLegend);
console.log(arrayGabungan); // Menggabungkan dua array


// Object JavaScript dalam bahasa indonesia
let mahasiswa = {
    nama: "Vallerian Dava",
    umur: 19,
    jurusan: "Sistem Informasi",
    ipk: 3.75,
    isActive: true,
    address: {
        street: "Jl. Corner",
        city: "Airmadidi",
        province: "Sulawesi Utara"
    },
    sayHello: function() {
        console.log("Halo, nama saya " + mahasiswa.nama);
    }
};

// Mengakses nilai dari object
// Cara 1. dot notation
console.log(mahasiswa.nama); // Vallerian Dava
console.log(mahasiswa.umur); // 19
console.log(mahasiswa.jurusan); // Sistem Informasi
console.log(mahasiswa.ipk); // 3.75
console.log(mahasiswa.isActive); // true
console.log(mahasiswa.address); // { street: "Jl. Corner", city: "Airmadidi", province: "Sulawesi Utara" }
console.log(mahasiswa.address.city); // Airmadidi

// Cara 2. bracket notation
console.log(mahasiswa["address"]["city"]); // Airmadidi
console.log(mahasiswa["email"]); // s22310519@student.unklab.ac.id

// dot notation
mahasiswa.sayHello(); // Mengakses method dari object mahasiswa
// bracket notation
mahasiswa["sayHello"](); // Mengakses method dari object mahasiswa

// Menambahkan properti baru
mahasiswa.email = "s22310519@student.unklab.ac.id";
console.log(mahasiswa.email); // s22310519@student.unklab.ac.id

// Mengubah nilai properti
mahasiswa.ipk = 3.85;
console.log(mahasiswa.ipk); // 3.85

// Menghapus properti
delete mahasiswa.jurusan;
console.log(mahasiswa.jurusan); // undefined