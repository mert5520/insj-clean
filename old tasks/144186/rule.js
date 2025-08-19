/* OPT-188983 START */
((self) => {
    'use strict';

    /* OPT-191432 START */
    const builderId = {
        web: 45,
        tablet: 46,
        mobile: 47,
    }[Insider.browser.getPlatform()];
    /* OPT-191432 END */

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const config =  [
        'Free Us Mainland Delivery on orders over $100',
        'Free returns & exchanges on al US mainland orders',
        '$6 shipping to US mainlan on orders under $100',
        'Express and International shipping options available',
    ];

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        cloneElement: 'clonnedElemet',
    };

    /* OPT-191432 START */
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: 'div:has(button:contains("Delivery & Returns")):last li:last',
        partnerElements: 'div:has(button:contains("Delivery & Returns")):last li',
        button: 'button:contains("Delivery & Returns")',
        divLast: 'div:last',
    });
    /* OPT-191432 END */

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            self.listenPartnerElement();
        }
    };

    /* OPT-191432 START */
    self.listenPartnerElement = () => {
        Insider.eventManager.once(`click.delivery:button:${ variationId }`, selectors.button, () => {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.buildHTML();
                self.listenPartnerElement();
            }

            Insider.campaign.custom.show(variationId);
        });
    };

    self.reset = () => {
        const { goal, cloneElement } = selectors;

        Insider.dom(goal).removeClass(classes.goal);
        Insider.dom(cloneElement).remove();
    };

    self.buildHTML = () => {
        const { cloneElement, goal } = classes;
        const { appendTo, partnerElements, divLast } = selectors;

        const $lastListElement = Insider.dom(appendTo);
        const $clonedElement = $lastListElement.clone().addClass(cloneElement);

        $lastListElement.after($clonedElement);

        const $partnerElements = Insider.dom(partnerElements);

        $partnerElements.each((index, element) => {
            const $lastDiv = Insider.dom(element).addClass(goal).find(divLast);

            if ($lastDiv.length && config[index]) {
                $lastDiv.text(config[index]);
            }
        });
    };
    /* OPT-191432 END */

    self.init();
})({});
/* OPT-188983 END */