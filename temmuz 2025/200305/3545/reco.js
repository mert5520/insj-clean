var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

/* OPT-133026 START */
const loggedUserId = Insider.utils.getDataFromIO('user', 'uuid');
const eventType = Insider.browser.isDesktop() ? 'click' : 'touchend';
const wishlistButtonSelector = '#product-image-button-add-to-wishlist-1689932928838';

const setWishlistButtonActive = () => {
    if (loggedUserId) {
        let isButtonsSet = false;

        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener(function (url, response, method) {
                if (method === 'GET' && url.indexOf('?limit=') > -1 && !isButtonsSet) {
                    const wishlistItems = [];
                    const wishlistResults = Insider.fns.parse(response).results || [];

                    wishlistResults.forEach((result) => {
                        wishlistItems.push(((result || {}).product || {}).pk || 0);
                    });

                    Insider.dom(wishlistButtonSelector).accessNodes((node) => {
                        const $current = Insider.dom(node);

                        if (wishlistItems.includes(parseInt($current.attr('ins-product-id')))) {
                            $current.find('i').removeClass('far').addClass('fas');
                        }
                    });

                    isButtonsSet = true;
                }
            });

            Insider.systemRules.call('wishListActions').get();
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function!');
        }
    }
};

Insider.eventManager.once(`${ eventType }.add:to:wish:list:${ camp.id }`, wishlistButtonSelector, (event) => {
    if (loggedUserId) {
        const $current = Insider.dom(event.target);
        const $wishlistIcon = $current.parent().find('i.ins-wishlist-icon');
        const currentProductId = $current.parent().attr('ins-product-id');

        if ($wishlistIcon.hasClass('far')) {
            $wishlistIcon.removeClass('far').addClass('fas');

            Insider.systemRules.call('wishListActions').add({
                product: {
                    id: currentProductId,
                }
            });
        } else if ($wishlistIcon.hasClass('fas')) {
            $wishlistIcon.removeClass('fas').addClass('far');

            Insider.systemRules.call('wishListActions').remove({
                product: {
                    id: currentProductId,
                }
            });
        }
    } else {
        window.location.href = 'https://www.evidea.com/users/login/?next=/';
    }
});
/* OPT-133026 END */

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-body .ins-web-smart-recommender-box-item',
        productItem: mainWrapper + ' .ins-web-smart-recommender-box-item .ins-product-content',
        innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToWishlistWrapper: mainWrapper + ' .ins-add-to-wishlist, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
        productImageIconButtonMouseEventTarget: mainWrapper + ' .ins-product-image-button .ins-mouse-event-target',
        dropdownContainer: mainWrapper + ' .ins-product-dropdown-container',
        productCardDesigner: mainWrapper + ' .ins-product-card-designer',
        productCardDesignerItem: mainWrapper + ' .ins-product-card-designer > .ins-web-smart-recommender-box-item',
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
    },
    /* OPT-130088 START */
    hooks: {
        getEndpoint: {
            self() {
                const endpoint = this.getEndpoint();
                const lastCategories = Insider.storage.localStorage.get('insCustomAttributes').son_gezilen_kategoriler
                    ?? [];
                const filteredCategories = lastCategories.slice(0, 2); /* OPT-197367 */
                let filter = '&filter=';

                filteredCategories.forEach((category) => { /* OPT-197367 */
                    filter += `([category][~][${ encodeURIComponent(category) }])|`;
                });

                return filteredCategories.length !== 0 ? endpoint + filter.slice(0, -1) : endpoint; /* OPT-197367 */
            }
        },
        fillGeneralProductContent: {
            after(item) {
                const { currency, itemContainer } = this.global;
                const { discount, original_price, price } = item;
                const wishlistIconHtml = '<i class="far fa-heart ins-wishlist-icon"></i>';
                const cargoText = item.price['TRY'] > 1200
                    ? 'KARGO BEDAVA<br>' : '1.200 TL VE ÜZERİ ÜCRETSİZ KARGO'; /* OPT-133026 */ /* QH-136525 */

                itemContainer.find('.ins-discount-price-percentage, .ins-original-price').remove();

                /* OPT-133026 START */
                itemContainer.find('.ins-wishlist-icon').remove();

                itemContainer.find(wishlistButtonSelector).removeAttr('action-button-type')
                    .removeAttr('data-redirection-url');
                /* OPT-133026 END */

                if (discount[currency] !== 0) {
                    const discountPercentage = 100 - parseFloat(price[currency] * 100 / original_price[currency])
                        .toFixed();

                    setPriceHtml(discountPercentage, original_price, currency, itemContainer);
                } else {
                    itemContainer.find('.ins-discount-price-percentage, .ins-original-price').remove();
                }

                itemContainer.find('.ins-cargo-badge').html(cargoText); /* OPT-133026 */
                itemContainer.find('.ins-product-image-wishlist').append(wishlistIconHtml);
                itemContainer.find('.ins-product-image-wishlist img')
                    .addClass(templateConfig.classes.hideRecommenderClass);
            }
        }
    },
    /* OPT-130088 END */
};

