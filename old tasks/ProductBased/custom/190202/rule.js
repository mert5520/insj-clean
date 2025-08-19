/* OPT-190202 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 122 : 123;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-user-added-to-cart-${ variationId }`;

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        title: `ins-custom-title-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        closeButton: `ins-custom-close-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        couponCode: `ins-custom-coupon-code-${ variationId }`,
        couponText: `ins-custom-coupon-text-${ variationId }`,
        couponButton: `ins-custom-coupon-button-${ variationId }`,
        discountIcon: `ins-custom-discount-icon-${ variationId }`,
        discountText: `ins-custom-discount-text-${ variationId }`,
        discountPrice: `ins-custom-discount-price-${ variationId }`,
        couponSection: `ins-custom-coupon-section-${ variationId }`,
        copyIconImage: `ins-custom-copy-icon-image-${ variationId }`,
        discountSection: `ins-custom-discount-section-${ variationId }`,
        discountContainer: `ins-custom-discount-container-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'body'
    });

    const config = {
        title: 'Aujourd’hui seulement !',
        text: 'Cet iPhone vous fait de l’oeil ? Profitez d’une réduction plus avantageuse sur la gamme iPhone 16 !',
        couponCode: 'PIXDEAL60',
        closeButton: 'X',
        discountPrice: '-60€*',
        discountText: 'DE REMISE',
        copyIcon: 'https://web-image.useinsider.com/pixmania/defaultImageLibrary/image-1745233411.png',
        copiedIcon: 'https://web-image.useinsider.com/pixmania/defaultImageLibrary/image%20%281%29-1745235550.png',
        closeGoalId: 12,
        copyGoalId: 13,
    };

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            Insider.storage.localStorage.remove(storageName);

            setTimeout(() => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    if (!Insider.storage.localStorage.get(storageName)) {
                        self.reset();
                        self.buildCSS();
                        self.buildHTML();
                    }
                }

                Insider.campaign.custom.show(variationId);
            }, 60000);

            self.setEvents();
        }
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, closeButton, title, discountContainer, discountIcon, discountPrice, discountText,
            couponText, couponButton, couponSection, couponCode, copyIconImage, couponCodeClass } = selectors;

        const customStyle =
        `${ closeButton } {
            width: 12px;
            height: 12px;
            color: #505050;
            top: 10px;
            left: 406px;
            position: relative;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
        }
        ${ wrapper } {
            width: 447px;
            height: 160px;
            bottom: 11%;
            left: 6%;
            border-radius: 8px;
            border-width: 1px;
            gap: 12px;
            padding: 10px 15px;
            box-shadow: 0px 0px 28px 0px #0000001A;
            border: 1px solid #F5F5F5;
            position: fixed;
            z-index: 9999;
            background: #ffffff;
            transform: translateX(200%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.5s ease-in-out;
            animation: slideIn 0.5s forwards;
        }
        ${ discountIcon } {
            width: 84px;
            height: 84px;
            background-color: #FBE6F2;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            border-radius: 5.5px;
        }
        ${ title } {
            font-family: Montserrat;
            font-weight: 600;
            font-size: 16px;
            line-height: 125%;
            letter-spacing: 0%;
        }
        ${ discountPrice } {
            font-family: Montserrat;
            font-weight: 700;
            font-size: 22px;
            line-height: 100%;
            letter-spacing: -1.5%;
            text-transform: uppercase;
            color: #DB0680;
            text-align: center;
        }
        ${ couponText } {
            font-family: Montserrat;
            font-weight: 400;
            font-size: 13px;
            line-height: 125%;
            letter-spacing: 0%;
            margin-bottom: 10px;
        }
        ${ couponButton } {
            border: 1px solid #DB0680;
            background: #FFFFFF;
            width: 118px;
            height: 28px;
            border-radius: 4px;
            border-width: 1px;
            padding: 6px;
            gap: 4px;
            cursor: pointer;
        }
        ${ couponCodeClass } {
            color: #DB0680;
            font-family: Montserrat;
            font-weight: 600;
            font-size: 13px;
            line-height: 125%;
            letter-spacing: 0%;
            margin-top: 10px;
        }
        ${ discountText } {
            font-family: Montserrat;
            font-weight: 500;
            font-size: 10px;
            line-height: 100%;
            letter-spacing: -1.5%;
            text-transform: uppercase;
            color: #DB0680;
            text-align: center;
        }
        ${ couponSection } {
            margin-left: 15px;
        }
        ${ couponCode } {
            font-family: Montserrat;
            font-weight: 600;
            font-size: 13px;
            line-height: 125%;
            letter-spacing: 0%;
            color: #DB0680;
        }
        ${ copyIconImage } {
            width: 10.9px;
            height: 10.9px;
            top: 1.08px;
            left: 1.08px;
            border-width: 1.08px;
        }
        ${ discountContainer } {
            display: flex;
            margin-top: 10px;
        }
        @media screen and (max-width: 1200px) {
            ${ wrapper } {
                width: 370px;
                height: 160px;
                border-radius: 8px;
                border-width: 0.6px;
                gap: 12px;
                transform: translate(-50%, -50%);
                bottom: 8%;
            }
            ${ closeButton } {
                left: 99%;
            }
            ${ couponText } {
                font-size: 12px;
            }
            ${ discountIcon } {
                width: 80px;
                height: 80px;
            }
        }
        @keyframes slideIn {
            from {
                transform: translateX(200%);
                opacity: 0;
                visibility: hidden;
            }
            to {
                transform: translateX(0);
                opacity: 1;
                visibility: visible;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, closeButton, goal, discountContainer, discountSection, discountIcon, discountText,
            discountPrice, couponSection, copyIconImage, couponText, couponButton, title, couponCode: couponCodeClass,
            copyIcon } = classes;
        const { title: titleConfig, text, couponCode, closeButton: closeButtonConfig, copyIcon: copyIconConfig,
            discountPrice: discountPriceConfig, discountText: discountTextConfig } = config;

        const outerHtml =
        `<div class="${ wrapper } ${ goal }" >
            <div class="${ closeButton }">${ closeButtonConfig }</div>
            <div class="${ container }">
                <div class="${ title }">
                    ${ titleConfig }
                </div>
                <div class="${ discountContainer }">
                    <div class="${ discountSection }">
                        <div class="${ discountIcon }">
                            <div class="${ discountPrice }">${ discountPriceConfig }</div>
                            <div class="${ discountText }">${ discountTextConfig }</div>
                        </div>
                    </div>
                    <div class="${ couponSection }">
                        <div class="${ couponText }">${ text }</div>
                        <button class="${ couponButton }">
                            <span class="${ couponCodeClass }">${ couponCode }</span>
                            <span class="${ copyIcon }">
                                <img  class="${ copyIconImage }" src="${ copyIconConfig }" />
                            </span>
                          </button>
                    </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).append(outerHtml);
    };

    self.setEvents = () => {
        const { closeButton, copyIconImage, couponButton, couponCode } = selectors;
        const { copyGoalId, copiedIcon, closeGoalId } = config;

        Insider.eventManager.once(`click.close:element:${ variationId }`, `${ closeButton }, ${ couponButton }`,
            (event) => {
                let goalId = 0;

                if (Insider.dom(event.currentTarget).hasClass(classes.closeButton)) {
                    self.reset();

                    goalId = closeGoalId;
                } else {
                    Insider.dom(copyIconImage).attr('src', copiedIcon);

                    Insider.fns.copyToClipboard(couponCode);

                    goalId = copyGoalId;
                }

                Insider.utils.opt.sendCustomGoal(builderId, goalId, false);
            });

        Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, () => {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true,
            });
        });
    };

    self.init();
})({});
/* OPT-190202 END */