// =========================
// FILTER FUNCTIONALITY
// =========================
const navLinks = document.querySelectorAll('.nav a');
const cards = document.querySelectorAll('.movie-card');
const title = document.querySelector('#section-title');

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        
        // active class
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const filter = link.dataset.filter;
        
        // card filter
        cards.forEach(card => {
            if (filter === "all") {
                card.style.display = "block";
            } else {
                card.style.display =
                    card.dataset.type === filter ? "block" : "none";
            }
        });
        
        // title change
        title.textContent =
            filter === "movie" ? "Popular Movies" :
            filter === "series" ? "Popular Series" :
            filter === "cartoon" ? "Popular Cartoons" :
            "Popular Movies";
    });
});

// site ochilganda Home holatini ko'rsatadi
navLinks[0].click();

// =========================
// DARK/LIGHT MODE TOGGLE
// =========================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// LocalStorage'dan saqlangan themeni yuklash
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
}

// Theme toggle button
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    // Icon almashtirish
    if (body.classList.contains('light-mode')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
});