document.getElementById('logoutButton').addEventListener('click', function() {
    localStorage.removeItem('loggedIn');
    alert('You have been logged out.');
    window.location.href = 'login.html';
});