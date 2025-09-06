const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

const sections = document.querySelectorAll('section[id]')

window.addEventListener('scroll', scrollActive)

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active')
        }
    })
}

const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: true
})

/*=============== CARREGAR DADOS DA EMPRESA ===============*/
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se o objeto 'empresa' existe (foi carregado do config.js)
    if (typeof empresa !== 'undefined') {
        // Título da página
        document.getElementById('site-title').textContent = empresa.nomeFantasia;

        // Título principal na home
        document.getElementById('home-title').textContent = empresa.nomeFantasia;

        // Link do WhatsApp
        const whatsappLink = document.getElementById('whatsapp-link');
        if (whatsappLink) {
            whatsappLink.href = `https://wa.me/${empresa.whatsapp}`;
        }

        // Texto "Sobre Nós"
        document.getElementById('about-text').innerHTML = empresa.sobre;

        // --- Rodapé ---
        document.getElementById('footer-title-fantasia').textContent = empresa.nomeFantasia;
        document.getElementById('footer-title-razao').textContent = empresa.razaoSocial;
        document.getElementById('footer-slogan').textContent = empresa.slogan;
        document.getElementById('footer-cnpj').textContent = empresa.cnpj;
        document.getElementById('footer-endereco').textContent = empresa.endereco;
        document.getElementById('footer-cep').textContent = empresa.cep;
        document.getElementById('footer-horario').innerHTML = `Segunda a Sexta: ${empresa.horario.semana} - Sábado: ${empresa.horario.sabado} - Domingo: ${empresa.horario.domingo}`;
        document.getElementById('footer-afe').textContent = empresa.afe;
        document.getElementById('footer-alvara').textContent = empresa.alvara;
        document.getElementById('footer-resp-tecnico').textContent = empresa.respTecnico;
        document.getElementById('footer-telefone').textContent = empresa.telefone;
        document.getElementById('footer-celular').textContent = empresa.celular;
    } else {
        console.error("O arquivo de configuração (config.js) não foi encontrado ou não contém o objeto 'empresa'.");
    }
});

sr.reveal('.home__title', {})
sr.reveal('.home__scroll', {delay: 200})
sr.reveal('.home__img', {origin:'right', delay: 400})

sr.reveal('.about__img', {delay: 500})
sr.reveal('.about__subtitle', {delay: 300})
sr.reveal('.about__profession', {delay: 400})
sr.reveal('.about__text', {delay: 500})
sr.reveal('.about__social-icon', {delay: 600, interval: 200})

sr.reveal('.skills__subtitle', {})
sr.reveal('.skills__name', {distance: '20px', delay: 50, interval: 100})
sr.reveal('.skills__img', {delay: 400})

sr.reveal('.portfolio__img', {interval: 200})

sr.reveal('.contact__subtitle', {})
sr.reveal('.contact__text', {interval: 200})
sr.reveal('.contact__input', {delay: 400})
sr.reveal('.contact__button', {delay: 600})




