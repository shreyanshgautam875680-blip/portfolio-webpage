// Reveal About Me section on scroll
function revealOnScroll() {
    const aboutSection = document.querySelector('.about-flex');
    if (!aboutSection) return;
    const rect = aboutSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        aboutSection.classList.add('visible');
    }
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// Table row hover effect
const tableRows = document.querySelectorAll('.about-table-ui tr');
tableRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.classList.add('row-hover');
    });
    row.addEventListener('mouseleave', () => {
        row.classList.remove('row-hover');
    });
});

// Link hover animation
const links = document.querySelectorAll('.about-table-ui a');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.classList.add('link-animate');
    });
    link.addEventListener('mouseleave', () => {
        link.classList.remove('link-animate');
    });
});