/* OPT-133026 START */
const formatNumber = (number) => {
    const [integerPart, decimalPart = '00'] = number.toString().split('.');
    const formattedDecimalPart = decimalPart.padEnd(2, '0');
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return `${ formattedIntegerPart },${ formattedDecimalPart }`;
};
/* OPT-133026 END */

/* OPT-130088 START */
const setPriceHtml = (discountPercentage, original_price, currency, itemContainer) => {
    const discountPriceHtml =
    `<div class="ins-discount-price-container">
        <span class="ins-discount-price-percentage">%${ discountPercentage }</span>
        <div class="ins-discounted-price-wrapper">
            <span class="ins-original-price">${ formatNumber(original_price[currency]) } TL</span>
        </div>
    </div>`;

    itemContainer.find('.ins-product-price-container').append(discountPriceHtml);
    itemContainer.find('.ins-discount-price-container .ins-discounted-price-wrapper')
        .append(itemContainer.find('.ins-product-price'));
};
/* OPT-130088 END */

const setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: '.ins-preview-wrapper-' + camp.id,
            singleProduct: 'single-product',
            wrapper: mainWrapper + ' .ins-web-smart-recommender-body-wrapper',
            ul: mainWrapper + ' .ins-web-smart-recommender-body',
            arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
            next: mainWrapper + ' .ins-slider-next',
            prev: mainWrapper + ' .ins-slider-prev',
            contentWrapper: '.ins-content-wrapper-' + camp.id,
            productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
            addToCartText: mainWrapper + ' .add-to-cart-text',
            addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
            addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
            innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
            productNameWrapper: mainWrapper + ' .ins-product-name-container',
        },
        settings: {
            betweenItemMargin: Number('#{{Card Spacing}}'),
            eachItemWidth: Number('#{{Card Width}}'),
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}') || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
            padding: Number('#{{Padding}}'),
            numberOfRows: '1',
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            widgetSize: '#{{Widget Size}}',
            productCardDimensions: '#{{Product Dimensions}}',
            imageAreaHeight: '200px',
            productNameWidth: '100%',
            isArrowImage: '#{{Arrow Image Checkbox}}' === 'true',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background',
            supportLayout: true,
            feedSize: Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
        },
    };
};

