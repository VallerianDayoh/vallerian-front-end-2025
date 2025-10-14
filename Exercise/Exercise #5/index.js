// Exercise #5
// Dayoh, Vallerian Dava

import ambilDataUser from './ambilDataUser.js';

ambilDataUser();

// 1. Mengapa kita butuh .json() setelah fetch()?
// Agar kita bisa mengubah response dari API yang awalnya berupa stream menjadi format JSON yang lebih mudah untuk diproses.

// 2. Jika API gagal merespons, bagaimana cara menambahkan error handling?
// Kita bisa menambahkan .catch() setelah .then() untuk menangani error yang mungkin terjadi saat fetch.

// Bagian async/await

// Apa perbedaan pendekatan Promise chaining dengan async/await?
// Pendekatan Promise chaining menggunakan .then() untuk menangani hasil dari Promise, sedangkan async/await
// memungkinkan kita menulis kode asynchronous dengan cara yang lebih mirip dengan kode synchronous, membuatnya lebih mudah dibaca dan dipahami.