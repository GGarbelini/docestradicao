//Menu

function toggleMenu() {
    const menu = document.getElementById('menu')
    const hamburger = document.querySelector('.hamburger')

    menu.classList.toggle('active');
    hamburger.classList.toggle('active')
}

document.querySelectorAll('.menu-link, .menu-contato').forEach(link =>{
    link.addEventListener('click', () =>{
        document.getElementById('menu').classList.remove('active');
        document.querySelector('.hamburger').classList.remove('active');
    });
});



//carrossel

const inner = document.querySelector('.projetos-inner');
const cards = document.querySelectorAll('.projetos-card');
const nextButton = document.getElementById('next');
const prevButton = document.getElementById('prev');

let currentIndex = 0;
let visibleCards = getVisibleCards();
const totalCards = cards.length;

// função para definir quantos cards aparecem em cada largura
function getVisibleCards() {
    if (window.innerWidth <= 768) return 1;   // Mobile
    if (window.innerWidth <= 1025) return 2;  // Tablet
    return 3;                                 // Desktop
}

// Atualiza número de cards visíveis quando a tela muda
window.addEventListener("resize", () => {
    visibleCards = getVisibleCards();
    updateCarousel();
});

function updateCarousel() {
    if (cards.length === 0) return;

    const cardWidth = cards[0].offsetWidth; 
    const gap = parseInt(window.getComputedStyle(inner).gap) || 0; 
    const offset = -(currentIndex * cardWidth + currentIndex * gap);

    inner.style.transform = `translateX(${offset}px)`;

    // remove a classe ativa de todos
    cards.forEach(card => card.classList.remove("active"));

    // ativa apenas os que estão visíveis
    for (let i = 0; i < visibleCards; i++) {
        if (cards[currentIndex + i]) {
            cards[currentIndex + i].classList.add("active");
        }
    }
}

function goNext() {
    const maxIndex = totalCards - visibleCards;
    if (currentIndex >= maxIndex) {
        currentIndex = 0; // volta pro início
    } else {
        currentIndex++;
    }
    updateCarousel();
}

function goPrev() {
    const maxIndex = totalCards - visibleCards;
    if (currentIndex <= 0) {
        currentIndex = maxIndex; // vai pro final
    } else {
        currentIndex--;
    }
    updateCarousel();
}

nextButton.addEventListener('click', goNext);
prevButton.addEventListener('click', goPrev);

// autoplay a cada 4 segundos
let autoPlayInterval = setInterval(goNext, 4000);

// pausa autoplay quando mouse entra na área do carrossel
inner.addEventListener("mouseenter", () => clearInterval(autoPlayInterval));
inner.addEventListener("mouseleave", () => {
    autoPlayInterval = setInterval(goNext, 4000);
});

// ---- Suporte a SWIPE ----
let startX = 0;
let endX = 0;

inner.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

inner.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

function handleSwipe() {
    const diff = startX - endX;
    const swipeThreshold = 50; // mínimo de px para considerar swipe

    if (diff > swipeThreshold) {
        // swipe para a esquerda → próximo card
        goNext();
    } else if (diff < -swipeThreshold) {
        // swipe para a direita → card anterior
        goPrev();
    }
}

// inicializa
updateCarousel();





//H2
function substituirTitulo() {
  const h2Original = document.querySelector('.h2-our-workour');
  const h2Novo = document.querySelector('.h2-novo');

  if (!h2Original || !h2Novo) return;

  if (window.innerWidth <= 1025) {
    h2Original.style.display = "none";
    h2Novo.style.display = "block";
  } else {
    h2Original.style.display = "block";
    h2Novo.style.display = "none";
  }
}

substituirTitulo();


window.addEventListener('resize', substituirTitulo);


//Pedido

function enviarWhats(event) {
    event.preventDefault()

    const nome = document.getElementById("nome").value;
    const contact = document.getElementById("contact").value;
    const mensagem = document.getElementById("mensagem").value;
    const telefone ="5515981162209"

    const texto = `Olá! Me chamo ${nome}. Meu contato é ${contact}. Gostaria de ${mensagem}. `;

    const msgFormatada =encodeURIComponent(texto);
    const url = `https://wa.me/${telefone}?text=${msgFormatada}`;    
   
   
    window.open(url, "blank");

    document.getElementById("nome").value = '';
    document.getElementById("contact").value = '';
    document.getElementById("mensagem").value = '';

}