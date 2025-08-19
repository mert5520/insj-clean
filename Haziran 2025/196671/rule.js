/* OPT-196671 START */
((self) => {
    'use strict';

    const builderId = 196673;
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
        quickAddButton: '.sc-EmgEd.cysYs',
        colorSelector: '.sc-hdyzPZ.eMjJMq',
        ratingStars: '.sc-gFeNAA.jPjcaI',
        price: '.sc-kxCoLp.igvUhG',
        sizeSelector: '.sc-eHIRxx.hbpwBw',
        afterPaymentParagraf: '.sc-gZVZiL.HEbUs',
        sizeTitle: '.sc-PlqmI.gblLeM'
    });

    self.init = () => {
        self.reset();
        self.buildCSS();
        self.setEvents();
    };

    self.reset = () => {
        const { style, hide } = selectors;

        Insider.dom(`${ style }, ${ hide }`).remove();
    };

    self.buildCSS = () => {
        const { hide } = selectors;

        const customStyle = `
            ${ hide } {
                display: none !important;
            }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideElementsWithRetry = (container, selectorsToHide, maxAttempts = 5) => {
        let attempts = 0;

        const attemptHide = () => {
            attempts++;

            selectorsToHide.forEach((selector) => {
                const $element = container.find(selector);

                if ($element.length) {
                    $element.addClass(classes.hide);
                }
            });

            if (attempts < maxAttempts) {
                setTimeout(attemptHide, 1000);
            }
        };

        attemptHide();
    };

    self.setEvents = () => {
        Insider.eventManager.once(`pointerup.quick:add:${ variationId }`, '.sc-EmgEd.cysYs', ({ currentTarget }) => {
            setTimeout(() => {
                Insider.fns.onElementLoaded('.sc-igYsKa.gpZRiF', () => {
                    const $productContainer = Insider.dom(currentTarget).closest('[data-analytics-plp="prod-results"]');

                    if ($productContainer.length) {
                        const elementsToHide = [
                            selectors.price,
                            selectors.colorSelector,
                            selectors.ratingStars,
                            selectors.sizeTitle,
                            selectors.sizeSelector
                        ];

                        self.hideElementsWithRetry($productContainer, elementsToHide);
                    }
                }).listen();
            }, 3000);
        });
    };

    return self.init();
})({});
/* OPT-196671 END */
