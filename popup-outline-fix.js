/* Popup Outline Fix - JavaScript Çözümü */

(function() {
    'use strict';
    
    // Outline'ı kaldırmak için CSS ekle
    function addOutlineFixCSS() {
        const style = document.createElement('style');
        style.textContent = `
            /* Popup Outline Fix */
            .popup *,
            [class*="popup"] *,
            [class*="overlay"] *,
            [class*="modal"] *,
            [class*="dialog"] *,
            [class*="ins-"] * {
                outline: none !important;
            }
            
            .popup *:focus,
            [class*="popup"] *:focus,
            [class*="overlay"] *:focus,
            [class*="modal"] *:focus,
            [class*="dialog"] *:focus,
            [class*="ins-"] *:focus {
                outline: none !important;
                box-shadow: none !important;
            }
            
            /* Webkit ve Firefox için ek güvenlik */
            .popup *::-webkit-focus-ring-color,
            [class*="popup"] *::-webkit-focus-ring-color,
            [class*="overlay"] *::-webkit-focus-ring-color,
            [class*="modal"] *::-webkit-focus-ring-color,
            [class*="dialog"] *::-webkit-focus-ring-color,
            [class*="ins-"] *::-webkit-focus-ring-color {
                outline: none !important;
            }
            
            .popup *:-moz-focusring,
            [class*="popup"] *:-moz-focusring,
            [class*="overlay"] *:-moz-focusring,
            [class*="modal"] *:-moz-focusring,
            [class*="dialog"] *:-moz-focusring,
            [class*="ins-"] *:-moz-focusring {
                outline: none !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Tüm popup elementlerini bul ve outline'ı kaldır
    function removeOutlinesFromPopups() {
        const popupSelectors = [
            '.popup',
            '[class*="popup"]',
            '[class*="overlay"]',
            '[class*="modal"]',
            '[class*="dialog"]',
            '[class*="ins-"]'
        ];
        
        popupSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                // Element ve tüm alt elementlerinin outline'ını kaldır
                const allElements = element.querySelectorAll('*');
                allElements.forEach(el => {
                    el.style.outline = 'none';
                    el.style.boxShadow = 'none';
                });
                
                // Element'in kendisinin de outline'ını kaldır
                element.style.outline = 'none';
                element.style.boxShadow = 'none';
            });
        });
    }
    
    // Focus event listener'ları ekle
    function addFocusListeners() {
        document.addEventListener('focusin', function(e) {
            const target = e.target;
            
            // Eğer focus olan element bir popup içindeyse outline'ı kaldır
            if (target.closest('.popup') || 
                target.closest('[class*="popup"]') || 
                target.closest('[class*="overlay"]') || 
                target.closest('[class*="modal"]') || 
                target.closest('[class*="dialog"]') || 
                target.closest('[class*="ins-"]')) {
                
                target.style.outline = 'none';
                target.style.boxShadow = 'none';
            }
        });
    }
    
    // MutationObserver ile dinamik olarak eklenen popup'ları izle
    function observeDynamicPopups() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1) { // Element node
                            // Yeni eklenen element popup mu kontrol et
                            if (node.classList && (
                                node.classList.contains('popup') ||
                                Array.from(node.classList).some(cls => 
                                    cls.includes('popup') || 
                                    cls.includes('overlay') || 
                                    cls.includes('modal') || 
                                    cls.includes('dialog') ||
                                    cls.includes('ins-')
                                )
                            )) {
                                // Popup bulundu, outline'ları kaldır
                                setTimeout(removeOutlinesFromPopups, 100);
                            }
                            
                            // Alt elementlerde popup var mı kontrol et
                            const popupElements = node.querySelectorAll('.popup, [class*="popup"], [class*="overlay"], [class*="modal"], [class*="dialog"], [class*="ins-"]');
                            if (popupElements.length > 0) {
                                setTimeout(removeOutlinesFromPopups, 100);
                            }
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
    
    // Ana fonksiyon
    function initPopupOutlineFix() {
        // CSS ekle
        addOutlineFixCSS();
        
        // Mevcut popup'lardan outline'ları kaldır
        removeOutlinesFromPopups();
        
        // Focus listener'ları ekle
        addFocusListeners();
        
        // Dinamik popup'ları izle
        observeDynamicPopups();
        
        // Periyodik olarak kontrol et (güvenlik için)
        setInterval(removeOutlinesFromPopups, 2000);
    }
    
    // DOM yüklendiğinde başlat
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPopupOutlineFix);
    } else {
        initPopupOutlineFix();
    }
    
    // Insider popup'ları için özel kontrol
    if (typeof Insider !== 'undefined') {
        // Insider event'lerini dinle
        Insider.eventManager && Insider.eventManager.on('popup.show', function() {
            setTimeout(removeOutlinesFromPopups, 500);
        });
        
        Insider.eventManager && Insider.eventManager.on('popup.ready', function() {
            setTimeout(removeOutlinesFromPopups, 500);
        });
    }
    
})(); 