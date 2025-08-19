/* SPA Sayfa Geçişi Algılama Sistemi */
((self) => {
    'use strict';

    // Sayfa geçiş durumunu takip etmek için
    let currentPage = window.location.href;
    let pageTransitionCount = 0;

    // Konfigürasyon
    const config = {
        debug: true,
        trackScrollPosition: true,
        trackUserInteraction: true,
        minTimeBetweenTransitions: 1000, // ms
        lastTransitionTime: 0
    };

    // Log fonksiyonu
    const log = (message, data = null) => {
        if (config.debug) {
            console.log(`[SPA Detection] ${message}`, data || '');
        }
    };

    // Sayfa geçişi algılama yöntemleri
    const detectionMethods = {
        // 1. URL değişikliklerini izleme
        urlChange: () => {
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
        },

        // 2. DOM değişikliklerini izleme
        domChanges: () => {
            const observer = new MutationObserver((mutations) => {
                let significantChange = false;
                
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                        // Yeni elementler eklendi
                        const addedElements = Array.from(mutation.addedNodes);
                        const hasSignificantContent = addedElements.some(node => {
                            return node.nodeType === 1 && (
                                node.classList?.contains('page') ||
                                node.classList?.contains('view') ||
                                node.classList?.contains('component') ||
                                node.id?.includes('page') ||
                                node.id?.includes('view')
                            );
                        });
                        
                        if (hasSignificantContent) {
                            significantChange = true;
                        }
                    }
                });

                if (significantChange) {
                    self.detectPageTransition('domChange');
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['class', 'id']
            });
        },

        // 3. Router events dinleme (popüler framework'ler için)
        routerEvents: () => {
            // React Router
            if (window.ReactRouterDOM) {
                log('React Router tespit edildi');
            }

            // Vue Router
            if (window.Vue && window.Vue.prototype.$router) {
                log('Vue Router tespit edildi');
            }

            // Angular Router
            if (window.angular) {
                log('Angular tespit edildi');
            }

            // Genel router event listener
            window.addEventListener('router:change', (event) => {
                self.detectPageTransition('routerEvent', event.detail);
            });
        },

        // 4. Sayfa yükleme durumunu izleme
        pageLoadState: () => {
            let isLoading = false;

            // Loading göstergelerini izle
            const loadingSelectors = [
                '.loading',
                '.spinner',
                '.loader',
                '[data-loading]',
                '.page-loading'
            ];

            const checkLoadingState = () => {
                const loadingElements = document.querySelectorAll(loadingSelectors.join(','));
                const newLoadingState = loadingElements.length > 0;

                if (newLoadingState !== isLoading) {
                    isLoading = newLoadingState;
                    if (!isLoading) {
                        // Loading bitti, sayfa geçişi tamamlandı
                        self.detectPageTransition('pageLoadComplete');
                    }
                }
            };

            setInterval(checkLoadingState, 100);
        },

        // 5. Scroll pozisyonunu izleme
        scrollPosition: () => {
            if (!config.trackScrollPosition) return;

            let lastScrollTop = window.pageYOffset;
            
            window.addEventListener('scroll', () => {
                const currentScrollTop = window.pageYOffset;
                
                // Ani scroll değişiklikleri sayfa geçişini gösterebilir
                if (Math.abs(currentScrollTop - lastScrollTop) > 500) {
                    self.detectPageTransition('scrollJump');
                }
                
                lastScrollTop = currentScrollTop;
            });
        }
    };

    // Sayfa geçişi algılama ana fonksiyonu
    self.detectPageTransition = (method, additionalData = null) => {
        const now = Date.now();
        
        // Çok sık tetiklenmeyi önle
        if (now - config.lastTransitionTime < config.minTimeBetweenTransitions) {
            return;
        }

        const newPage = window.location.href;
        
        // URL değişmediyse ve DOM değişikliği değilse, sayfa geçişi değil
        if (newPage === currentPage && method !== 'domChange' && method !== 'pageLoadComplete') {
            return;
        }

        config.lastTransitionTime = now;
        pageTransitionCount++;

        const transitionData = {
            method: method,
            from: currentPage,
            to: newPage,
            timestamp: now,
            transitionCount: pageTransitionCount,
            additionalData: additionalData,
            userAgent: navigator.userAgent,
            referrer: document.referrer
        };

        log('Sayfa geçişi algılandı', transitionData);

        // Insider.js ile entegrasyon
        if (typeof Insider !== 'undefined') {
            // Insider event tracking
            Insider.event.track('page_transition', {
                method: method,
                from_page: currentPage,
                to_page: newPage,
                transition_count: pageTransitionCount
            });

            // Insider storage'a kaydet
            Insider.storage.localStorage.set({
                name: 'last_page_transition',
                value: JSON.stringify(transitionData)
            });
        }

        // Custom event tetikle
        window.dispatchEvent(new CustomEvent('spa:pageTransition', {
            detail: transitionData
        }));

        currentPage = newPage;
    };

    // Sayfa geçişi istatistikleri
    self.getPageTransitionStats = () => {
        return {
            totalTransitions: pageTransitionCount,
            currentPage: currentPage,
            lastTransitionTime: config.lastTransitionTime
        };
    };

    // Manuel sayfa geçişi tetikleme
    self.triggerPageTransition = (method = 'manual') => {
        self.detectPageTransition(method);
    };

    // Başlatma fonksiyonu
    self.init = () => {
        log('SPA Sayfa Geçişi Algılama sistemi başlatılıyor...');

        // Tüm algılama yöntemlerini başlat
        Object.values(detectionMethods).forEach(method => {
            try {
                method();
            } catch (error) {
                log('Algılama yöntemi başlatılırken hata:', error);
            }
        });

        // İlk sayfa yüklemesini kaydet
        self.detectPageTransition('initialLoad');

        log('SPA Sayfa Geçişi Algılama sistemi başlatıldı');
    };

    // Global erişim için
    window.SPAPageDetection = self;

    // Otomatik başlat
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', self.init);
    } else {
        self.init();
    }

})({});

// Kullanım örnekleri:
/*
// Sayfa geçişlerini dinle
window.addEventListener('spa:pageTransition', (event) => {
    console.log('Sayfa geçişi:', event.detail);
});

// İstatistikleri al
const stats = window.SPAPageDetection.getPageTransitionStats();
console.log('Geçiş istatistikleri:', stats);

// Manuel geçiş tetikle
window.SPAPageDetection.triggerPageTransition('custom');
*/ 