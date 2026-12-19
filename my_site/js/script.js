document.addEventListener('DOMContentLoaded', () => {

    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        nav.classList.toggle('open');
        document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('open');
            nav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !burger.contains(e.target)) {
            burger.classList.remove('open');
            nav.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav a');

    function updateActiveLink() {
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});

    const overlay = document.getElementById('modal-overlay');
    const modalOrder = document.getElementById('modal-order');
    const modalClose = document.getElementById('modal-close');
    const orderForm = document.getElementById('order-form');
    const modalSuccess = document.getElementById('modal-success');
    const successClose = document.getElementById('success-close');
    const openModalBtns = document.querySelectorAll('.open-modal');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    function openModal() {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            document.getElementById('name').focus();
        }, 300);
    }

    function closeModal() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            orderForm.reset();
            clearErrors();
            modalSuccess.style.display = 'none';
            orderForm.style.display = 'flex';
        }, 300);
    }

    modalClose.addEventListener('click', closeModal);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeModal();
        }
    });

    successClose.addEventListener('click', closeModal);

    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorEl = document.getElementById(`${fieldId}-error`);
        if (field) field.classList.add('error');
        if (errorEl) errorEl.textContent = message;
    }

    function clearErrors() {
        document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    }

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validatePhone(phone) {
        return /^[\d\s\+\-\(\)]{10,}$/.test(phone);
    }

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const company = document.getElementById('company').value.trim();
        const message = document.getElementById('message').value.trim();
        const agreement = document.getElementById('agreement').checked;

        let isValid = true;

        if (!name) {
            showError('name', 'Введите ваше имя');
            isValid = false;
        } else if (name.length < 2) {
            showError('name', 'Имя должно содержать минимум 2 символа');
            isValid = false;
        }

        if (!phone) {
            showError('phone', 'Введите номер телефона');
            isValid = false;
        } else if (!validatePhone(phone)) {
            showError('phone', 'Введите корректный номер телефона');
            isValid = false;
        }

        if (!email) {
            showError('email', 'Введите электронную почту');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError('email', 'Введите корректный email');
            isValid = false;
        }

        if (!agreement) {
            showError('agreement', 'Необходимо согласие на обработку данных');
            isValid = false;
        }

        if (!isValid) return;

        const submitBtn = orderForm.querySelector('.btn-submit');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        setTimeout(() => {
            console.log('Данные формы:', {
                name, phone, email, company, message, agreement
            });

            orderForm.style.display = 'none';
            modalSuccess.style.display = 'block';

            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
        }, 1200);
    });

    ['name', 'phone', 'email', 'message'].forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('input', () => {
                field.classList.remove('error');
                const errorEl = document.getElementById(`${fieldId}-error`);
                if (errorEl) errorEl.textContent = '';
            });
        }
    });

    document.getElementById('agreement').addEventListener('change', function () {
        this.closest('.form-agreement').querySelector('.error-message').textContent = '';
    });

    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length === 0) {
            e.target.value = '';
            return;
        }

        if (value[0] === '8') value = '7' + value.slice(1);
        if (value[0] !== '7') value = '7' + value;

        let formatted = '+7';
        if (value.length > 1) formatted += ' (' + value.slice(1, 4);
        if (value.length >= 4) formatted += ') ' + value.slice(4, 7);
        if (value.length >= 7) formatted += '-' + value.slice(7, 9);
        if (value.length >= 9) formatted += '-' + value.slice(9, 11);

        e.target.value = formatted;
    });

    phoneInput.addEventListener('keydown', function (e) {
        if (
            [8, 9, 13, 27, 46].includes(e.keyCode) ||
            (e.keyCode === 65 && e.ctrlKey) ||
            (e.keyCode >= 35 && e.keyCode <= 40)
        ) {
            return;
        }
        if ((e.keyCode < 48 || e.keyCode > 57) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    });