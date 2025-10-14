// Exercise #5
// Dayoh, Vallerian Dava


// Sebelum Dimodifikasi
// function ambilDataUser() {
//     fetch('https://jsonplaceholder.typicode.com/users')
//         .then(response => response.json())
//         .then(users => {
//             users.forEach(({ username, email }) => {
//                 console.log('Username:', username, '\nEmail:', email);
//             });
//         })
// }

// Setelah Dimodifikasi 
async function ambilDataUser() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        users.forEach(({ username, email }) => {
            console.log('Username:', username, '\nEmail:', email);
        });
    } catch (error) {
        console.error('Terjadi error:', error);
    }
}

export default ambilDataUser;

