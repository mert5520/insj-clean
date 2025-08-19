/* Line Clamp 3 - JavaScript Fallback */

// Line clamp fonksiyonu
function applyLineClamp(element, lines = 3) {
    if (!element) return;
    
    // Webkit line-clamp destekleniyorsa kullan
    if (CSS.supports('-webkit-line-clamp', lines.toString())) {
        element.style.display = '-webkit-box';
        element.style.webkitLineClamp = lines;
        element.style.webkitBoxOrient = 'vertical';
        element.style.overflow = 'hidden';
        element.style.textOverflow = 'ellipsis';
        return;
    }
    
    // Fallback: JavaScript ile line clamp
    const lineHeight = parseFloat(window.getComputedStyle(element).lineHeight) || 1.2;
    const maxHeight = lineHeight * lines;
    
    element.style.maxHeight = maxHeight + 'em';
    element.style.overflow = 'hidden';
    element.style.position = 'relative';
    
    // "..." ekle
    const ellipsis = document.createElement('span');
    ellipsis.textContent = '...';
    ellipsis.style.position = 'absolute';
    ellipsis.style.bottom = '0';
    ellipsis.style.right = '0';
    ellipsis.style.background = window.getComputedStyle(element).background;
    ellipsis.style.paddingLeft = '4px';
    
    element.appendChild(ellipsis);
}

// Tüm line-clamp sınıflarına uygula
function applyAllLineClamps() {
    // Line clamp 1
    document.querySelectorAll('.line-clamp-1').forEach(el => {
        applyLineClamp(el, 1);
    });
    
    // Line clamp 2
    document.querySelectorAll('.line-clamp-2').forEach(el => {
        applyLineClamp(el, 2);
    });
    
    // Line clamp 3
    document.querySelectorAll('.line-clamp-3').forEach(el => {
        applyLineClamp(el, 3);
    });
    
    // Line clamp 4
    document.querySelectorAll('.line-clamp-4').forEach(el => {
        applyLineClamp(el, 4);
    });
    
    // Line clamp 5
    document.querySelectorAll('.line-clamp-5').forEach(el => {
        applyLineClamp(el, 5);
    });
}

// Dinamik olarak eklenen elementler için
function observeLineClampElements() {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeType === 1) { // Element node
                        // Yeni eklenen elementlerde line-clamp sınıfları var mı kontrol et
                        if (node.classList) {
                            const lineClampClasses = ['line-clamp-1', 'line-clamp-2', 'line-clamp-3', 'line-clamp-4', 'line-clamp-5'];
                            lineClampClasses.forEach(className => {
                                if (node.classList.contains(className)) {
                                    const lines = parseInt(className.split('-')[2]);
                                    setTimeout(() => applyLineClamp(node, lines), 100);
                                }
                            });
                        }
                        
                        // Alt elementlerde line-clamp sınıfları var mı kontrol et
                        const lineClampElements = node.querySelectorAll('.line-clamp-1, .line-clamp-2, .line-clamp-3, .line-clamp-4, .line-clamp-5');
                        lineClampElements.forEach(el => {
                            const className = Array.from(el.classList).find(cls => cls.startsWith('line-clamp-'));
                            if (className) {
                                const lines = parseInt(className.split('-')[2]);
                                setTimeout(() => applyLineClamp(el, lines), 100);
                            }
                        });
                    }
                });
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Utility fonksiyonlar
const LineClamp = {
    // Belirli bir elemente line clamp uygula
    apply: function(element, lines = 3) {
        applyLineClamp(element, lines);
    },
    
    // Tüm line-clamp sınıflarına uygula
    applyAll: function() {
        applyAllLineClamps();
    },
    
    // Dinamik elementleri izle
    observe: function() {
        observeLineClampElements();
    },
    
    // Responsive line clamp
    responsive: function(element, desktopLines = 3, mobileLines = 2) {
        const applyResponsive = () => {
            const isMobile = window.innerWidth <= 768;
            const lines = isMobile ? mobileLines : desktopLines;
            applyLineClamp(element, lines);
        };
        
        applyResponsive();
        window.addEventListener('resize', applyResponsive);
    }
};

// DOM yüklendiğinde başlat
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        LineClamp.applyAll();
        LineClamp.observe();
    });
} else {
    LineClamp.applyAll();
    LineClamp.observe();
}

// Global olarak erişilebilir yap
window.LineClamp = LineClamp;

// Kullanım örnekleri:
/*
// 1. CSS sınıfı ile
<div class="line-clamp-3">Uzun metin...</div>

// 2. JavaScript ile
LineClamp.apply(document.querySelector('.my-text'), 3);

// 3. Responsive
LineClamp.responsive(document.querySelector('.my-text'), 3, 2);

// 4. Tüm elementlere uygula
LineClamp.applyAll();
*/ 