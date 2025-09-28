// ========== دوال السلايدر ==========
let currentSlide = 0;
let slideInterval;

// دالة للانتقال إلى شريحة محددة
function goToSlide(n) {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // إخفاء جميع الشرائح
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // تعيين الشريحة الجديدة
    currentSlide = n;
    
    // إذا كانت الشريحة خارج النطاق، نعود إلى البداية
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    
    // إظهار الشريحة الحالية
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// دالة للانتقال إلى الشريحة التالية
function nextSlide() {
    goToSlide(currentSlide + 1);
    resetInterval();
}

// دالة للانتقال إلى الشريحة السابقة
function prevSlide() {
    goToSlide(currentSlide - 1);
    resetInterval();
}

// دالة لبدء التغيير التلقائي
function startSlideShow() {
    slideInterval = setInterval(() => {
        nextSlide();
    }, 4000); // 4 ثواني
}

// دالة لإعادة ضبط المؤقت
function resetInterval() {
    clearInterval(slideInterval);
    startSlideShow();
}

// ========== الوضع الداكن ==========
document.getElementById('darkModeToggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
        showToast('تم تفعيل الوضع الداكن');
    } else {
        localStorage.setItem('darkMode', 'disabled');
        showToast('تم تعطيل الوضع الداكن');
    }
});

// التحقق من تفضيل الوضع الداكن
if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
}

// ========== التحقق من النماذج ==========
document.getElementById('contactForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    
    let isValid = true;
    const inputs = this.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.nextElementSibling.style.display = 'block';
        } else {
            input.nextElementSibling.style.display = 'none';
        }
        
        if (input.type === 'email' && input.value.trim()) {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(input.value)) {
                isValid = false;
                input.nextElementSibling.style.display = 'block';
            }
        }
    });
    
    if (isValid) {
        showToast('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
        this.reset();
    }
});

// ========== الإشعارات ==========
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        <span>${message}</span>
    `;
    
    document.getElementById('toastContainer').appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 3000);
}

// ========== إضافة إلى السلة ==========
function addToCart() {
    showToast('تمت إضافة المنتج إلى سلة التسوق');
}

// ========== تهيئة الصفحة ==========
document.addEventListener('DOMContentLoaded', function() {
    // بدء السلايدر
    if (document.querySelector('.hero-slide')) {
        startSlideShow();
    }
    
    // تهيئة أدوات التلميح
    if (typeof $ !== 'undefined') {
        $('[data-bs-toggle="tooltip"]').tooltip();
    }
    
    // إضافة تأثيرات عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر لإضافة تأثيرات
    document.querySelectorAll('.product-card, .testimonial').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// إيقاف السلايدر عند مغادرة الصفحة
window.addEventListener('beforeunload', function() {
    clearInterval(slideInterval);
});

// إضافة أنيميشن للإشعارات
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(-100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
// دوال صفحة تسجيل الدخول
document.addEventListener('DOMContentLoaded', function() {
    initLoginPage();
});

function initLoginPage() {
    // إظهار/إخفاء كلمة المرور
    setupPasswordToggle();
    
    // إعداد النماذج
    setupLoginForms();
    
    // إعداد Modal إنشاء حساب
    setupRegisterModal();
    
    // إعداد نسيان كلمة المرور
    setupForgotPassword();
}

// إظهار/إخفاء كلمة المرور
function setupPasswordToggle() {
    const toggleBtn = document.getElementById('togglePassword');
    const passwordField = document.getElementById('password');
    
    if (toggleBtn && passwordField) {
        toggleBtn.addEventListener('click', function() {
            if (passwordField.type === 'password') {
                passwordField.type = 'text';
                toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                passwordField.type = 'password';
                toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
    }
}

// إعداد نموذج تسجيل الدخول
function setupLoginForms() {
    // نموذج تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // نموذج إنشاء حساب
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegistration();
        });
    }
    
    // نموذج نسيان كلمة المرور
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleForgotPassword();
        });
    }
}

// إعداد Modal إنشاء حساب
function setupRegisterModal() {
    const showRegisterBtn = document.getElementById('showRegister');
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
            registerModal.show();
        });
    }
}

// إعداد نسيان كلمة المرور
function setupForgotPassword() {
    const forgotPasswordLinks = document.querySelectorAll('.forgot-password');
    forgotPasswordLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const forgotModal = new bootstrap.Modal(document.getElementById('forgotPasswordModal'));
            forgotModal.show();
        });
    });
}

// معالجة تسجيل الدخول
function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
    
    // التحقق البسيط
    if (!email || !password) {
        showToast('يرجى ملء جميع الحقول', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('البريد الإلكتروني غير صحيح', 'error');
        return;
    }
    
    // محاكاة التحميل
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>جاري التسجيل...';
    submitBtn.disabled = true;
    
    // محاكاة اتصال بالخادم
    setTimeout(() => {
        showToast('تم تسجيل الدخول بنجاح!', 'success');
        
        // إعادة تعيين النموذج
        document.getElementById('loginForm').reset();
        
        // إعادة الزر إلى وضعه الأصلي
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // توجيه إلى الصفحة الرئيسية
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    }, 2000);
}

// معالجة إنشاء حساب
function handleRegistration() {
    const submitBtn = document.querySelector('#registerForm button[type="submit"]');
    
    // محاكاة التحميل
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>جاري الإنشاء...';
    submitBtn.disabled = true;
    
    // محاكاة اتصال بالخادم
    setTimeout(() => {
        showToast('تم إنشاء الحساب بنجاح!', 'success');
        
        // إغلاق الـ Modal
        const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
        registerModal.hide();
        
        // إعادة تعيين النموذج
        document.getElementById('registerForm').reset();
        
        // إعادة الزر إلى وضعه الأصلي
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
    }, 2000);
}

// معالجة نسيان كلمة المرور
function handleForgotPassword() {
    const submitBtn = document.querySelector('#forgotPasswordForm button[type="submit"]');
    
    // محاكاة التحميل
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>جاري الإرسال...';
    submitBtn.disabled = true;
    
    // محاكاة اتصال بالخادم
    setTimeout(() => {
        showToast('تم إرسال رابط الاستعادة إلى بريدك الإلكتروني', 'success');
        
        // إغلاق الـ Modal
        const forgotModal = bootstrap.Modal.getInstance(document.getElementById('forgotPasswordModal'));
        forgotModal.hide();
        
        // إعادة تعيين النموذج
        document.getElementById('forgotPasswordForm').reset();
        
        // إعادة الزر إلى وضعه الأصلي
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
    }, 2000);
}

// دالة التحقق من البريد الإلكتروني
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// دالة الإشعارات المخصصة
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    toast.innerHTML = `
        <i class="fas fa-${icon} me-2"></i>
        <span>${message}</span>
    `;
    
    if (type === 'error') {
        toast.style.backgroundColor = '#dc3545';
    } else if (type === 'success') {
        toast.style.backgroundColor = '#28a745';
    }
    
    document.getElementById('toastContainer').appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 4000);
}