// Override slider module for this template
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        var recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width();
        var customItemCount = settings.isResponsiveMode
            ? settings.windowItemCount
            : ((recommenderWrapperWidth - 2 * settings.padding)
                / (settings.eachItemWidth + settings.betweenItemMargin));
        var itemCount = (Math.abs(customItemCount) > settings.feedSize
            ? settings.feedSize
            : customItemCount).toString();
        var eachItemWidth = settings.isResponsiveMode
            ? (recommenderWrapperWidth - (2 * settings.padding) - ((itemCount - 1) * settings.betweenItemMargin))
                / itemCount
            : settings.eachItemWidth;

        smartRecommenderSlider.setSetting('windowItemCount', itemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(templateConfig.selectors.productItem).width(eachItemWidth);

        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul)
            .width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount + 2 * settings.padding);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

        if (settings.isResponsiveMode) {
            Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper)
                .attr('style', 'width:' + settings.productNameWidth + ' !important');
        }

        if (smartRecommenderSlider.isMultipleRow()) {
            Insider.dom(elements.ul).width('100%').addClass(settings.multipleRowClass);
            Insider.dom(elements.arrowWrapper).remove();
            var maxVisibleProductCount = Math.floor(settings.windowItemCount) *
                smartRecommenderSlider.settings.numberOfRows;

            Insider.dom(templateConfig.selectors.productWrapper).each(function (index, element) {
                if (index >= maxVisibleProductCount) {
                    Insider.dom(element).attr('style', 'display: none !important');
                }
            });
        }

        setWishlistButtonActive(); /* OPT-133026 */

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.setAddToCartDimensions = function () {
        if (!settings.isAddToCartTextButtonActive) {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.textActive)
                .addClass(settings.iconActive);
        } else {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.iconActive)
                .addClass(settings.textActive);
        }

        if (settings.addToCartButtonWidth) {
            Insider.dom(elements.addToCart).width(settings.addToCartButtonWidth);
        }

        if (settings.isAddToCartWithImage) {
            Insider.dom(elements.addToCart).addClass(settings.addToCartWithImageClass);
            Insider.dom(elements.addToCartText).parent().remove();
            Insider.dom(elements.addToCartIcon).remove();
        }
    };

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit: sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig: setSliderConfig,
};

var templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);
};

if (typeof Insider.campaign.smartRecommender === 'undefined') {
    Insider.request.script({
        charset: 'UTF-8',
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);

/* ZEN-135973 START */
(function (self) {
        var $previewSelector = '.ins-preview-wrapper-' + camp.id;
        var $element = Insider.dom($previewSelector + ' .ins-web-smart-recommender-body');
        var xDown;
        var yDown;
        var touchEvents = {
            touchstart: function (event) {
                var touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];

                xDown = touch.clientX;
                yDown = touch.clientY;
            },
            touchmove: function (event) {
                var touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];
                var xUp = touch.clientX;
                var yUp = touch.clientY;
                var xDiff = xDown - xUp;
                var yDiff = yDown - yUp;

                if (!xDown || !yDown) {
                    return;
                }

                if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(yDiff) < 10) {
                    event.preventDefault();

                    if (xDiff > 0) {
                        Insider.dom($previewSelector + ' .ins-slider-next').click();
                    } else {
                        Insider.dom($previewSelector + ' .ins-slider-prev').click();
                    }
                }

                xDown = null;
                yDown = null;
            }
        };

        var events = touchEvents;

        self.init = function () {
            self.bindEvents();
        };

        self.bindEvents = function () {
            Insider.eventManager.once('mousedown.ins:web:slide' + camp.id, $element, events.touchstart);
            Insider.eventManager.once('mousemove.ins:web:slide' + camp.id, $element, events.touchmove);
        };

        self.init();
    })({});
/* ZEN-135973 END */

/* OPT-150339 START */
const bId = Insider.campaign.getBuilderIdByVariationId(camp.id);

Insider.eventManager.once(`${ Insider.browser.isDesktop() ? 'click' : 'touchend' }.add:to:cart:${ camp.id }`,
    templateConfig.selectors.addToCartWrapper, () => {
        Insider.eventManager.once('cart:count:update.state:change:150339', (event) => {
            const eventDetailProduct = ((event || {}).detail.product || {});

            const productConfig = {
                builderId: bId,
                productImageSource: eventDetailProduct.img,
                productNameText: decodeURIComponent(eventDetailProduct.name),
            };

            if (Insider.fns.isFunction(Insider.__external.CustomAddedToCartPopUp150339)) {
                Insider.__external.CustomAddedToCartPopUp150339(productConfig);

                Insider.eventManager.off('cart:count:update.state:change:150339');
            } else {
                Insider.logger.log('CustomAddedToCartPopUp150339 is not a function');
            }
        });
    });
/* OPT-150339 END */

