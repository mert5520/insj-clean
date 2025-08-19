/* OPT-171842 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 252 : 251;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        productId: 'JPOCVKIR02893',
        ctaText: 'ディヴァインオイルとの併用使いがおすすめ<br> <span>エキスパートデュオ</span> をカートに追加',
        addToCartGoal: 105,
        ctaAddToCartGoal: 106,
        checkBoxGoal: 123,
        cartPageLink: 'https://jp.loccitane.com/cart',
    };

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        border: `ins-custom-border-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        ctaButton: `ins-custom-cta-button-${ variationId }`,
        changeButton: `ins-custom-change-button-${ variationId }`,
        changedCtaContainer: `ins-custom-changed-cta-container-${ variationId }` /* OPT-200275 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        replenishment: '.auto-replenishment-section',
        nativeAddToCart: '#add-to-cart:eq(0)',
        checkbox: '.input-checkbox.auto-replenishment-checkbox',
        pdpCtaContainer: '.pdp-cta-container' /* OPT-200275 */
    });

    self.init = () => {
        if (variationId ) {
            self.reset();

            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCSS();
                self.buildHTML();
            }

            self.setEvents();

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper, checkbox, nativeAddToCart, pdpCtaContainer } = selectors;
        const { changeButton, changedCtaContainer } = classes;

        if (!Insider.campaign.isControlGroup(variationId)) {
            Insider.dom(`${ style }, ${ wrapper }`).remove();
        }

        Insider.dom(`${ checkbox }, ${ nativeAddToCart }`).removeClass(classes.goal);
        /* OPT-200275 START */
        Insider.dom(nativeAddToCart).removeClass(changeButton);
        Insider.dom(pdpCtaContainer).removeClass(changedCtaContainer);
        /* OPT-200275 END */
    };

    self.buildCSS = () => {
        const { wrapper, border, ctaButton, changeButton, changedCtaContainer } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
        }
        ${ border } {
            border: 4px solid #ffcb00;
            padding: 5px;
        }
        ${ changeButton } {
            background: #ffcb00 !important;
            color: #000000 !important;
        }
        /* OPT-200275 START */
        ${ changedCtaContainer } {
            flex-direction: column !important;
            gap: 1.6rem !important;
        }
        /* OPT-200275 END */
        ${ ctaButton } {
            width: 100%;
            cursor: pointer;
            background-color: #ffcb00;
            border: none;
            font-size: 12px;
            color: #001022;
            display: inline-block;
            font-weight: 400;
            line-height: 2.4rem;
            padding: 0.8rem 1.6rem;
            min-width: 12rem;
            max-width: 100%;
            text-align: center;
            transition: background-color 0.2s cubic-bezier(0.7, 0, 0.3, 1);
            box-sizing: border-box;
        }
        ${ ctaButton }:hover {
            background-color: #ffdb4c;
        }
        ${ ctaButton } span {
            font-weight: 900;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, ctaButton, goal, border, changeButton, changedCtaContainer } = classes;
        const { replenishment, nativeAddToCart, pdpCtaContainer } = selectors;

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ ctaButton }">${ config.ctaText }</div>
        </div>`;

        Insider.dom(replenishment).addClass(border);
        Insider.dom(nativeAddToCart).addClass(changeButton).after(outerHtml);
        Insider.dom(pdpCtaContainer).addClass(changedCtaContainer); /* OPT-200275 */
    };

    self.setEvents = () => {
        const { wrapper, checkbox, nativeAddToCart } = selectors;
        const { checkBoxGoal, addToCartGoal, ctaAddToCartGoal, productId } = config;

        Insider.dom(`${ checkbox }, ${ nativeAddToCart }`).addClass(classes.goal);

        Insider.eventManager.once(`click.native:element:${ variationId }`, `${ nativeAddToCart }, ${ checkbox }`,
            (event) => {
                event.target.tagName === 'INPUT' ? self.sendCustomGoal(checkBoxGoal)
                    : self.sendCustomGoal(addToCartGoal);
            });

        Insider.eventManager.once(`click.bundle:add:to:cart:${ variationId }`, wrapper, () => {
            Insider.systemRules.call('spAddToCart').addToBasket(productId);

            self.sendCustomGoal(ctaAddToCartGoal);

            setTimeout(() => {
                window.location.href = config.cartPageLink;
            }, 500);
        });
    };

    self.sendCustomGoal = (goalId) => {
        Insider.utils.opt.sendCustomGoal(builderId, goalId, true);
    };

    return self.init();
})({});
/* OPT-171842 END */