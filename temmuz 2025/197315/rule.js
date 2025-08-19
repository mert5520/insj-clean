/* OPT-197315 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 273 : 274;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        hide: `ins-custom-hide-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.page-content .sc-jLFzpH.eSIGIq.block-root:eq(0)',
    });

    const config = {
        desktopImage: 'https://web-image.useinsider.com/platypusaustralia/defaultImageLibrary/b9ca59da-9200-496a-acfa-8ebf370868d4-1751463946.jpeg',
        mobileImage: 'https://web-image.useinsider.com/platypusaustralia/defaultImageLibrary/238d2bdf-76a5-47c3-b24c-35a4c0c39413-1751463926.jpeg',
        redirectUrl: ' https://www.platypusshoes.com.au/shop/sale',
    };

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
            }

            return true;
        }
    };
    self.reset = () => {
        const { style, wrapper, hide } = selectors;

        Insider.dom(hide).removeClass(classes.hide);
        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, hide } = selectors;
        
        const customStyle = `
            ${wrapper} {
                width: 100%;
                height: 100%;
            }
            ${ hide } {
                display: none !important;
            }
        `;
        
        Insider.dom('<style>') .addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, goal } = classes;
        const { redirectUrl, mobileImage, desktopImage } = config;

        const outerHtml = `
            <div class="${ wrapper } ${ goal }">
                <a href="${redirectUrl}" target="_blank">
                    <img src="${isDesktop ? desktopImage : mobileImage}" alt="">
                </a>
            </div>`;
        
        Insider.dom(selectors.appendLocation).addClass(classes.hide).before(outerHtml);
    };

    return self.init();
})({});
/* OPT-197315 END */
