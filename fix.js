const sidebar = document.querySelector('[class*="sidebar--content--"]');

window.addEventListener('keydown', e => {
    if (!sidebar?.matches(':hover')) return;
    if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    sidebar.scrollTop += e.key === 'ArrowDown' ? 100 : -100;
}, true);