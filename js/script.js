document.addEventListener("DOMContentLoaded", () => {
    // 1. Intersection Observer for scroll animations (fade-in-up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // 10% 정도 화면에 나타나면 애니메이션 실행
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // If the element has a transition-delay defined in HTML style, let it handle the staggering.
                // Otherwise, we can add a basic class.
                entry.target.classList.add('is-visible');
                
                // 애니메이션이 한 번 실행되면 다시 관찰하지 않음 (성능 최적화)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 관찰할 대상 요소들 (Figma 디자인에서 정의된 모든 fade-in-up 클래스)
    const animateElements = document.querySelectorAll('.fade-in-up');
    animateElements.forEach((el) => {
        scrollObserver.observe(el);
    });

    // 2. 부드러운 스크롤 (GNB 메뉴 클릭 시)
    const navLinks = document.querySelectorAll('.gnb nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 3. Space 섹션 패럴랙스 (단순 스크롤 비율 계산)
    const spaceSection = document.querySelector('.space-section');
    const spaceParallax = document.querySelector('.space-parallax');
    
    if (spaceSection && spaceParallax) {
        window.addEventListener('scroll', () => {
            const rect = spaceSection.getBoundingClientRect();
            // 화면에 보이는 구간에 들어왔을 때만 패럴랙스 적용
            if(rect.top < window.innerHeight && rect.bottom > 0) {
                const scrollRatio = 1 - (rect.bottom / (window.innerHeight + rect.height));
                // -10% 에서 시작해 조금씩 이동하는 패럴랙스 효과 (단위: px 혹은 %)
                const moveY = (scrollRatio * 20) - 10; 
                spaceParallax.style.transform = `translateY(${moveY}%)`;
            }
        }, { passive: true });
    }
});
