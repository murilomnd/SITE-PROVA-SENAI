document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.menu');

    // Alterna o menu ao clicar no ícone hambúrguer
    hamburger.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
});
