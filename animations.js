// Animação de entrada dos elementos
document.addEventListener('DOMContentLoaded', () => {
    // Controle de visibilidade do logo durante scroll
    const logoContainer = document.querySelector('.logo-container');
    let lastScrollTop = 0;
    let scrollTimeout;

    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScroll > lastScrollTop && currentScroll > 100) {
            // Rolando para baixo
            logoContainer.classList.add('hidden');
        } else {
            // Rolando para cima ou no topo
            logoContainer.classList.remove('hidden');
        }
        
        lastScrollTop = currentScroll;
        
        // Aguarda o fim da rolagem para mostrar o logo novamente
        scrollTimeout = setTimeout(() => {
            if (currentScroll < 100) {
                logoContainer.classList.remove('hidden');
            }
        }, 150);
    });

    // Anima o logo
    const logo = document.querySelector('.logo');
    logo.style.opacity = '0';
    logo.style.transform = 'translateY(-20px) rotate(-10deg)';
    
    setTimeout(() => {
        logo.style.transition = 'all 0.6s ease-out';
        logo.style.opacity = '1';
        logo.style.transform = 'translateY(0) rotate(0)';
    }, 300);

    // Efeito de digitação no título
    const title = document.querySelector('header h1');
    const text = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    setTimeout(typeWriter, 1000);

    // Animação suave nos campos do formulário
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        // Efeito de onda ao clicar
        input.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            setTimeout(() => ripple.remove(), 1000);
        });

        // Efeito de flutuação ao digitar
        input.addEventListener('input', function() {
            this.style.transform = 'translateY(-2px)';
            setTimeout(() => {
                this.style.transform = 'translateY(0)';
            }, 200);
        });
    });

    // Animação do botão de enviar
    const submitButton = document.querySelector('button[type="submit"]');
    submitButton.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    submitButton.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
    });

    // Efeito de partículas no fundo
    createParticles();
});

// Criar efeito de partículas flutuantes
function createParticles() {
    const container = document.querySelector('body');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Posição aleatória
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        
        // Tamanho aleatório
        const size = Math.random() * 10 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Animação aleatória
        particle.style.animation = `float ${Math.random() * 10 + 5}s linear infinite`;
        
        container.appendChild(particle);
    }
}