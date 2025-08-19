(function() {
    'use strict';
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initButtonEvents);
    } else {
        initButtonEvents();
    }
    
    function initButtonEvents() {
        const buttons = document.querySelectorAll('button');
        
        buttons.forEach(function(button) {
            button.addEventListener('click', handleButtonClick);
        });
        
        document.addEventListener('click', function(event) {
            if (event.target.matches('button')) {
                handleButtonClick(event);
            }
        });
    }
    
    function handleButtonClick(event) {
        console.log('Button clicked:', event.target);
        console.log('Button text:', event.target.textContent);
        console.log('Button type:', event.target.type);
    }
    
})(); 