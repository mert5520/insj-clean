/* Popup Outline Integration Example */

// Mevcut popup kodunuza bu şekilde entegre edebilirsiniz:

// ÖRNEK 1: CSS kısmına ekleme
const customStyle = `
    ${ popupOverlay } {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    }
    ${ popup } {
        background: white;
        padding: 24px;
        border-radius: 8px;
        width: 100%;
        max-width: 480px;
        position: relative;
    }
    
    /* OUTLINE FIX - Bu kısmı ekleyin */
    ${ popupOverlay } *,
    ${ popup } * {
        outline: none !important;
    }
    
    ${ popupOverlay } *:focus,
    ${ popup } *:focus {
        outline: none !important;
        box-shadow: none !important;
    }
    
    /* Webkit ve Firefox için */
    ${ popupOverlay } *::-webkit-focus-ring-color,
    ${ popup } *::-webkit-focus-ring-color {
        outline: none !important;
    }
    
    ${ popupOverlay } *:-moz-focusring,
    ${ popup } *:-moz-focusring {
        outline: none !important;
    }
`;

// ÖRNEK 2: JavaScript fonksiyonuna ekleme
function showPopup() {
    // Mevcut popup kodu
    const popupElement = document.createElement('div');
    popupElement.className = popupOverlay;
    popupElement.innerHTML = `
        <div class="${popup}">
            <h2>Popup Başlığı</h2>
            <p>Popup içeriği</p>
            <button>Kapat</button>
        </div>
    `;
    document.body.appendChild(popupElement);
    
    // OUTLINE FIX - Bu kısmı ekleyin
    removeOutlinesFromPopup(popupElement);
    
    // Focus listener ekle
    popupElement.addEventListener('focusin', function(e) {
        e.target.style.outline = 'none';
        e.target.style.boxShadow = 'none';
    });
}

// Outline kaldırma fonksiyonu
function removeOutlinesFromPopup(popupElement) {
    // Popup içindeki tüm elementlerin outline'ını kaldır
    const allElements = popupElement.querySelectorAll('*');
    allElements.forEach(el => {
        el.style.outline = 'none';
        el.style.boxShadow = 'none';
    });
    
    // Popup'ın kendisinin de outline'ını kaldır
    popupElement.style.outline = 'none';
    popupElement.style.boxShadow = 'none';
}

// ÖRNEK 3: Insider popup'ları için
if (typeof Insider !== 'undefined') {
    // Insider popup event'lerini dinle
    Insider.eventManager.on('popup.show', function() {
        setTimeout(function() {
            // Tüm popup elementlerini bul
            const popupElements = document.querySelectorAll('[class*="popup"], [class*="overlay"], [class*="ins-"]');
            popupElements.forEach(popup => {
                removeOutlinesFromPopup(popup);
            });
        }, 100);
    });
}

// ÖRNEK 4: MutationObserver ile dinamik popup'ları izleme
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
                            cls.includes('ins-')
                        )
                    )) {
                        // Popup bulundu, outline'ları kaldır
                        setTimeout(() => removeOutlinesFromPopup(node), 100);
                    }
                }
            });
        }
    });
});

// Observer'ı başlat
observer.observe(document.body, {
    childList: true,
    subtree: true
});

// ÖRNEK 5: Basit CSS çözümü (en kolay)
// Bu CSS'i sayfanıza ekleyin:
/*
.popup *,
[class*="popup"] *,
[class*="overlay"] *,
[class*="ins-"] * {
    outline: none !important;
}

.popup *:focus,
[class*="popup"] *:focus,
[class*="overlay"] *:focus,
[class*="ins-"] *:focus {
    outline: none !important;
    box-shadow: none !important;
}
*/ 