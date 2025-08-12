// DOM Elementlerini Seçme
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-menu a');
const contactForm = document.getElementById('contactForm');
const featureCards = document.querySelectorAll('.feature-card');
const pricingCards = document.querySelectorAll('.pricing-card');

// Mobil Menü Toggle Fonksiyonu
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Sayfa Kaydırıldığında Navbar Stilini Değiştirme
window.addEventListener('scroll', () => {
    // Aktif Bölümü Belirleme
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Menü Linklerine Tıklandığında Mobil Menüyü Kapatma
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// İletişim Formu Gönderimi
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Form verilerini alma
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Form verilerini konsola yazdırma (gerçek uygulamada burada API'ye gönderilir)
        console.log('Form Verileri:', { name, email, message });
        
        // Başarılı gönderim mesajı
        alert('Mesajınız başarıyla gönderildi! Teşekkür ederiz.');
        
        // Formu sıfırlama
        contactForm.reset();
    });
}

// Özellik kartlarını animasyonla göster
function animateFeatureCards() {
    featureCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * index);
    });
}

// Fiyat kartlarını animasyonla göster
function animatePricingCards() {
    pricingCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = card.classList.contains('popular') ? 'scale(1.05) translateY(0)' : 'translateY(0)';
        }, 200 * index);
    });
}

// Scroll Reveal Animasyonu
const revealElements = document.querySelectorAll('.feature-card, .pricing-card, .contact-content');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - 100) {
            if (element.classList.contains('feature-card')) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            } else if (element.classList.contains('pricing-card')) {
                element.style.opacity = '1';
                element.style.transform = element.classList.contains('popular') ? 'scale(1.05) translateY(0)' : 'translateY(0)';
            } else {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        }
    });
};

// Sayfa Yüklendiğinde
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Özellik kartlarını animasyonla göster
    setTimeout(animateFeatureCards, 500);
    
    // Fiyat kartlarını animasyonla göster
    setTimeout(animatePricingCards, 800);
});

// Scroll olayını dinle
window.addEventListener('scroll', revealOnScroll);
// Sayfa yüklendiğinde de kontrol et
window.addEventListener('load', revealOnScroll);