/* OPT-176122 START */
((self) => {
    'use strict';

    const builderId = {
        web: 452,
        tablet: 453,
        mobile: 454
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const previewWrapper = `.ins-preview-wrapper-${ variationId }`;

    const generalConfig = {
        generalCodeImage: 'https://web-image.useinsider.com/chubbth/defaultImageLibrary/LOGO-KP-1733136543.png',
        confirmationParameter: 'confirm',
        paymentPage: 'https://buy.chubbtravelinsurance.com/ctith/payment-tokenex',
        requestedDestinationType: 'International',
        seeDetailsRedirectionLink: 'https://www.chubbtravelinsurance.co.th/cti/th-th/home/promotions/partnership.html',
    };

    const config = {
        /* OPT-196819 START */
        th_TH: {
            uniqueCouponText: 'รับ KKpoints มูลค่า 500 บาท แลกรับเป็นส่วนลดบน KKday (capture หน้าจอ เพื่อเก็บโค้ดส่วนลด)',
            openedTitle: 'สิทธิพิเศษจากพาร์ทเนอร์เฉพาะลูกค้าชับบ์เท่านั้น',
            sidebarTitle: 'สิทธิพิเศษเฉพาะลูกค้าชับบ์',
            findOutButtonText: 'รายละเอียดเพิ่มเติม',
            copyButtonText: 'คัดลอก',
            generalCodes: [
                /*
                {
                    code: 'CHUBB3000',
                    description: 'รับส่วนลด 3,000 บาท เมื่อซื้อสินค้า 15,000 บาทขึ้นไป ที่ King Power'
                },
                {
                    code: 'CHUBB1000',
                    description: 'รับส่วนลด 1,000 บาท เมื่อซื้อสินค้า 5,000 บาทขึ้นไป ที่ King Power'
                },
                {
                    code: 'CHUBB800',
                    description: 'รับส่วนลด 800 บาท เมื่อซื้อสินค้า 4,000 บาทขึ้นไป ที่ King Power'
                },*/
            ]
        },
        en_US: {
            uniqueCouponText: 'Get KKpoints valued at 500 THB and redeem them for KKday discounts',
            openedTitle: 'Exclusive Privilege for Chubb Customers only!',
            sidebarTitle: 'For Chubb Customers only!',
            findOutButtonText: 'Find out more',
            copyButtonText: 'Copy',
            generalCodes: [
                /*
                {
                    code: 'CHUBB3000',
                    description: 'Get 3,000 THB discount when spending at least 15,000 THB at King Power'
                },
                {
                    code: 'CHUBB1000',
                    description: 'Get 1,000 THB discount when spending at least 5,000 THB at King Power'
                },
                {
                    code: 'CHUBB800',
                    description: 'Get 800 THB discount when spending at least 4,000 THB at King Power'
                },*/
            ]
        },
        /* OPT-196819 END */
    }[Insider.systemRules.call('getLang')];

    const storages = {
        destinationType: `ins-destination-type-${ variationId }`,
        isDetailsViewed: 'ins-is-see-details-clicked-176122',
        uniqueCouponCode: 'ins-unique-coupon-code-176122'
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        findOutButton: `ins-find-out-button-${ variationId }`,
        generalCodeContainer: `ins-general-code-container-${ variationId }`,
        couponDescription: `ins-coupon-description-${ variationId }`,
        couponCode: `ins-coupon-code-${ variationId }`,
        generaCodeImage: `ins-general-code-image-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        uniqueCoupon: `${ previewWrapper } .ins-copy-to-clipboard`,
        uniqueCouponText: `${ previewWrapper } .ins-custom-unique-coupon-code`,
        copyButtonText: `${ previewWrapper } .ins-custom-copy-button`,
        openedTitle: `${ previewWrapper } .ins-custom-opened-title`,
        sidebarTitle: `${ previewWrapper } .ins-custom-sidebar-title`,
        appendLocation: `${ previewWrapper } .ins-custom-row-holder`,
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] :
            variationId) { /* OPT-180502 */
            self.setDestinationTypeStorage();

            if (Insider.fns.hasParameter(generalConfig.confirmationParameter)
                && Insider.systemRules.call('isOnAfterPaymentPage')
                && Insider.storage.localStorage.get(storages.destinationType)) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    Insider.fns.onElementLoaded(previewWrapper, () => {
                        self.reset();
                        self.setUniqueCouponCode();
                        self.adjustTexts();
                        self.buildCSS();
                        self.buildHTML();
                        self.setEvents();
                    }).listen();
                }

                Insider.campaign.info.show(variationId);
            }
        }
    };

    self.setDestinationTypeStorage = () => {
        const { paymentPage, requestedDestinationType } = generalConfig;

        if (Insider.fns.has(Insider.fns.parseURL().rawHref, paymentPage)) {
            const lineItems = Insider.utils.getDataFromIO('basket', 'line_items');

            if (Insider.fns.isArray(lineItems)) {
                const isDestinationInternational = lineItems.some(({ product }) =>
                    product?.custom?.international_or_domestic_trip === requestedDestinationType);

                self.setStorage(storages.destinationType, isDestinationInternational);
            }
        }
    };

    self.setStorage = (name, value) => Insider.storage.localStorage.set({ name, value });

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.setUniqueCouponCode = () => {
        Insider.fns.onElementLoaded(selectors.uniqueCoupon, ($uniqueCoupon) => {
            self.setStorage(storages.uniqueCouponCode, $uniqueCoupon.text());
        }).listen();
    };

    self.adjustTexts = () => {
        const { uniqueCouponText: uniqueCouponTextSelector, copyButtonText: copyButtonTextSelector,
            openedTitle: openedTitleSelector, sidebarTitle: sidebarTitleSelector } = selectors;
        const { uniqueCouponText, copyButtonText, openedTitle, sidebarTitle } = config;

        Insider.dom(uniqueCouponTextSelector).text(uniqueCouponText);
        Insider.dom(copyButtonTextSelector).text(copyButtonText);
        Insider.dom(openedTitleSelector).text(openedTitle);
        Insider.dom(sidebarTitleSelector).text(sidebarTitle);
    };

    self.buildCSS = () => {
        const { wrapper, container, findOutButton, generalCodeContainer, generaCodeImage,
            couponDescription, couponCode } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex !important;
            flex-direction: column;
            align-items: center;
        }
        ${ wrapper } ${ couponCode } {
            border-radius: 8px !important;
        }
        ${ container } {
            display: flex !important;
            flex-direction: column;
        }
        ${ generalCodeContainer } {
            display: flex !important;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            padding: 10px 0;
        }
        ${ generaCodeImage } {
            background-image: url("${ generalConfig.generalCodeImage }");
            border: 3px solid navy;
            border-color: #150f96;
            width: 100px;
            aspect-ratio: 1;
            background-size: 100% 100%;
        }
        ${ couponDescription } {
            display: flex !important;
            flex-basis: 36%; /* OPT-180502 */
            font-size: 18px !important;
            align-items: center;
            text-align: left !important;
        }
        ${ findOutButton } {
            background-color: #150F96;
            color: #FFF !important;
            font-size: 24px !important;
            padding: 15px 25px;
            width: 100%; /* OPT-196819 */
            transition: background-color 0.3s ease;
            margin-top: 50px; /* OPT-196819 */
        }
        ${ findOutButton }:hover {
            cursor: pointer !important;
            background-color: #3A36D1;
        }
        ${ couponCode } {
            display: flex !important;
            flex-basis: 40%;
            align-items: center;
            justify-content: center;
            width: 100%;
            border: 2px dashed #000;
            font-weight: 700 !important;
            font-size: 18px !important;
            height: 36px;
        }
        @media only screen ${ Insider.browser.isMobile() ? '' : 'and (max-width: 767px)' } { /* OPT-180502 */
            ${ couponDescription },
            ${ couponCode } {
                font-size: 8px !important;
            }
            ${ couponDescription } {
                line-height: 1.25;
            }
            ${ couponCode } {
                height: 25px;
            }
            ${ generalCodeContainer } {
                padding: 10px 0;
            }
            ${ generaCodeImage } {
                width: 60px;
            }
            ${ findOutButton } {
                font-size: 16px !important;
                width: 80%;
                padding: 5px 10px;
                margin-top: 30px; /* OPT-196819 */
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, findOutButton } = classes;

        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ container }">
                ${ self.buildCouponCards() }
            </div>
            <a target="_blank" href="${ generalConfig.seeDetailsRedirectionLink }" class="${ findOutButton }"> <!-- OPT-180502 -->
                ${ config.findOutButtonText }
            </a>
        </div>`;

        Insider.dom(selectors.appendLocation).after(outerHtml);
    };

    self.buildCouponCards = () => {
        const { generalCodeContainer, generaCodeImage, couponDescription, couponCode } = classes;

        return config.generalCodes.reduce((accumulator, currentValue) => {
            const { code, description } = currentValue;

            return `${ accumulator }
            <div class="${ generalCodeContainer }">
                <div class="${ generaCodeImage }"></div>
                <div class="${ couponDescription }">${ description }</div>
                <div class="${ couponCode }">${ code }</div>
            </div>`;
        }, '');
    };

    self.setEvents = () => {
        const { wrapper, findOutButton } = selectors;

        Insider.eventManager.once(`pointerup.listen:view:button:click:${ variationId }`,
            `${ wrapper }, ${ findOutButton }`, ({ currentTarget, isPrimary }) => {
                if (isPrimary) {
                    if (!Insider.storage.localStorage.get(`sp-camp-${ variationId }`)?.joined) {
                        Insider.campaign.info.storeJoinLog(variationId);
                        Insider.campaign.info.updateCampaignCookie({ joined: true }, variationId);
                    }

                    if (Insider.dom(currentTarget).is(findOutButton)) {
                        self.setStorage(storages.isDetailsViewed, true);
                    }
                }
            });
    };

    self.init();
})({});
/* OPT-176122 END */