/* OPT-200093 START */
((self) => {
    'use strict';

    const builderId = 705;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const url = Insider.fns.parseURL();
    const isWebTempates = Insider.fns.has(url.pathname, 'web-templates');

    const config = {
        text: 'Note that Lead Collection templates that aren’t Cross-Platform will be sunset starting from 15.08.2025. You can still access your campaigns with these templates but you won’t be able to create new ones, duplicate them or update their Activation Status. For more information, you can',
        linkText: 'visit Academy.',
        closeButton: 'https://web-image.useinsider.com/inone/defaultImageLibrary/Netural-1753885633.png',
        warningImage: 'https://web-image.useinsider.com/inone/defaultImageLibrary/Triangle-1753885524.png',
        link: 'https://academy.useinsider.com/docs/use-cases-to-collect-leads',
        exclude: ['shopbagg', 'inshoppingcart', 'scae2etesting', 'qaautomation1', 'qaautomation2', 'qaautomation3',
            'seleniumautomation', 'seleniumautomation1', 'seleniumautomation2', 'seleniumautomation3',
            'qaautomation4', 'roiautomation', 'vikingsankara', 'testqa', 'selenium', 'piratesquad', 'testpirates',
            'testpirates1', 'testpiratesquad', 'electio', 'singlepageqa', 'regiontestjk', 'regiontestjk1',
            'regiontestjk2', 'eurekatest', 'alfredtesting', 'ozaspava', 'inone', 'shopifytest', 'krakentest',
            'selenium', 'mobileautomation3', 'mobileautomation4', 'mobileautomation5', 'mobiledevtest2',
            'gachapontestpart', 'qaautomation4', 'gluautomation1', 'gluautomation2', 'gluautomation3',
            'gluautomation4', 'dataforceweb', 'dataforcewizard1', 'dataforcewizard2', 'dataforcewizard3',
            'dataforcewizard4', 'dataforcewizard5', 'dataforcewizard6', 'dataforcewizard7', 'dataforcewizard8',
            'dataforcewizard9', 'dataforcewizard10', 'insdevautomation', 'insdevkraken', 'insdevkraken1',
            'insdevkraken2'],
        closeGoalId: 13,
        storageName: `ins-closed-time-${ variationId }`,
        fiveDayTimeStamp: Insider.dateHelper.now() + (5 * 24 * 60 * 60)
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        text: `ins-custom-text-${ variationId }`,
        link: `ins-custom-link-${ variationId }`,
        close: `ins-custom-close-${ variationId }`,
        content: `ins-custom-content-${ variationId }`,
        closeButton: `ins-custom-close-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: isWebTempates ? '.mx-5.mb-5' : '#template-store-app .top',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            const storageValue = Insider.storage.localStorage.get(config.storageName);

            if ((storageValue && storageValue < Insider.dateHelper.now()) || !storageValue) {
                if (!Insider.campaign.isControlGroup(variationId) &&
                    !Insider.fns.has(config.exclude, url.host.split('.')[0]) && (isWebTempates ||
                    (!isWebTempates && !Insider.fns.has(url.rawHref, 'isMobileApp')))) {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                    self.setEvents();
                }

                return true;
            }
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, text, link, close, closeButton } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            justify-content: center;
            background-color: #F2C414;
            padding: 20px;
        }
        ${ text } {
            font-family: Figtree;
            font-weight: 400;
            font-size: 15px;
            leading-trim: NONE;
            line-height: 24px;
            letter-spacing: 0px;
            vertical-align: middle;
            padding-right: 20px;
            padding-left: 10px;
            color: #2C3646;
        }
        ${ link } {
            font-family: Figtree;
            font-weight: 400;
            font-style: Regular;
            font-size: 15px;
            leading-trim: NONE;
            line-height: 24px;
            letter-spacing: 0px;
            vertical-align: middle;
            text-decoration: underline;
            text-decoration-style: solid;
            text-decoration-offset: 0%;
            text-decoration-thickness: 0%;
            color: #2C3646;
        }
        ${ close } {
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            width: 24px;
            height: 24px;
        }
        ${ closeButton } {
            font-family: Figtree;
            font-weight: 400;
            font-size: 14px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { goal, wrapper, content, text, link, close, closeButton } = classes;
        const { warningImage, closeButton: closeButtonImage, text: textConfig, linkText, link: linkConfig } = config;

        const html = `
        <div class="${ goal } ${ wrapper }">
            <div class="${ content }">
                <img src="${ warningImage }"/>
            </div>
            <div class="${ text }">
                ${ textConfig } <a href="${ linkConfig }" class="${ link }">${ linkText }</a>
            </div>
            <div class="${ close }">
                <div class="${ closeButton }">
                    <img src="${ closeButtonImage }" />
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendTo)[isWebTempates ? 'before' : 'after'](html);
    };

    self.setEvents = () => {
        const { closeGoalId, storageName, fiveDayTimeStamp } = config;

        Insider.eventManager.on(`click.close:campaign:${ variationId }`, selectors.close, () => {
            self.reset();

            Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, false);

            Insider.storage.localStorage.set({
                name: storageName,
                value: fiveDayTimeStamp,
                expires: Insider.dateHelper.addDay(5)
            });
        });
    };

    return self.init();
})({});
/* OPT-200093 END */