// This script will handle both login and registration.
// We will use localStorage to simulate a database (users.txt).

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            const users = getUsers();
            const user = users.find(u => u.username === username && u.password === password);

            if (user) {
                alert('Login successful!');
                // You can redirect to another page here
            } else {
                alert('Invalid username or password.');
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('newUsername').value;
            const password = document.getElementById('newPassword').value;

            const users = getUsers();
            const existingUser = users.find(u => u.username === username);

            if (existingUser) {
                alert('Username already exists.');
            } else {
                users.push({ username, password });
                saveUsers(users);
                alert('Registration successful!');
                window.location.href = 'index.html';
            }
        });
    }

    function getUsers() {
        const users = localStorage.getItem('users');
        return users ? JSON.parse(users) : [];
    }

    function saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }
});
