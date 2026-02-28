// Simulate login persistence (in real app, use session/token)
const loggedInUser = localStorage.getItem('username') || 'Alex'; // Default or from login
document.getElementById('studentName').textContent = loggedInUser;

// Mock dynamic updates (e.g., animate progress)
setTimeout(() => {
    const progressFill = document.querySelector('.progress-fill');
    progressFill.style.width = '75%';
}, 1000);

// Quick action buttons
document.querySelectorAll('.quick-action').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Redirecting to ' + button.textContent + '...');
        // In real app: navigate to page
    });
});

// Link cards
document.querySelectorAll('.link-card').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Opening ' + link.textContent + '...');
    });
});

// Logout
document.getElementById('logout').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('username');
    alert('Logged out successfully! Redirecting to login...');
    // In real app: window.location.href = 'login.html';
    window.location.href = 'index.html'; // Assuming login is index.html
});

// Sidebar navigation (simple active class toggle)
document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.sidebar a.active').classList.remove('active');
        link.classList.add('active');
    });
});