// Tugas #2 Front-end (Dayoh, Vallerian)

// Array awal
let people = ["Greg", "Mary", "Devon", "James"]; // Mendefinisikan array awal

// 1. Menggunakan for-loop untuk menampilkan semua elemen array
for (let i = 0; i < people.length; i++) { // Perulangan dari index 0 sampai akhir array
  console.log(people[i]); // Menampilkan setiap elemen ke console
}

// 2. Menggunakan forEach() untuk menampilkan semua elemen array
people.forEach(function(person) { // forEach memanggil function untuk tiap elemen
  console.log(person); // Menampilkan elemen ke console
});

// 3. Perintah untuk menghapus "Greg" dari array
people.shift(); // shift() menghapus elemen pertama array ("Greg")

// 4. Perintah untuk menghapus "James" dari array
people.pop(); // pop() menghapus elemen terakhir array ("James")

// 5. Perintah untuk menambahkan "Matt" di awal array
people.unshift("Matt"); // unshift() menambahkan elemen di awal array

// 6. Perintah untuk menambahkan nama kamu di akhir array
people.push("Joshua"); // push() menambahkan elemen di akhir array (ganti Joshua dengan namamu)

// 7. Menggunakan for-loop, hentikan perulangan setelah menampilkan "Mary"
for (let i = 0; i < people.length; i++) {
  console.log(people[i]); // Menampilkan elemen
  if (people[i] === "Mary") { // Jika elemen adalah "Mary"
    break; // Hentikan loop
  }
}

// 8. Membuat salinan array dengan slice, tanpa "Mary" dan "Matt"
let copyPeople = people.slice(2); // slice mulai dari index 2, jadi tidak termasuk "Matt" dan "Mary"

// 9. Mendefinisikan ulang array people ke kondisi awal
people = ["Greg", "Mary", "Devon", "James"]; // Reset array ke awal

// Menggunakan splice untuk menghapus "Devon" dan menambahkan "Elizabeth" dan "Artie"
people.splice(2, 1, "Elizabeth", "Artie"); 
// splice(2,1,...) artinya hapus 1 elemen mulai index 2 ("Devon")
// lalu tambahkan "Elizabeth" dan "Artie"

// Tambahan agar array sesuai instruksi sebelumnya
people.shift(); // Hapus "Greg"
people.unshift("Matt"); // Tambahkan "Matt" di depan
people.push("Joshua"); // Tambahkan nama di akhir array

// 10. Membuat variabel baru withBob yang berisi array people + "Bob"
let withBob = people.concat("Bob"); 
// concat() membuat array baru dengan menambahkan "Bob" di akhir

console.log(withBob); // Hasil akhir: ["Matt", "Mary", "Elizabeth", "Artie", "Joshua", "Bob"]


// ====================
// OBJECT EXERCISES
// ====================

// Object awal
let programming = {
  languages: ["JavaScript", "Python", "Ruby"], // Properti array
  isChallenging: true, // Boolean
  isRewarding: true, // Boolean
  difficulty: 8, // Angka
  jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke" // String
};

// 1. Perintah untuk menambahkan bahasa "Go" ke akhir array languages
programming.languages.push("Go"); // push() menambah "Go" ke akhir array languages

// 2. Mengubah nilai difficulty menjadi 7 dengan bracket notation
programming["difficulty"] = 7; // Mengubah value difficulty dari 8 ke 7

// 3. Menghapus properti jokes dari object
delete programming.jokes; // delete menghapus properti jokes dari object

// 4. Menambahkan properti baru isFun dengan nilai true menggunakan dot notation
programming.isFun = true; // Menambahkan properti isFun = true

// 5. Menggunakan map() untuk menampilkan daftar bahasa dengan index
programming.languages.map(function(lang, index) {
  console.log(index + " - " + lang); 
  // Contoh hasil: "0 - JavaScript", "1 - Python", ...
});
