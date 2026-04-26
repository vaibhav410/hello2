document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons({ attrs: { 'stroke-width': 1.5 } });

    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
        if (mobileMenuClose) {
            mobileMenuClose.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        }
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });
    }

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // Hero Section Scroll Animation (from Folder B)
    const heroSection = document.getElementById('hero');
    const heroLeft = document.getElementById('hero-left');
    const heroRight = document.getElementById('hero-right');
    const heroCenter = document.getElementById('hero-center');
    const heroText = document.getElementById('hero-text');
    const heroGrid = document.getElementById('hero-grid');

    if (heroSection && heroLeft && heroRight && heroCenter && heroText) {
        const handleScroll = () => {
            if (!heroSection) return;
            
            const rect = heroSection.getBoundingClientRect();
            const scrollableHeight = window.innerHeight * 2;
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
            
            // Text fades out first (0 to 0.2)
            const textOpacity = Math.max(0, 1 - (progress / 0.2));
            
            // Image transforms start after text fades (0.2 to 1)
            const imageProgress = Math.max(0, Math.min(1, (progress - 0.2) / 0.8));
            
            // Smooth interpolations - More balanced distribution
            const centerWidth = 100 - (imageProgress * 80);
            const sideWidth = imageProgress * 40;
            const sideTranslateLeft = -100 + (imageProgress * 100);
            const sideTranslateRight = 100 - (imageProgress * 100);
            const sideTranslateY = -(imageProgress * 15);
            const gap = imageProgress * 8;

            if (heroLeft) {
                heroLeft.style.width = `${sideWidth}%`;
                heroLeft.style.gap = `${gap}px`;
                heroLeft.style.transform = `translateX(${sideTranslateLeft}%) translateY(${sideTranslateY}%)`;
                heroLeft.style.opacity = imageProgress;
            }
            if (heroRight) {
                heroRight.style.width = `${sideWidth}%`;
                heroRight.style.gap = `${gap}px`;
                heroRight.style.transform = `translateX(${sideTranslateRight}%) translateY(${sideTranslateY}%)`;
                heroRight.style.opacity = imageProgress;
            }
            if (heroCenter) {
                heroCenter.style.width = `${centerWidth}%`;
            }
            if (heroText) {
                heroText.style.opacity = textOpacity;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    // Intersection Observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.15 });

    document.querySelectorAll('.animate-reveal-up, .animate-reveal-left, .animate-reveal-right, .animate-bento').forEach((el) => { 
        observer.observe(el);
    });
});