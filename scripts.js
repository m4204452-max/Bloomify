document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Store user data in local storage
    localStorage.setItem('user', JSON.stringify({ username, email, password }));
    alert('Signup successful!');
    window.location.href = 'login.html';
});






