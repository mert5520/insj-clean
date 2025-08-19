((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 357 : 358;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const maxCycles = 3;
    let cycleCount = 0;
    const storageName = `ins_cart_update_time-${ variationId }`;
    const sessionName = `ins_is-campaing-seen-${ variationId }`;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        changedElement: `ins-changed-element-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        cartButton: 'button[title="Open Cart"]',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId && !Insider.storage.session.get(sessionName)) {
            const cartUpdateTime = parseInt(Insider.storage.session.get(storageName));
            const currentTime = Insider.dateHelper.getTime();

            if (Insider.systemRules.call('getCartCount')) {
                if (cartUpdateTime && (currentTime - cartUpdateTime) < 20000) {
                    setTimeout(() => {
                        self.showCampaign();
                    }, 20000 - (currentTime - cartUpdateTime));
                } else {
                    setTimeout(() => {
                        self.showCampaign();
                    }, 5000);
                }
            } else {
                self.setEvents();
            }
        }
    };

    self.showCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.addClass();
            self.buildCSS();
            self.shakeEffect();
            self.startShakeEffect();
        }

        Insider.storage.session.set({
            name: sessionName,
            value: true
        });

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { style, cartButton } = selectors;

        Insider.dom(style).remove();
        Insider.dom(cartButton).removeClass(classes.goal);
    };

    self.addClass = () => {
        Insider.dom(selectors.cartButton).addClass(classes.goal);
    };

    self.buildCSS = () => {
        const customStyle = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.shakeEffect = (element) => {
        if (!element) {
            return;
        }

        element.style.animation = 'shake 0.5s ease-in-out infinite';
    };

    self.startShakeEffect = () => {
        const $cartButton = document.querySelector(selectors.cartButton);

        if (cycleCount >= maxCycles) {
            return;
        }

        self.shakeEffect($cartButton);

        setTimeout(() => {
            if ($cartButton) {
                $cartButton.style.animation = '';
            }

            setTimeout(() => {
                cycleCount++;
                self.startShakeEffect();
            }, 2000);
        }, 3000);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, () => {
            if (Insider.systemRules.call('getCartCount')) {
                Insider.storage.session.set({
                    name: storageName,
                    value: Insider.dateHelper.getTime().toString()
                });

                setTimeout(() => {
                    self.showCampaign();
                }, 20000);
            }
        });
    };

    return self.init();
})({});
/* OPT-195267 END */