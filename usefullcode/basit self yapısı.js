/* OPT-196671 START */
((self) => {
    'use strict';

    const builderId = 196673;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'body',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };
    self.reset = () => {
        const { style, wrapper, overlay, modal } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ overlay }, ${ modal }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, container, header, content, footer, button, closeButton, 
                overlay, modal, hide, show, active, responsive, animate } = selectors;
        
        const customStyle = `
            ${overlay} {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                z-index: 9999;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            
            ${modal} {
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                max-width: ${config.sizes.desktop.width};
                width: ${isMobile ? config.sizes.mobile.width : config.sizes.desktop.width};
                max-height: 90vh;
                overflow: hidden;
                position: relative;
                animation: slideIn 0.3s ease-out;
            }
            
            ${header} {
                background: ${config.colors.primary};
                color: white;
                padding: 20px;
                text-align: center;
                font-size: ${isMobile ? config.sizes.mobile.fontSize : config.sizes.desktop.fontSize};
                font-weight: bold;
            }
            
            ${content} {
                padding: 20px;
                text-align: center;
            }
            
            ${footer} {
                padding: 20px;
                text-align: center;
                border-top: 1px solid #eee;
            }
            
            ${button} {
                background: ${config.colors.success};
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 4px;
                cursor: pointer;
                font-size: ${isMobile ? config.sizes.mobile.fontSize : config.sizes.desktop.fontSize};
                transition: background 0.3s ease;
            }
            
            ${button}:hover {
                background: ${config.colors.dark};
            }
            
            ${closeButton} {
                position: absolute;
                top: 10px;
                right: 10px;
                background: none;
                border: none;
                font-size: 20px;
                cursor: pointer;
                color: white;
            }
            
            ${hide} {
                display: none !important;
            }
            
            ${show} {
                display: block !important;
            }
            
            ${active} {
                background: ${config.colors.active} !important;
            }
            
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @media (max-width: 768px) {
                ${modal} {
                    margin: 20px;
                    width: calc(100% - 40px);
                }
            }
        `;
        
        Insider.dom('<style>')
            .addClass(classes.style)
            .html(customStyle)
            .appendTo('head');
    };

    self.buildHTML = () => {
        const { overlay, modal, header, content, footer, button, closeButton, goal } = classes;
        const { title, subtitle, buttonText, closeText } = config.texts;
        
        const outerHtml = `
            <div class="${overlay}">
                <div class="${modal}">
                    <button class="${closeButton}">${closeText}</button>
                    <div class="${header}">
                        ${title}
                    </div>
                    <div class="${content}">
                        <p>${subtitle}</p>
                    </div>
                    <div class="${footer}">
                        <button class="${button} ${goal}">${buttonText}</button>
                    </div>
                </div>
            </div>
        `;
        
        Insider.dom(selectors.appendLocation).append(outerHtml);
    };

    self.setEvents = () => {
        const { closeButton, button, overlay } = selectors;
        
        // Kapatma butonu event'i
        Insider.eventManager.once(`click.close:${variationId}`, closeButton, () => {
            self.hideCampaign();
        });
        
        // Overlay tıklama event'i
        Insider.eventManager.once(`click.overlay:${variationId}`, overlay, (event) => {
            if (event.target === event.currentTarget) {
                self.hideCampaign();
            }
        });
        
        // Ana buton event'i
        Insider.eventManager.once(`click.main:button:${variationId}`, button, () => {
            self.handleButtonClick();
        });
        
        // ESC tuşu event'i
        Insider.eventManager.once(`keydown.esc:${variationId}`, 'body', (event) => {
            if (event.key === 'Escape') {
                self.hideCampaign();
            }
        });
    };

    return self.init();
})({});
/* OPT-196671 END */
