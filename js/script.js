// Warung Pintar - Script Utama
document.addEventListener('DOMContentLoaded', function() {
    console.log('Warung Pintar loaded successfully');
    
    // Contoh fungsi interaktif
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Navigasi:', this.textContent);
        });
    });
});