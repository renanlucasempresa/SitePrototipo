// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// Newsletter subscription
function subscribeNewsletter(event) {
    if (event) {
        event.preventDefault();
    }
    const email = document.getElementById('newsletterEmail')?.value;
    if (email) {
        alert('Obrigado por se inscrever! Em breve você receberá nossas ofertas.');
    }
}

// Add to cart
function addToCart(productName, price) {
    alert(`${productName} adicionado ao carrinho!\nPreço: R$ ${price}`);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Terms acceptance tracking
let termsAccepted = false;
let scrolledTerms = false;

function trackTermsScroll() {
    const termsContent = document.getElementById('termsContent');
    if (termsContent) {
        const scrollPercentage = (termsContent.scrollTop / (termsContent.scrollHeight - termsContent.clientHeight)) * 100;
        if (scrollPercentage > 80) {
            scrolledTerms = true;
            document.getElementById('acceptButton')?.removeAttribute('disabled');
        }
    }
}

function acceptTerms() {
    termsAccepted = true;
    localStorage.setItem('lrstore_terms_accepted', 'true');
    localStorage.setItem('lrstore_terms_date', new Date().toISOString());
    alert('Termos aceitos com sucesso! Você pode continuar navegando.');
}

// Check if terms were previously accepted
if (localStorage.getItem('lrstore_terms_accepted') === 'true') {
    termsAccepted = true;
}

// Contact form
function submitContactForm(event) {
    if (event) {
        event.preventDefault();
    }
    const name = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const message = document.getElementById('contactMessage')?.value;
    
    if (name && email && message) {
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        event.target.reset();
    }
}

console.log('LRstore - Sistema carregado com sucesso!');