// Mostra la secció principal
function showContent(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    // Tornem a ocultar tots els subtabs de la nova secció
    const subtabs = document.querySelectorAll('.subcontent');
    subtabs.forEach(sub => sub.classList.remove('active'));
}

// Mostra subtab dins la secció
function showSubtab(subId, btn) {
    const allSubtabs = document.querySelectorAll('.subcontent');
    allSubtabs.forEach(sub => sub.classList.remove('active'));

    const current = document.getElementById(subId);
    if(current) current.classList.add('active');

    // Animació divertida de clic (espasa)
    btn.style.transform = 'rotate(-5deg) scale(1.2)';
    setTimeout(() => btn.style.transform = 'rotate(0deg) scale(1)', 300);
}

// Animació inicial per les seccions
document.addEventListener('DOMContentLoaded', () => {
    const firstSection = document.querySelector('.section.active');
    if(firstSection) {
        const firstSub = firstSection.querySelector('.subcontent');
        if(firstSub) firstSub.classList.add('active');
    }
});