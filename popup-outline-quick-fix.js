/* Popup Outline Quick Fix - Mevcut kodunuza ekleyin */

// Bu kodu popup'ınızın CSS kısmına ekleyin
const outlineFixCSS = `
    /* Outline Fix */
    * {
        outline: none !important;
    }
    
    *:focus {
        outline: none !important;
        box-shadow: none !important;
    }
    
    /* Webkit ve Firefox için */
    *::-webkit-focus-ring-color {
        outline: none !important;
    }
    
    *:-moz-focusring {
        outline: none !important;
    }
`;

// Bu fonksiyonu popup'ınızın JavaScript kısmına ekleyin
function removePopupOutlines() {
    // CSS ekle
    const style = document.createElement('style');
    style.textContent = outlineFixCSS;
    document.head.appendChild(style);
    
    // Tüm elementlerin outline'ını kaldır
    const allElements = document.querySelectorAll('*');
    allElements.forEach(el => {
        el.style.outline = 'none';
        el.style.boxShadow = 'none';
    });
    
    // Focus event listener ekle
    document.addEventListener('focusin', function(e) {
        e.target.style.outline = 'none';
        e.target.style.boxShadow = 'none';
    });
}

// Popup açıldığında çağırın
// removePopupOutlines();

// Veya popup'ınızın show fonksiyonuna ekleyin:
/*
function showPopup() {
    // ... mevcut popup kodu ...
    
    // Outline'ları kaldır
    removePopupOutlines();
}
*/ 