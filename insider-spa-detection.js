/* Insider.js SPA Sayfa Geçişi Algılama */
((self) => {
    'use strict';

    // Insider.js kontrolü
    if (typeof Insider === 'undefined') {
        console.warn('Insider.js bulunamadı!');
        return;
    }

    let currentURL = window.location.href;
    let lastTransitionTime = 0;

    // Sayfa geçişi algılama fonksiyonu
    self.detectPageTransition = (method) => {
        const now = Date.now();
        const newURL = window.location.href;

        // Çok sık tetiklenmeyi önle (1 saniye)
        if (now - lastTransitionTime < 1000) {
            return;
        }

        // URL değişmediyse geçiş yok
        if (newURL === currentURL) {
            return;
        }

        lastTransitionTime = now;

        // Insider event tracking
        Insider.event.track('spa_page_transition', {
            method: method,
            from_url: currentURL,
            to_url: newURL,
            timestamp: now,
            user_agent: navigator.userAgent
        });

        // Insider storage'a kaydet
        Insider.storage.localStorage.set({
            name: 'spa_last_transition',
            value: JSON.stringify({
                method: method,
                from: currentURL,
                to: newURL,
                time: now
            })
        });

        console.log(`[Insider SPA] Sayfa geçişi: ${currentURL} -> ${newURL} (${method})`);

        currentURL = newURL;
    };

    // URL değişikliklerini izle
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function() {
        originalPushState.apply(this, arguments);
        self.detectPageTransition('pushState');
    };

    history.replaceState = function() {
        originalReplaceState.apply(this, arguments);
        self.detectPageTransition('replaceState');
    };

    window.addEventListener('popstate', () => {
        self.detectPageTransition('popstate');
    });

    // DOM değişikliklerini izle (sayfa içeriği değişiklikleri için)
    const observer = new MutationObserver((mutations) => {
        let hasSignificantChange = false;

        mutations.forEach((mutation) => {
            if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                const addedNodes = Array.from(mutation.addedNodes);
                hasSignificantChange = addedNodes.some(node => {
                    return node.nodeType === 1 && (
                        node.classList?.contains('page') ||
                        node.classList?.contains('view') ||
                        node.classList?.contains('component') ||
                        node.id?.includes('page') ||
                        node.id?.includes('view') ||
                        node.tagName === 'MAIN' ||
                        node.tagName === 'ARTICLE'
                    );
                });
            }
        });

        if (hasSignificantChange) {
            self.detectPageTransition('domChange');
        }
    });

    // Observer'ı başlat
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'id']
    });

    // İlk sayfa yüklemesini kaydet
    Insider.event.track('spa_initial_load', {
        url: currentURL,
        timestamp: Date.now()
    });

    console.log('[Insider SPA] Sayfa geçişi algılama sistemi başlatıldı');

})({});

// Kullanım:
// Bu script otomatik olarak çalışır ve Insider.js ile entegre olur
// Sayfa geçişleri 'spa_page_transition' event'i olarak track edilir 