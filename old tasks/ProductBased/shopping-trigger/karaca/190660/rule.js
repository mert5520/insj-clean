/* OPT-190660 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 8602 : 8603;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        eventNames: ['hamburger_tl_click', 'hamburger_tr_click', 'hamburger_bl_click', 'hamburger_br_click'],
        goalIds: [583, 584, 585, 586]
    };

    const selectors = {
        hamburgerLink: `.ins-preview-wrapper-${ variationId } .ins-hamburger-link`,
    };

    self.init = () => {
        if (variationId && (Insider.campaign.get(variationId)?.hus ?
            Insider.storage.get?.('ucd-segment-data')?.[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setEvents();
            }

            return true;
        }
    };

    self.setEvents = () => {
        const { hamburgerLink } = selectors;
        const { eventNames, goalIds } = config;

        Insider.eventManager.once(`click.hamburger:menu:${ variationId }`, hamburgerLink, (event) => {
            const clickedElement = event.target.closest(hamburgerLink);
            const allHamburgerLinks = document.querySelectorAll(hamburgerLink);
            const clickedIndex = Array.from(allHamburgerLinks).indexOf(clickedElement);
            if (clickedIndex >= 0 && clickedIndex < eventNames.length) {

            console.log([{
                event_name: eventNames[clickedIndex],
                event_params: {
                    campaign_id: variationId,
                    event_source: Insider.browser.getPlatform(),
                }
            }])

                Insider.track('events', [{
                    event_name: eventNames[clickedIndex],
                    event_params: {
                        campaign_id: variationId,
                        event_source: Insider.browser.getPlatform(),
                    }
                }]);
            }

            Insider.utils.opt.sendCustomGoal(builderId, goalIds[clickedIndex], true);
        });
    };

    return self.init();
})({});
/* OPT-190660 END */