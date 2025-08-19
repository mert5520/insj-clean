/* OPT-192047 START */
((self) => {
    'use strict';

    const builderId = {
        web: 663,
        mobile: 664,
        tablet: 665,
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const leadDataBuilderId = 666;
    const leadDataVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(leadDataBuilderId);

    const config = {
        tourTypes: ['Yurtdışı Turlar', 'Gemi Turları'],
        text: 'Tur hakkında daha detaylı bilgi almak için sizi aramamızı ister misiniz?',
        button: 'Biz Sizi Arayalım',
        infoImage: 'https://web-image.useinsider.com/setur/defaultImageLibrary/information-line-1746619650.png',
        phoneImage: 'https://web-image.useinsider.com/setur/defaultImageLibrary/phone-line-1746619650.png',
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        containerText: `ins-custom-container-text-${ variationId }`,
        containerButton: `ins-custom-container-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        subWrapper: `ins-sub-wrapper-${ variationId }`,
        infoElement: `ins-info-image-${ variationId }`,
        phoneElement: `ins-phone-image-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendSelector: '[name=overview]:last',
        tourType: '.sc-898fe5c2-2.gObxjZ:eq(1)',
        notificationContent: '.ins-notification-content',
        customProductName: '.ins-custom-product-name', /* OPT-193541 */
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId && self.isExactCategory()) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.isExactCategory = () => {
        const tourTypeText = Insider.dom(selectors.tourType)?.text();

        return Insider.fns.has(config.tourTypes, tourTypeText);
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, containerText, containerButton, infoElement, phoneElement, subWrapper } = selectors;

        const style =
        `${ wrapper } {
            display: flex;
            justify-content: space-between;
            width: 100%;
            padding: 8px;
            border-radius: 8px;
            border: 1px solid #C0B6F2;
            background-color: #EAE6FF;
            margin: 10px 0px;
            gap: 20px;
        }
        ${ containerText } {
            display: flex;
            font-size: 16px;
            font-family: 'Source Sans Pro', sans-serif;
            align-items: center;
            color: #5243AA;
            font-weight: 400;
        }
        ${ containerButton } {
            display: flex;
            text-align: center;
            font-family: 'Source Sans Pro', sans-serif;
            font-size: 16px;
            font-weight: bold;
            color: #5243AA;
            text-decoration: underline !important;
            border: none;
            background-color: transparent;
            cursor: pointer;
        }
        ${ containerButton }:hover {
            background-color: transparent;
            color: #5243AA;
        }
        ${ infoElement } {
            width: 24px;
            height: 24px;
        }
        ${ phoneElement } {
            width: 20px;
            height: 20px;
        }
        ${ subWrapper } {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 3px;
        }
        @media (max-width: 768px) {
            ${ containerText } {
                font-size: 14px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, containerText, containerButton, infoElement, phoneElement, subWrapper, goal } = classes;
        const { text, button, infoImage, phoneImage } = config;

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ subWrapper }">
                <img class="${ infoElement }" src="${ infoImage }">
                <p class="${ containerText }">${ text }</p>
            </div>
            <div class="${ subWrapper }">
                <img class="${ phoneElement }" src="${ phoneImage }">
                <button class="${ containerButton }">${ button }</button>
            </div>
        </div>`;

        Insider.dom(selectors.appendSelector).after(outerHtml);
    };

    self.setEvents = () => {
        const { containerButton, notificationContent } = selectors;

        Insider.eventManager.once(`${ Insider.browser.isDesktop() ? 'click' : 'touchend' }.call:button:${ variationId }`,
            containerButton, () => {
                Insider.storage.localStorage.remove(`sp-camp-${ leadDataVariationId }`);

                setTimeout(() => {
                    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                    Insider.campaign.info.show(leadDataVariationId);
                }, 300);

                Insider.fns.onElementLoaded(notificationContent, ($notificationContent) => {
                    $notificationContent.css('border-radius', '8px', 'important');

                    self.changeProductName(); /* OPT-193541 */
                }).listen();
            });
    };

    /* OPT-193541 START */
    self.changeProductName = () => {
        const { customProductName } = selectors;
        const name = decodeURIComponent(Insider.systemRules.call('getCurrentProduct').name ?? '');
        const $productName = Insider.dom(customProductName);

        $productName?.text?.($productName.text()?.trim().replace('{{ product_name }}', name));
    };
    /* OPT-193541 END */

    return self.init();
})({});
/* OPT-192047 END */