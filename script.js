// Nav link active class state handler
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(l => l.style.color = '#555');
        this.style.color = '#0070f3';
    });
});

console.log("Taslime Jannat Nabila's Portfolio Loaded successfully!");