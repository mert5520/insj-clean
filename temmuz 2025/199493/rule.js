/* OPT-199493 START */
((self) => {
    'use strict';

    const builderId = 2785;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        hidden: `ins-custom-hidden-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        clonnedButton: `ins-custom-clonned-button-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        applyNowButton: 'a:contains(Hemen Başvur):visible',
        oppenAccountButton: 'a:contains(Hesap Aç):visible',
        takeInfoButton: 'a:contains(Turuncu Ekstra hakkında):visible',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.addGoalClass();
                self.cloneButton();
                self.setEvent();
            }

            return true;
        }
    };

    self.reset = () => {
        const { goal, style, hidden, clonnedButton } = selectors;
        const { goal: goalClass, hidden: hiddenClass } = classes;

        Insider.dom(`${ style }, ${ clonnedButton }`).remove();
        Insider.dom(goal).removeClass(goalClass);
        Insider.dom(hidden).removeClass(hiddenClass);
    };

    self.buildCSS = () => {
        const { hidden } = selectors;

        const customStyle =
        `${ hidden } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.addGoalClass = () => {
        const { applyNowButton, oppenAccountButton, takeInfoButton } = selectors;

        Insider.dom(`${ applyNowButton }, ${ oppenAccountButton }, ${ takeInfoButton }`).addClass(classes.goal);
    };

    self.cloneButton = () => {
        const { applyNowButton } = selectors;
        const { goal: goalClass, clonnedButton: clonnedButtonClass, hidden: hiddenClass } = classes;

        const clonedButton = Insider.dom(applyNowButton).clone();

        clonedButton.addClass(`${ goalClass } ${ clonnedButtonClass }`).removeAttr('href');

        Insider.dom(applyNowButton).addClass(hiddenClass).after(clonedButton);
    };

    self.setEvent = () => {
        const { applyNowButton, oppenAccountButton, takeInfoButton, clonnedButton } = selectors;

        Insider.eventManager.once(`click.buttons:${ variationId }`,
            `${ applyNowButton }, ${ oppenAccountButton }, ${ takeInfoButton }, ${ clonnedButton }`,
            ({ currentTarget }) => {
                if (Insider.dom(currentTarget).is(takeInfoButton)) {
                    Insider.track('events', [{
                        event_name: 'turuncu_ekstra_butonu',
                    }]);
                } else if (Insider.dom(currentTarget).is(clonnedButton)) {
                    Insider.dom(`${ oppenAccountButton }:eq(0)`).click();
                } else {
                    Insider.track('events', [{
                        event_name: 'click_hesap_ac',
                    }]);
                }
            });
    };

    return self.init();
})({});
/* OPT-199493 END */