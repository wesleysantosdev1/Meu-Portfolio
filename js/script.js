// script.js
// Menu Hamburguer
const menuHamburguer = document.querySelector('.menu-hamburguer');
const navResponsive = document.querySelector('.nav-responsive');

menuHamburguer.addEventListener('click', () => {
    menuHamburguer.classList.toggle('change');
    navResponsive.classList.toggle('active');
    
    // Fecha o menu ao clicar em um link
    const navLinks = navResponsive.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuHamburguer.classList.remove('change');
            navResponsive.classList.remove('active');
        });
    });
});

// Efeito de digitação
const typingElement = document.querySelector('.typing');
const words = [' de Software', 'Mobile', 'JavaScript', 'TypeScript'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
}

// Inicia o efeito de digitação quando a página carrega
document.addEventListener('DOMContentLoaded', typeEffect);

// Filtro de projetos
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Adiciona active class ao botão clicado
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category').includes(filterValue)) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Formulário de contato - Envio para WhatsApp
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Captura os valores dos campos
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Validação básica
    if (!fullName || !email || !subject || !message) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    // Formata a mensagem para WhatsApp
    const whatsappMessage = `
*Nova mensagem do Portfólio*

*Nome:* ${fullName}
*Email:* ${email}
*Assunto:* ${subject}

*Mensagem:*
${message}

---
Enviado através do portfólio wesleydev.com
`.trim();
    
    // Codifica a mensagem para URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Seu número de WhatsApp (formato internacional sem espaços ou caracteres especiais)
    const phoneNumber = '5585999295091'; // (85) 99929-5091
    
    // Cria o link do WhatsApp
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Abre o WhatsApp em uma nova aba
    window.open(whatsappUrl, '_blank');
    
    // Limpa o formulário após 1 segundo
    setTimeout(() => {
        contactForm.reset();
        alert('Redirecionando para o WhatsApp...');
    }, 500);
});

// Adicione também um botão de WhatsApp rápido no header ou em local visível
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona botão flutuante do WhatsApp
    const floatingWhatsapp = document.createElement('a');
    floatingWhatsapp.href = 'https://wa.me/5585999295091';
    floatingWhatsapp.target = '_blank';
    floatingWhatsapp.className = 'floating-whatsapp';
    floatingWhatsapp.innerHTML = '<i class="bx bxl-whatsapp"></i>';
    floatingWhatsapp.title = 'Conversar no WhatsApp';
    document.body.appendChild(floatingWhatsapp);
    
    // Estilos para o botão flutuante
    const style = document.createElement('style');
    style.textContent = `
        .floating-whatsapp {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background-color: #25D366;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 30px;
            text-decoration: none;
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
            z-index: 1000;
            transition: all 0.3s ease;
        }
        
        .floating-whatsapp:hover {
            background-color: #128C7E;
            transform: scale(1.1);
            box-shadow: 0 6px 25px rgba(37, 211, 102, 0.6);
        }
        
        @media (max-width: 768px) {
            .floating-whatsapp {
                bottom: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                font-size: 25px;
            }
        }
    `;
    document.head.appendChild(style);
});

// Animação das barras de habilidades ao rolar
const skillBars = document.querySelectorAll('.skill-level');

function animateSkillBars() {
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            bar.style.width = bar.style.width;
        }
    });
}

window.addEventListener('scroll', animateSkillBars);

// Atualiza o ano do copyright
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const copyrightElement = document.querySelector('footer p');
    if (copyrightElement) {
        copyrightElement.innerHTML = `&copy; ${currentYear} Wesley Santos. Todos os direitos reservados.`;
    }
    
    // Inicializa as animações
    animateSkillBars();
});