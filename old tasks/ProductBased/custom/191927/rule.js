/* OPT-188983 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 1605,
        tablet: 1606,
        mobile: 1607,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config =  {
        text: 'Pay Drop Off / Pick Up',
        closeButtonText: 'X',
        link: ' https://lutondropoff.apcoa.com/',
    };

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        customLink: `ins-custom-link-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: 'body',
    });

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.buildHTML();
                self.buildCSS();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper, closeButton } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ closeButton }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, closeButton } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            position: fixed;
            top: 50%;
            right: 0;
            transform: translate(34%, -50%) rotate(90deg);
            z-index: 1000;
            background-color: #FFD000;
            padding: 20px;
            cursor: pointer;
        }
        ${ closeButton } {
            position: fixed;
            top: 40%;
            right: 8px;
            transform: translate(34%, -50%) rotate(90deg);
            z-index: 1001;
        }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, closeButton, customLink, goal } = classes;
        const { closeButtonText, text, link } = config;

        const outerHtml = `
        <div class="${ closeButton }"> 
                ${ closeButtonText }
        </div>
        <a href="${ link }" class="${ customLink } ${ goal } ${ wrapper }">
            ${ text }
        </a>`;

        Insider.dom(selectors.appendTo).append(outerHtml);
    };

    self.setEvents = () => {
        const { closeButton } = selectors;

        Insider.eventManager.once(`click.close:${ variationId }`, closeButton, () => {
            self.reset();
        });
    };

    return self.init();
})({});
/* OPT-188983 END */