// --- Elementos Comuns ---
const miniaturas = document.querySelectorAll('.foto-miniatura');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

// --- Lightbox/Modal Elements ---
const lightbox = document.getElementById('lightbox');
const imagemAmpliada = document.getElementById('imagem-ampliada');
const botaoFechar = document.querySelector('.fechar');

// --- Scroll Reveal Elements (Para a seção 'Sobre') ---
const fotoPerfil = document.querySelector('.foto-perfil');
const sobreTexto = document.querySelector('.sobre-texto');


// ===================================
// LÓGICA DO SCROLL REVEAL (O CÓDIGO DA ANIMAÇÃO)
// ===================================

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Ativa quando 10% do elemento estiver visível
};

const elementoObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Se estiver visível, adiciona a classe para animar
            entry.target.classList.add('aparecer');
            // E para de observar o elemento (a animação roda só uma vez)
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Função para iniciar a observação em todos os elementos de animação
function iniciarObservacao() {
    // 1. Inicia observação nas miniaturas da galeria
    miniaturas.forEach(miniatura => {
        elementoObserver.observe(miniatura);
    });

    // 2. Inicia observação na seção 'Sobre'
    if (fotoPerfil && sobreTexto) {
        elementoObserver.observe(fotoPerfil);
        elementoObserver.observe(sobreTexto);
    }
}

// Inicia as animações assim que o script é carregado
iniciarObservacao();


// ===================================
// LÓGICA DO LIGHTBOX (MODAL)
// ===================================

miniaturas.forEach(miniatura => {
    miniatura.addEventListener('click', function() {
        const caminhoFull = this.getAttribute('data-full');
        
        // --- VERIFICAÇÃO CRÍTICA DO CAMINHO COMPLETO (lightbox) ---
        if (!caminhoFull || caminhoFull.includes('caminho/para/')) {
            alert('Atenção! O atributo data-full desta foto não está configurado corretamente. Por favor, verifique o caminho da imagem de alta resolução no seu HTML.');
            return;
        }
        
        imagemAmpliada.src = caminhoFull;
        lightbox.classList.remove('oculto');
        // Impede o scroll da página principal ao abrir o modal
        document.body.style.overflow = 'hidden'; 
    });
});

botaoFechar.addEventListener('click', function() {
    lightbox.classList.add('oculto');
    // Habilita o scroll da página ao fechar o modal
    document.body.style.overflow = ''; 
});

lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        lightbox.classList.add('oculto');
        // Habilita o scroll da página ao fechar o modal
        document.body.style.overflow = ''; 
    }
});


// ===================================
// LÓGICA DE FILTRAGEM
// ===================================

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', function() {
        
        // 1. Atualiza o estado "ativo" dos botões
        botoesFiltro.forEach(b => b.classList.remove('ativo'));
        this.classList.add('ativo');

        const filtro = this.getAttribute('data-filtro');
        
        // 2. Itera sobre as fotos para mostrar/esconder
        miniaturas.forEach(miniatura => {
            const categoriaImagem = miniatura.getAttribute('data-categoria');
            
            // Remove a classe 'aparecer' para resetar a animação
            miniatura.classList.remove('aparecer');

            if (filtro === 'todos' || categoriaImagem === filtro) {
                miniatura.style.display = 'block';
                
                // Re-observa o elemento. Se ele estiver na tela, a classe 'aparecer'
                // será adicionada automaticamente pelo Intersection Observer.
                elementoObserver.observe(miniatura);

            } else {
                miniatura.style.display = 'none';
                // Para de observar o elemento escondido
                elementoObserver.unobserve(miniatura);
            }
        });
    });
});