/* OPT-200815 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 3667 : 3666;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const productList = Insider.__external.opt2008156wordingProductList;
    let cartProducts = [];
    let quantityArray = [];
    const config = {
        tourTypes: [
            'Sepetine 1 Ürün Daha Ekle, İndirimin %30 Olsun!',
            'Sepetine 1 Ürün Daha Ekle, İndirimin %35 Olsun!',
            'Sepetine 1 Ürün Daha Ekle, İndirimin %40 Olsun!',
            'Sepetine 1 Ürün Daha Ekle, İndirimin %50 Olsun!'
        ],
        redirectUrl: 'https://www.columbia.com.tr/yeni-sezon'
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendSelector: '.muirtl-1l02eok',
        container: '.MuiGrid-container',
        productSelector: '.MuiGrid-root.MuiGrid-container img',
        buttonSelector: 'button',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.getCartProducts();
            self.showCampaign();
        }
    };

    self.getCartProducts = () => {
        const { productSelector, container } = selectors;

        cartProducts = [];
        quantityArray = [];

        Insider.dom(productSelector).accessNodes(($element) => {
            const splittedImageArray = Insider.dom($element)?.attr('src')?.split('/')?.pop()?.split('-')[0] ?? '';

            if (splittedImageArray !== 'icon') {
                const quantity = Insider.dom($element).closest(container).find('input')?.val();

                cartProducts.push(splittedImageArray);
                quantityArray.push(quantity);
            }
        });
    };

    self.showCampaign = () => {
        const matchCount = self.countMatchingProducts();

        if (matchCount > - 1 && matchCount < 4) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.changeElement(matchCount);
                self.setEvent();
            }

            Insider.campaign.custom.show(variationId);
        } else if (matchCount >= 4) {
            self.hideElement();
        }
    };

    self.countMatchingProducts = () => {
        let matchCount = 0;

        cartProducts.forEach((cartProduct, index) => {
            if (Insider.fns.has(productList, cartProduct)) {
                matchCount += parseInt(quantityArray[index]);
            }
        });

        return matchCount - 1;
    };

    self.reset = () => {
        const { style, goal, hide } = selectors;
        const { goal: goalClass, hide: hideClass }  = classes;

        Insider.dom(style).remove();
        Insider.dom(goal).removeClass(goalClass);
        Insider.dom(hide).removeClass(hideClass);
    };

    self.buildCSS = () => {
        const { goal, hide } = selectors;

        const style =
        `${ goal } {
            font-weight: Bold;
            color: #016b26;
        }
        ${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };
    self.changeElement = (matchCount) => {
        const { hide, goal } = classes;

        Insider.dom(selectors.appendSelector).text(config.tourTypes[matchCount])
            .addClass(goal).removeClass(hide).removeAttr('href');
    };

    self.setEvent = () => {
        const buttons = document.querySelectorAll('button');

        buttons.forEach((button) => {
            button.addEventListener('click', self.handleButtonClick);
        });

        document.addEventListener('click', ({target}) => {
            if (target.matches('button')) {
                self.handleButtonClick();
            }
        });

        Insider.eventManager.once(`click.campaign:${ variationId }`, selectors.goal, () => {
            Insider.campaign.custom.storeJoinLog(variationId);
            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));

            window.location.href = config.redirectUrl;
        }); 
    };

    self.handleButtonClick = () => {
        setTimeout(() => {
            self.getCartProducts();
            self.showCampaign();
        }, 1000);
    };

    self.hideElement = () => {
        Insider.dom(selectors.appendSelector).addClass(classes.hide);
    };

    self.init();
})({});
/* OPT-200815 END */