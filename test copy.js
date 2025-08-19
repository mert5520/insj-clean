/* OPT-198811 START */
((self) => {
    'use strict';

    const builderId = {
        web: 5350,
        tablet: 5352,
        mobile: 5351,
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-last-cart-points-${ variationId }`;
    const pathName = '/dat-hang/thanh-cong/';
    const pointBadgeSelector = '.text-textOnWhitePrimary.b2-medium:last';

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.setPoints();
            self.showCampaign();
        }
    };

    self.setPoints = () => {
        if (Insider.systemRules.call('isOnCartPage')) {
            const points = Insider.dom(pointBadgeSelector).text().replace(/[+,]/g, '');

            Insider.storage.localStorage.set({
                name: storageName,
                value: points,
                expires: Insider.dateHelper.addDay(30)
            });
        }
    };

    self.showCampaign = () => {
        const points = Insider.storage.localStorage.get(storageName);

        if (points > 1000 && Insider.fns.has(Insider.fns.parseURL().pathname, pathName)) {
            Insider.campaign.info.show(variationId);
        }
    };

    self.init();
})({});
/* OPT-198811 END */