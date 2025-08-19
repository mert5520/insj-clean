/* OPT-189512 START */
((self) => {
    'use strict';

    let isShow = false;
    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 152 : 153;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isMobileFirstVariation = variationId === Insider.campaign.getFirstVariationByBuilderId(builderId).vi
        && !isDesktop;

    const { name, img, price, originalPrice } = Insider.systemRules.call('getCurrentProduct');
    const isDiscounted = price < originalPrice;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        display: `ins-display-${ variationId }`,
        productInfo: `ins-product-info-${ variationId }`,
        discountedPrice: `ins-discounted-price-${ variationId }`,
        textDecoration: `ins-text-decoration-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        highLight: `ins-high-light-${ variationId }`,
        attributeContainer: `ins-attribute-container-${ variationId }`, /* OPT-190756 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        partnerErrorText: '.pdp-layout .alert.alert-danger:visible',
        partnerAddToCartButton: '.pdp-layout button.add-to-cart',
        /* OPT-190756 START */
        colorText: '.pdp-attrLabel-color.attribute-label',
        sizeText: '.pdp-attr__item.selected'
        /* OPT-190756 END */
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.reset();
            self.observePartnerElement();

            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }
        }

    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();

        Insider.__external.IntersectionObserver189512?.disconnect();
    };

    self.observePartnerElement = () => {
        const { wrapper, partnerAddToCartButton } = selectors;

        Insider.__external.IntersectionObserver189512 = new IntersectionObserver((entry) => {
            if (!entry[0]?.isIntersecting) {
                Insider.dom(wrapper).removeClass(classes.display);

                if (!isShow) {
                    isShow = true;

                    Insider.campaign.custom.show(variationId);
                }
            } else {
                Insider.dom(wrapper).addClass(classes.display);
            }
        }, {
            root: null,
            threshold: 0,
            rootMargin: '0px'
        });

        Insider.__external.IntersectionObserver189512.observe(Insider.dom(partnerAddToCartButton).getNode(0));
    };

    self.buildCSS = () => {
        const { wrapper, container, display, productInfo, discountedPrice, textDecoration, addToCartButton, highLight,
            attributeContainer } = selectors;

        const customStyle =
        `${ wrapper } {
            width: 100%;
            height: 120px; /* OPT-190756 */
            position: fixed;
            display: flex;
            justify-content: center;
            bottom: 0;
            z-index: 999;
            background: #fff;
            box-shadow: #000 0 8px 10px;
            transition: all 0.3s ease;
        }
        ${ container } {
            display: flex;
            align-items: center;
            border: none;
            padding: 16px;
            width: 100%;
            max-width: 90rem;
            background: #fff;
        }
        ${ container } img {
            width: 60px;
            height: auto;
            border-radius: 4px;
            margin-right: 16px;
        }
        ${ productInfo } {
            flex: 1;
        }
        ${ productInfo } span {
            font-weight: 700;
            font-size: 16px;
            font-family: HelveticaNeueLTStd, Helvetica Neue, Arial, sans-serif;
        }
        ${ productInfo } h2 {
            margin-top 10px;
            color: #212529;
            font-size: 18px;
            font-weight: 600;
            font-family: HelveticaNeueLTStd, Helvetica Neue, Arial, sans-serif;
        }
        ${ productInfo } ${ discountedPrice } {
            color: #dc3545;
            font-weight: 600;
            font-size: 15px !important;
            font-family: HelveticaNeueLTStd, Helvetica Neue, Arial, sans-serif;
        }
        ${ textDecoration } {
            text-decoration: line-through;
            color: #999 !important;
            font-weight: 500 !important;
        }
        ${ addToCartButton } {
            background: #fab242;
            color: #000;
            padding: 8px 36px;
            border-radius: 0px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 500;
            font-family: HelveticaNeueLTStd-Cn, Arial, sans-serif;
            transition: all 0.3s ease;
            text-align: center;
            cursor: pointer;
        }
        ${ addToCartButton }:hover {
            background: #fbc674;
        }
        ${ display } {
            opacity: 0; 
        }
        ${ attributeContainer } {
            color: #212529;
            font-size: 14px;
            font-weight: 400;
            font-family: HelveticaNeueLTStd, Helvetica Neue, Arial, sans-serif;
        }
        ${ highLight } {
            animation: breathingShadow 2s ease-in-out infinite;
        }
        @media (max-width: 1024px) {
            ${ wrapper } {
                box-shadow: #000 0 5px 10px;
            }
            ${ addToCartButton } {
                font-size: ${ isMobileFirstVariation ? '18px' : '14px' };
                width: ${ isMobileFirstVariation ? '100%' : 'auto' };
            }
            ${ productInfo } h2 {
                margin-top: 4px;
                font-size: 14px;
                font-weight: 600;
                font-family: HelveticaNeueLTStd, Helvetica Neue, Arial, sans-serif;
            }
            ${ productInfo } ${ discountedPrice } {
                font-size: 16px;
            }
            ${ productInfo } span {
                font-size: 15px;
            }
        }
        @keyframes breathingShadow {
            0% {
                box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
            }
            50% {
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
            }
            100% {
                box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
            }
        }    
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, goal, display, productInfo,
            discountedPrice, textDecoration, addToCartButton, attributeContainer } = classes;
        const { colorText, sizeText } = selectors;
        const size =  Insider.dom(sizeText).text();
        const color = Insider.dom(colorText).text();

        const addToCartHtml = `<a class="${ addToCartButton }">Add to Cart</a>`;

        const outerHtml = isMobileFirstVariation ?
            `<div class="${ wrapper } ${ display } ${ goal }">
                <div class="${ container }">${ addToCartHtml }</div>
            </div>`
            : `<div class="${ wrapper } ${ display } ${ goal }">
                <div class="${ container }">
                    ${ isDesktop ? `<img src="${ img }"/>` : '' }
                    <div class="${ productInfo }">
                        <h2>${ decodeURIComponent(name) }</h2>
                        <!-- OPT-190756 START -->
                        <div class="${ attributeContainer }">
                            ${ size !== '' ? `<div>${ color }</div><div>SIZE: <span>${ size }</span></div>` : '' }
                        </div>
                        <!-- OPT-190756 END -->

                        <div>
                            <span class="${ isDiscounted ? textDecoration : '' }">$${ originalPrice.toFixed(2) }</span>
                            <span class="${ discountedPrice } ${ !isDiscounted ? display : '' }">$${ price.toFixed(2) }</span>
                        </div>
                    </div>
                    ${ addToCartHtml }
                </div>
            </div>`;

        Insider.dom('body').append(outerHtml);
    };

    self.setEvents = () => {
        const { partnerErrorText, partnerAddToCartButton, addToCartButton } = selectors;

        Insider.eventManager.once(`click.banner:add:to:cart:${ variationId }`, addToCartButton, () => {
            setTimeout(() => {
                Insider.fns.onElementLoaded(partnerErrorText, ($partnerErrorText) => {
                    Insider.dom('body').animate({
                        scrollTop: $partnerErrorText.offset()?.top - (Insider.dom(window).height() / 2)
                    }, 500);

                    $partnerErrorText.addClass(classes.highLight);
                }).listen();
            }, 500);

            Insider.dom(partnerAddToCartButton).click();
        });
    };

    self.init();
})({});
/* OPT-189512 END */