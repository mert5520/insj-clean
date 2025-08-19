/* OPT-200658 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 300,
        mobile: 301,
        tablet: 302,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-is-user-logged-in-${ variationId }`;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        banner: 'div[data-identifiers="trust-block"]',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (Insider.storage.localStorage.get(storageName)) {
                self.showCampaign();
            } else {
                self.listenUserEvents();
            }
        }
    };

    self.showCampaign = () => {
        self.reset();

        if (Insider.systemRules.call('isOnProductPage')) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCSS();
                self.applyBannerChanges();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.listenUserEvents = () => {
        if (Insider.systemRules.call('isUserLoggedIn')) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true,
                expires: Insider.dateHelper.addDay(5)
            });

            self.showCampaign();
        }
    };

    self.reset = () => {
        const { style, hide } = selectors;

        Insider.dom(style).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.applyBannerChanges = () => {
        Insider.fns.onElementLoaded(selectors.banner, ($element) => {
            $element.addClass(classes.hide);

        }).listen();
    };

    self.setEvents = () => {
        Insider.eventManager.once(`resize.window:${ variationId }`, window, () => {
            setTimeout(() => {
                self.init();
            }, 333);
        });
    };

    return self.init();
})({});
/* OPT-200658 END */