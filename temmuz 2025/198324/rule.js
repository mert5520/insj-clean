/* OPT-198324 START */
((self) => {
    'use strict';

    const builderId = {
        web: 154,
        tablet: 155,
        mobile: 156,
    }[Insider.browser.getPlatform()];
    let visitCount = 0;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        modalImg: `ins-modal-img-${ variationId }`,
        modalContent: `ins-modal-content-${ variationId }`,
        modalTitle: `ins-modal-title-${ variationId }`,
        modalText: `ins-modal-text-${ variationId }`,
        modalClose: `ins-modal-close-${ variationId }`,
        modalWrapper: `ins-modal-wrapper-${ variationId }`,
    };

    const config = {
        image: 'https://web-image.useinsider.com/pixmaniadev/defaultImageLibrary/Image_stock%20limite-1750777964.png',
        title: 'personnes regardent ce produit en ce moment.',
        text: 'Ne tardez pas, le stock est limité ! ',
        close: 'X',
        closeGoal: 12,
        cartGoal: 14,
        campaingUrls: [
            'https://stg.pixmania.com/fr/fr/pack-switch-2-et-mario-kart-world-console-de-jeu-portable-79-256go-noir-397253.html',
            'https://www.pixmania.com/fr/fr/switch-2-console-de-jeux-portable-79-256go-noir-397255.html',
        ],
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'body',
    });

    self.init = () => {
        const { cartGoal, campaingUrls } = config;

        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (Insider.systemRules.call('isOnProductPage') &&
                Insider.fns.has(campaingUrls, Insider.fns.parseURL().rawHref)) {
                self.setRequest();
            }

            if (Insider.systemRules.call('isOnCartPage') &&
                Insider.campaign.getCampaignStorage(variationId)) {
                self.sendCustomGoal(cartGoal);
            }
        }
    };

    self.setRequest = () => {
        Insider.request.post({
            url: 'https://abacus.api.useinsider.com/view-stats',
            headers: {
                'Content-Type': 'text/plain'
            },
            data: Insider.fns.encode(Insider.fns.stringify({
                partner: Insider.partner.name,
                uniqueIds: [Insider.systemRules.getCurrentProduct()?.id],
            })),
            success: (data) => {
                visitCount = data.daily || 3;

                self.showCampaign();
            },
            error: (error) => {
                Insider.logger.log(`Error:${ error }, variationId: ${ variationId }`);
            }
        });
    };

    self.showCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId) &&
            !Insider.storage.localStorage.get(`sp-camp-${ variationId }-${ config.closeGoal }`)) {
            self.reset();
            self.buildCSS();
            self.buildHTML();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, modalImg, modalContent, modalTitle, modalText, modalClose, modalWrapper } = selectors;

        const customStyle = `
            ${ wrapper } {
                position: fixed;
                bottom: 10%;
                left: 10%;
                min-width: 0;
                max-width: 500px;
                width: 500px;
                background: #fff;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.10);
                z-index: 9999;
                display: flex;
                align-items: flex-start;
                padding: 12px 16px 12px 12px;
                font-family: 'Montserrat', Arial, sans-serif;
                font-size: 14px;
                color: #222;
                box-sizing: border-box;
            }
            ${ modalWrapper } {
                display: flex;
                align-items: center;
                justify-content: center;
            }
            ${ modalImg } {
                width: 60px;
                height: 60px;
                background: #fbeaf6;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-right: 12px;
                flex-shrink: 0;
                border-radius: 5px;
            }
            ${ modalImg } img {
                width: 100%;
                height: 100%;
                object-fit: contain;
            }
            ${ modalContent } {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: center;
                padding-top: 0;
            }
            ${ modalTitle } {
                font-size: 14px;
                margin-bottom: 6px;
                color: #222;
                line-height: 1.3;
            }
            ${ modalText } {
                font-size: 14px;
                color: #222;
                line-height: 1.4;
            }
            ${ modalClose } {
                position: absolute;
                top: 8px;
                right: 8px;
                font-size: 18px;
                color: #444;
                background: none;
                border: none;
                cursor: pointer;
                line-height: 1;
                padding: 0;
            }
            @media (max-width: 1200px) {
                ${ wrapper } {
                    left: 2vw;
                }
            }
            @media (max-width: 1024px) and (orientation: landscape) {
                ${ wrapper } {
                    left: 2vw;
                    right: 2vw;
                    width: auto;
                    max-width: 98vw;
                    padding: 8px 4px 8px 4px;
                }
                ${ modalImg } {
                    width: 60px;
                    height: 60px;
                    margin-right: 8px;
                }
                ${ modalTitle } {
                    font-size: 14px;
                    margin-bottom: 4px;
                }
                ${ modalText } {
                    font-size: 14px;
                }
                ${ modalClose } {
                    top: 4px;
                    right: 4px;
                    font-size: 16px;
                }
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, modalImg, modalContent, modalTitle, modalText, modalClose, modalWrapper, goal } = classes;
        const { image, title, text, close } = config;

        const outerHtml = `
            <div class="${ wrapper } ${ goal }">
                <button class="${ modalClose }">${ close }</button>
                <div class="${ modalWrapper }">
                    <div class="${ modalImg }">
                        <img src="${ image }"/>
                    </div>
                    <div class="${ modalContent }">
                        <div class="${ modalTitle }">${ visitCount } ${ title }</div>
                        <div class="${ modalText }">${ text }</div>
                    </div>
                </div>
            </div>`;

        Insider.dom(selectors.appendLocation).append(outerHtml);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.close:button:${ variationId }`, selectors.modalClose, () => {
            self.reset();
            self.sendCustomGoal(config.closeGoal);
        });
    };

    self.sendCustomGoal = (goalId) => {
        Insider.utils.opt.sendCustomGoal(builderId, goalId, false);
    };

    self.init();
})({});
/* OPT-198324 END */