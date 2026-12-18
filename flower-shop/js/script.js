 1. Плавная прокрутка к разделам при клике на меню
document.querySelectorAll('a[href^=#]').forEach(anchor = {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top targetSection.offsetTop - 70,  Учитываем высоту фиксированного меню
                behavior 'smooth'
            });
             Закрываем мобильное меню после клика
            document.querySelector('.nav-menu').classList.remove('active');
        }
    });
});

 2. Мобильное меню (гамбургер)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () = {
    navMenu.classList.toggle('active');
});

 3. Валидация Email (проверка на наличие @ и базовый формат)
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');

function validateEmail(email) {
    const re = ^[^s@]+@[^s@]+.[^s@]+$;
    return re.test(email);
}

emailInput.addEventListener('input', function() {
    const emailValue = this.value.trim();
    if (emailValue === '') {
        emailError.textContent = '';
        this.style.borderColor = '#ddd';
    } else if (!validateEmail(emailValue)) {
        emailError.textContent = 'Введите корректный email (должен содержать @)';
        this.style.borderColor = '#ff0000';
    } else {
        emailError.textContent = '';
        this.style.borderColor = '#28a745';
    }
});

 4. Обработка отправки формы
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = emailInput.value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name  !email  !message) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('Пожалуйста, введите корректный email адрес');
        emailInput.focus();
        return;
    }
    
     Имитация успешной отправки
    alert(`Спасибо, ${name}! Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.`);
    contactForm.reset();
    emailError.textContent = '';
    emailInput.style.borderColor = '#ddd';
});

 5. Анимация появления секций при прокрутке (Intersection Observer)
const observer = new IntersectionObserver((entries) = {
    entries.forEach(entry = {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold 0.1 });

document.querySelectorAll('section').forEach(section = {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});