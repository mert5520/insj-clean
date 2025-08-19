/* OPT-198154 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 4105 : 4106;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const campaignStorage = Insider.campaign.getCampaignStorage(variationId);
    const closedStorageName = `ins-popup-display-${ variationId }`;
    const excludedTypes = ['LYB Friend', 'LYB Member', 'Friend', 'Member',
        'Love Your Body Member', 'Love Your Body Friend'];
    const customUserdata = Insider.utils.getDataFromIO('user', 'custom');
    const isGeneralUser = !Insider.fns.has(excludedTypes, customUserdata.member_group)
        && !Insider.fns.has(excludedTypes, customUserdata.membership);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-popup-wrapper-${ variationId }`,
        tooltip: `ins-popup-tooltip-${ variationId }`,
        closeButton: `ins-popup-close-${ variationId }`,
        position: `ins-popup-position-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: `.right-nav-items:has(:not(.${ classes.position }))`,
    });

    const config = {
        closeButtonIcon: '&times;',
        campaignContent: 'Join <strong>LYB™ CLUB</strong> and unlock amazing rewards &#x1F389;',
        redirectUrl: 'https://www.thebodyshop.com.my/lybc-marketing',
        closeGoal: 21,
        newMemberGoal: 20
    };

    self.init = () => {
        if (variationId && (Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] :
            variationId)) {
            self.reset();

            if (isGeneralUser && ((Insider.systemRules.call('isOnMainPage') &&
                Insider.systemRules.call('isUserLoggedIn') && !Insider.storage.localStorage.get(closedStorageName)) ||
                Insider.segmentModules['newReturningUser']('new'))) { /* OPT-199329 */

                if (!Insider.campaign.isControlGroup(variationId)) {
                    if (isDesktop) {
                        self.recursiveOnElementLoad();
                    } else {
                        self.campaignFlow();
                    }
                }

                return true;
            } else if (!isGeneralUser && campaignStorage?.joined) {
                self.sendNewMemberGoal();
            }
        }
    };

    self.recursiveOnElementLoad = () => {
        const { appendLocation } = selectors;

        Insider.fns.onElementLoaded(appendLocation, () => {
            if (!Insider.storage.localStorage.get(closedStorageName)) {
                self.campaignFlow();

                Insider.dom(appendLocation).addClass(classes.position);

                self.recursiveOnElementLoad();
            }
        }).listen();
    };

    self.campaignFlow = () => {
        self.reset();
        self.buildCSS();
        self.buildHTML();
        self.setEvents();
    };

    self.reset = () => {
        const { style, wrapper, position } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(position).removeClass(classes.position);
    };

    self.buildCSS = () => {
        const { wrapper, tooltip, closeButton, position } = selectors;

        const customStyle = `
        ${ wrapper } {
            height: fit-content;
            width: max-content;
            position: absolute;
            top: 62px;
            left: 10px;
            background-color: #004236;
            color: #ffffff;
            border-radius: 8px;
            padding: 12px 16px;
            font-family: Calibri, 'WorkSansMedium';
            font-size: 16px;
            z-index: 999999;
            box-shadow: 0 4px 12px #00000033;
            display: flex;
            align-items: center;
            flex-direction: row-reverse;
            border: 2px solid #ffffff;
            gap: 10px;
            cursor: pointer;
        }
        ${ tooltip }::before,
        ${ tooltip }::after {
            content: "";
            position: absolute;
            top: -23px;
            left: 40px;
            border-style: solid;
            display: block;
        }
        ${ tooltip }::before {
            border-width: 0 52px 22px 52px;
            border-color: transparent transparent #ffffff transparent;
            z-index: 1;
        }
        ${ tooltip }::after {
            top: -20px;
            border-width: 0 50px 20px 50px;
            border-color: transparent transparent #004236 transparent;
            z-index: 2;
            left: 42px;
        }
        ${ closeButton } {
            margin-left: auto;
            cursor: pointer;
            font-size: 18px;
            line-height: 1;
            background: none;
            border: none;
            color: #ffffff;
        }
        ${ wrapper } strong {
            color: #d6ce4b;
        }
        ${ wrapper } p {
            unicode-bidi: plaintext;
        }
        ${ position } {
            position: relative;
        }
        @media (max-width: 1155px) {
            ${ wrapper } {
                font-size: 10.5px;
                padding: 8px 8px;
                position: sticky;
                bottom: 32px;
                left: 4px;
                flex-direction: row;
            }
            ${ closeButton } {
                font-size: 22px;
            }
            ${ tooltip }::before,
            ${ tooltip }::after {
                display: none;
            }
        }
        @media (max-width: 1370px) and (min-width: 1156px) {
            ${ wrapper } {
                width: 300px;
                text-align: left;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { closeButtonIcon, campaignContent } = config;
        const { wrapper, tooltip, closeButton, goal } = classes;

        const popupHTML = `
            <div class="${ wrapper } ${ tooltip } ${ goal }">
                <p>${ campaignContent }</p>
                <button class="${ closeButton }">${ closeButtonIcon }</button>
             </div>`;

        Insider.dom(isDesktop ? selectors.appendLocation : 'body').append(popupHTML);
    };

    self.setEvents = () => {
        const { closeButton, wrapper } = selectors;
        const { closeGoal, redirectUrl } = config;

        Insider.eventManager.once(`click.close:button:${ variationId }`, closeButton, () => {
            self.reset();
            self.setClosedStorage();

            Insider.utils.opt.sendCustomGoal(builderId, closeGoal, false);
        });

        Insider.eventManager.once(`click.tooltip:wrapper:${ variationId }`, wrapper, () => {
            setTimeout(() => window.location.href = redirectUrl, 800);
        });
    };

    self.setClosedStorage = () => {
        Insider.storage.localStorage.set({
            name: closedStorageName,
            value: true,
            expire: Insider.dateHelper.addDay(1)
        });
    };

    self.sendNewMemberGoal = () => {
        Insider.utils.opt.sendCustomGoal(builderId, config.newMemberGoal, false);

        campaignStorage.joined = false;

        Insider.storage.localStorage.set({
            name: `sp-camp-${ variationId }`,
            value: campaignStorage
        });
    };

    return self.init();
})({});
/* OPT-198154 END */