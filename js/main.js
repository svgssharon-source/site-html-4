// Mantém o link do menu ativo conforme a página
const menuLinks = document.querySelectorAll('nav ul.menu li a');
menuLinks.forEach(link => {
    if(link.href === window.location.href) {
        link.classList.add('active');
    }
});
