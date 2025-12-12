/* OPT-202844 START */
((self) => {
    'use strict';

    /* OPT-211023 START */
    const platform = Insider.browser.getPlatform();

    const getBuilderId = () => {
        if (typeof customRuleDetail !== 'undefined' && customRuleDetail?.builderId !== undefined) {
            return customRuleDetail.builderId;
        }

        if (typeof arguments !== 'undefined' && arguments.length > 0) {
            return arguments[0];
        }

        return undefined;
    };

    const builderId = getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    Insider.__external[`blinkDrawerOpen${ builderId }`] = 0;
    Insider.__external[`blinkDrawerClose${ builderId }`] = 0;
    /* OPT-211023 END */

    /* OPT-207561 START */
    const goalConfig = {
        close: 9,
        copy: 11,
        navigateTerms: 12,
        couponUsed: 13,
    };
    /* OPT-207561 END */

    const couponConfig = {
        partnerName: Insider.partner.name,
        isCouponListActive: false,
        couponCampaignId: 0,
        couponListId: 0,
        couponCodeStorage: `ins-coupon-code-${ variationId }`,
        /* OPT-207561 START */
        copyGoalStorage: `sp-goal-${ variationId }-${ goalConfig.copy }`,
        couponUsedStorage: 'ins-coupon-used-211023', /* OPT-211023 */
        /* OPT-207561 END */
    };

    /* OPT-211023 START */
    const buttonConfig = {
        percentageIcon: 'https://web-image.useinsider.com/thy/defaultImageLibrary/Frame%2015726-1762854585.png',
        promoSvg: '<svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 10.1621L31.1914 10.2715C30.3832 10.3807 29.7765 11.1082 29.7764 11.9814C29.7764 12.8549 30.3831 13.5831 31.1914 13.6924L32 13.8018V24H0V13.8018L0.841797 13.6924C1.65022 13.5832 2.25684 12.8549 2.25684 11.9814C2.25667 11.1081 1.65011 10.3807 0.841797 10.2715L0 10.1982V0H32V10.1621ZM2 8.49902C3.33333 9.00957 4.2334 10.3954 4.2334 12C4.2334 13.6046 3.33333 14.9904 2 15.501V22H30V15.501C28.7 14.954 27.7998 13.6046 27.7998 12C27.7998 10.3954 28.7 9.04604 30 8.49902V2H2V8.49902ZM19.2607 12.8506C20.7732 12.8507 22 14.0277 22 15.4336C21.9998 16.8557 20.7731 17.9999 19.2607 18C17.7315 18 16.5217 16.8558 16.5215 15.4336C16.5215 14.0276 17.7313 12.8506 19.2607 12.8506ZM12.3867 17.8037H10.4199L19.5801 6.19629H21.5459L12.3867 17.8037ZM19.2607 14.3379C18.6389 14.3379 18.1514 14.8284 18.1514 15.417C18.1514 16.0219 18.6389 16.4961 19.2607 16.4961C19.8824 16.496 20.3867 16.0218 20.3867 15.417C20.3867 14.8285 19.8825 14.338 19.2607 14.3379ZM12.7393 6C14.2518 6 15.496 7.17706 15.4961 8.58301C15.4961 10.0217 14.2519 11.166 12.7393 11.166C11.2268 11.1659 10 10.0216 10 8.58301C10.0001 7.17713 11.2268 6.00012 12.7393 6ZM12.7393 7.50391C12.1176 7.50403 11.6299 7.99457 11.6299 8.58301C11.6299 9.18784 12.1175 9.66199 12.7393 9.66211C13.3611 9.66211 13.8652 9.18791 13.8652 8.58301C13.8652 7.9945 13.3611 7.50391 12.7393 7.50391Z" fill="white"/></svg>',
        text: 'Promosyon Kodu',
        closeIcon: 'https://web-image.useinsider.com/thy/defaultImageLibrary/close_button-1765446839.png', /* OPT-215028 */
    };
    /* OPT-211023 END */

    const { isCouponListActive, couponCodeStorage, copyGoalStorage, couponUsedStorage } = couponConfig;

    /* OPT-211023 START */
    const promotionConfig = {
        discountRate: '20%',
        title: 'indirim fırsatını kaçırmayın!',
        subtitle: '3 ay boyunca ek hizmetlerde geçerli indirim kodunuz:',
        couponCode: isCouponListActive ? Insider.storage.localStorage.get(couponCodeStorage) : 'THYKUPON',
        copyIcon: 'https://web-image.useinsider.com/thy/defaultImageLibrary/icons-1756321493.png',
        copiedIcon: 'https://web-image.useinsider.com/thy/defaultImageLibrary/copied-icon-1756327912.png',
        redirectUrl: 'https://www.turkishairlines.com/tr-tr/kampanyalar/',
        isNewTab: true,
        termsAncConditionText: 'Kurallar ve koşullar',
        promotionBlinkStart: 2000,
        promotionBlinkDuration: 2500
    };
    /* OPT-211023 END */

    /* OPT-20756 START */
    const isCouponCopied = Insider.storage.localStorage.get(copyGoalStorage);
    const isCouponCodeMatch = Insider.utils.getDataFromIO('transaction', 'items', [])
        .some((item) => item?.custom?.coupon === promotionConfig.couponCode);
    /* OPT-207561 END */

    const styleConfig = {
        side: 'left', // left or right
        /* OPT-211023 START */
        distanceSide: '0',
        wrapperWidth: '212px',
        /* OPT-211023 END */
        /* OPT-215028 START */
        position: {
            web: 'bottom',
            tablet: 'top',
            mobile: 'top',
        }[platform],
        distancePosition: {
            web: '278px',
            tablet: '135px',
            mobile: '135px',
        }[platform],
        /* OPT-215028 END */
    };

    const promoCodeAreaId = `ins-promo-code-area-${ variationId }`;

    const classes = {
        style: `ins-style-${ variationId }`,
        wrapper: `ins-wrapper-${ variationId }`,
        initial: `ins-initial-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        promoCodeWrapper: `ins-promo-code-wrapper-${ variationId }`,
        promoCodeContainer: `ins-promo-code-container-${ variationId }`,
        promoCodeDescription: `ins-promo-code-description-${ variationId }`,
        promoCodeTitle: `ins-promo-code-title-${ variationId }`,
        promoCodeSubtitle: `ins-promo-code-subtitle-${ variationId }`,
        promoCodeButtonWrapper: `ins-promo-code-button-wrapper-${ variationId }`,
        copied: `ins-copied-${ variationId }`,
        open: `ins-open-${ variationId }`,
        promoCodeButton: `ins-promo-code-button-${ variationId }`,
        promoCodeText: `ins-promo-code-text-${ variationId }`,
        promoCodeButtonIcon: `ins-promo-code-button-icon-${ variationId }`,
        conditionContainer: `ins-condition-container-${ variationId }`,
        conditionText: `ins-condition-text-${ variationId }`,
        buttonWrapper: `ins-button-wrapper-${ variationId }`,
        buttonContainer: `ins-button-container-${ variationId }`,
        buttonIcon: `ins-button-icon-${ variationId }`,
        buttonText: `ins-button-text-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        closeButtonIcon: `ins-close-button-icon-${ variationId }`, /* OPT-215028 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        homepageWrapper: '[class*="homepage_homepageWrapper"]', /* OPT-207503 */
    });

    self.init = () => {
        if (variationId && (Insider.campaign.get(variationId).hus
            ? Insider.storage.get('ucd-segment-data')[builderId]
            : variationId)) {
            if (Insider.systemRules.call('isOnMainPage')) { /* OPT-207561 */
                if (!Insider.campaign.isControlGroup(variationId)) {
                    if (isCouponListActive && !promotionConfig.couponCode) {
                        self.getCouponCode();

                        return;
                    }

                    self.buildCampaign();
                    self.blinkDrawer(); /* OPT-211023 */
                }

                return true;
            /* OPT-207561 START */
            } else if (Insider.systemRules.call('isOnAfterPaymentPage') && (isCouponCopied || isCouponCodeMatch)) {
                Insider.goalBuilder.storage = Insider.goalBuilder.storage || Insider.storage;

                Insider.goalBuilder.sendLog({
                    builderId,
                    variationId,
                    goalId: goalConfig.couponUsed,
                    subId: Insider.dateHelper.now(),
                    logType: 'join',
                    goalType: 'rules',
                    ref: Insider.storageAccessor.totalCartAmount() ?? 0,
                    other: '',
                });

                Insider.storage.localStorage.set({
                    name: couponUsedStorage,
                    value: {
                        used: true,
                        couponCode: promotionConfig.couponCode
                    },
                    expires: Insider.dateHelper.addDay(14)
                });
            }
            /* OPT-207561 END */
        }
    };

    self.getCouponCode = () => {
        const { couponCampaignId, partnerName } = couponConfig;

        const expireDate = Insider.dateHelper.getTime(Insider.dateHelper.addDay(7));
        const authFromStorage = Insider.fns.parse(Insider.fns.decode(Insider.storage.get('ins-z')) || '[]')
            .filter((key) => couponCampaignId === key.c)[0] ?? {};

        const { t, et } = authFromStorage;

        if (t) {
            self.fetchCouponCode({
                authKey: t,
                expireDate: et,
            });

            return true;
        }

        const payload = {
            partner: partnerName,
            user_id: Insider.getUserId(),
            campaigns: [{
                id: couponCampaignId,
                et: expireDate,
            }],
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/y/v1/z',
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName
            },
            data: Insider.fns.stringify(payload),
            success(data) {
                const authKey = (Insider.fns.parse(data.body || '{}')[0] ?? {})?.t ?? '';

                if (authKey !== '') {
                    self.fetchCouponCode({
                        couponCampaignId,
                        authKey,
                        expireDate,
                    });
                }
            },
            error(err) {
                Insider.logger.log(`Error getCouponAuthKey: ${ err } - BID: ${ builderId }`);
            }
        });
    };

    self.fetchCouponCode = (options) => {
        const { authKey, expireDate } = options;
        const { partnerName, couponCampaignId, couponListId } = couponConfig;

        const payload = {
            partner: partnerName,
            user_id: Insider.getUserId(),
            campaign_id: couponCampaignId,
            et: expireDate,
            list_id: couponListId
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v1/coupon/info',
            headers: Insider.fns.assign({
                'x-ins-auth-key': authKey
            }, {
                'Content-Type': 'application/json',
                'partner': partnerName
            }),
            data: Insider.fns.stringify(payload),
            success(data) {
                const couponCode = Insider.fns.parse(data.body || '[]')?.value ?? '';
                const isCouponExist = couponCode && !Insider.fns.has(couponCode, 'LIMIT REACHED');

                if (isCouponExist) {
                    promotionConfig.couponCode = couponCode;

                    Insider.storage.localStorage.set({
                        name: couponCodeStorage,
                        value: couponCode,
                        expires: 7,
                    });

                    self.buildCampaign();

                    Insider.campaign.custom.show(variationId);
                }
            },
            error(err) {
                Insider.logger.log(`Error fetchCouponCode: ${ err } - BID: ${ builderId }`);
            }
        });
    };

    self.buildCampaign = () => {
        self.reset();
        self.buildCSS();
        self.buildHTML();
        self.setEvents();
        self.listenUrlChange(); /* OPT-207503 */
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();

        self.clearTimeouts(); /* OPT-211023 */
    };

    /* OPT-211023 START */
    self.clearTimeouts = () => {
        clearTimeout(Insider.__external[`blinkDrawerOpen${ builderId }`]);
        clearTimeout(Insider.__external[`blinkDrawerClose${ builderId }`]);
    };
    /* OPT-211023 END */

    self.buildCSS = () => {
        const { wrapper, closeButton, promoCodeWrapper, promoCodeContainer, promoCodeDescription, promoCodeTitle,
            open, promoCodeSubtitle, promoCodeButtonWrapper, copied, promoCodeButton, promoCodeText,
            promoCodeButtonIcon, conditionContainer, conditionText, buttonWrapper, buttonIcon, buttonContainer,
            buttonText, initial, closeButtonIcon } = selectors;
        const { position, distancePosition, side, distanceSide, wrapperWidth } = styleConfig;

        const customStyle =
        `${ wrapper } {
            display: flex;
            width: 50px;
            flex-direction: column;
            align-items: flex-start;
            position: fixed;
            ${ position }: ${ distancePosition };
            ${ side }: ${ distanceSide };
            z-index: 999; /* OPT-207503 */
            background: transparent;
            box-shadow: none;
            transition: width .3s cubic-bezier(0, 0, 0.2, 1);
            overflow: visible; /* OPT-211023 */
        }
        ${ wrapper } p {
            margin: 0;
        }
        /* OPT-215028 START */
         ${ platform === 'web' ?
        `${ wrapper }:hover ${ buttonWrapper } {
            width: ${ wrapperWidth };
            padding: 0 15px 0 11px;
            justify-content: flex-start;
        }
        ${ wrapper }:hover {
            width: ${ wrapperWidth };
        }
        ${ buttonWrapper }:hover {
            width: ${ wrapperWidth };
            padding: 0 15px 0 11px;
            justify-content: flex-start;
            overflow: visible;
        }
        ${ buttonWrapper }:hover ${ buttonContainer } {
            gap: 13px;
            justify-content: flex-start;
        }
        ${ buttonWrapper }:hover ${ buttonText } {
            opacity: 1;
            width: auto;
        }
        ${ wrapper }:hover ${ buttonContainer } {
            gap: 13px;
            justify-content: flex-start;
        }
        ${ wrapper }:hover ${ buttonText } {
            opacity: 1;
            width: auto;
        }
        ${ wrapper }:hover ${ promoCodeWrapper } {
            max-height: 500px;
            opacity: 1;
            pointer-events: auto;
        }`
        : '' }
        /* OPT-215028 END */
        ${ wrapper }${ initial } {
            width: ${ wrapperWidth };
        }
        ${ closeButton } {
            position: absolute;
            top: 0px;
            right: 0px;
            font-family: "Museo Sans";
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            color: #151515;
            background: none;
            cursor: pointer;
            padding: 5px 10px;
            opacity: 0;
            pointer-events: none;
            will-change: opacity;
            transition: opacity .2s cubic-bezier(0, 0, 0.2, 1);
        }
        ${ wrapper }${ open } {
            width: ${ wrapperWidth };
            background: #FFF;
            box-shadow: 0 -2px 8px 0 rgba(100, 114, 128, 0.25);
            border-radius: 5px 5px 25px 25px;
        }
        ${ wrapper }${ open } ${ closeButton } {
            opacity: 1;
            pointer-events: auto;
            transition-delay: .2s;
        }
        ${ wrapper }${ open } ${ promoCodeWrapper } {
            max-height: 500px;
            opacity: 1;
            pointer-events: auto;
        }
        ${ promoCodeWrapper } {
            display: flex;
            /* OPT-211023 START */
            inset: 25px 0 auto 0;
            padding: 38px 10px 10px 10px;
            z-index: 997;
            box-shadow: 0 4px 8px 0 rgba(100, 114, 128, 0.2);
            border-radius: 0 0 10px 0;
            position: absolute;
            /* OPT-211023 END */
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            align-self: stretch;
            background: #FFF;
            max-height: 0;
            opacity: 0;
            overflow: hidden;
            pointer-events: none;
            transition: max-height .35s ease, opacity .25s ease;
        }
        ${ promoCodeContainer } {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            align-self: stretch;
        }
        ${ promoCodeDescription } {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
            align-self: stretch;
        }
        ${ promoCodeTitle } {
            color: #232B38;
            font-family: "Museo Sans";
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
        }
        ${ promoCodeTitle } span {
            font-size: 20px;
            font-weight: 600;
            line-height: 20px;
        }
        ${ promoCodeSubtitle } {
            color: #647280;
            font-family: "Museo Sans";
            font-size: 12px;
            font-style: normal;
            font-weight: 400;
            line-height: normal;
        }
        /* OPT-214337 START */
        ${ closeButtonIcon } {
            position: absolute;
            top: -24px;
            right: -24px;
            width: 24px;
            height: 24px;
            padding: 10px;
            box-sizing: content-box;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
        }
        /* OPT-214337 END */
        ${ promoCodeButtonWrapper } {
            display: flex;
            padding: 10px;
            justify-content: center;
            align-items: center;
            align-self: stretch;
            border-radius: 5px;
            background: #E9F2FC;
            cursor: pointer;
        }
        ${ copied } {
            background: #E5F5E9;
        }
        ${ promoCodeButton } {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 5px;
            min-height: 18px;
        }
        ${ promoCodeText } {
            color: #232B38;
            font-family: "Museo Sans";
            font-size: 14px;
            font-style: normal;
            font-weight: 600;
        }
        ${ promoCodeButtonIcon } {
            width: 16px;
            height: 16px;
            aspect-ratio: 1/1;
        }
        ${ conditionContainer } {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 2px;
            cursor: pointer;
        }
        ${ conditionText } {
            color: #232B38;
            text-align: center;
            font-family: "Museo Sans";
            font-size: 12px;
            font-style: normal;
            font-weight: 600;
            line-height: 18px;
            text-decoration-line: underline !important;
            text-decoration-skip-ink: none;
            text-underline-offset: auto;
            text-underline-position: from-font;
        }
        ${ buttonWrapper } {
            display: flex;
            /* OPT-211023 START */
            width: 62px;
            height: 48px;
            border-radius: 0 0 15px 0;
            z-index: 998;
            /* box-shadow: 4px 4px 8px 0 rgba(100, 114, 128, 0.25); */
            /* OPT-211023 END */
            justify-content: center;
            align-items: center;
            background: linear-gradient(270deg, #E81932 0%, #871D15 174%);
            cursor: pointer;
            overflow: hidden;
            position: relative;
            align-self: flex-start;
            transition: width .3s cubic-bezier(0, 0, 0.2, 1), border-radius .3s cubic-bezier(0, 0, 0.2, 1), padding .3s cubic-bezier(0, 0, 0.2, 1);
        }
        ${ buttonContainer } {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0;
        }
        ${ buttonIcon } {
            /* OPT-211023 START */
            width: 32px;
            height: 24px;
            /* aspect-ratio: 44/47; */
            /* OPT-211023 END */
        }
        ${ buttonText } {
            color: #FFF;
            font-family: "Museo Sans";
            font-size: 18px; /* OPT-211023 */
            font-style: normal;
            font-weight: 600;
            line-height: normal;
            white-space: nowrap;
            opacity: 0;
            width: 0;
            transition: opacity .3s cubic-bezier(0, 0, 0.2, 1) .05s;
        }
            
        ${ wrapper }${ open } ${ buttonWrapper },
        ${ wrapper }${ initial } ${ buttonWrapper } {
            width: ${ wrapperWidth };
            padding: 0 15px 0 11px;
            /* border-radius: 25px;  OPT-211023 */
            justify-content: flex-start;
            overflow: visible;
        }
        ${ wrapper }${ open } ${ buttonContainer },
        ${ wrapper }${ initial } ${ buttonContainer } {
            gap: 13px;
            justify-content: flex-start;
        }
        ${ wrapper }${ open } ${ buttonText },
        ${ wrapper }${ initial } ${ buttonText } {
            opacity: 1;
            width: auto;
        }
         /* OPT-214337 START */
        @media (orientation: landscape) and (max-width: 975px) {
            ${ wrapper } { 
                top: 90px !important; 
            }
            ${ promoCodeWrapper } {
                overflow: scroll;
                height: 170px !important;
            }
        } /* OPT-214337 END */`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, goal, closeButton, promoCodeWrapper, promoCodeContainer, promoCodeDescription,
            promoCodeTitle, promoCodeSubtitle, promoCodeButtonWrapper, promoCodeButton, promoCodeText,
            promoCodeButtonIcon, conditionContainer, conditionText, buttonWrapper, buttonContainer, buttonIcon,
            buttonText } = classes;
        const { promoSvg, text } = buttonConfig;
        const { discountRate, title, subtitle, couponCode, copyIcon, redirectUrl, isNewTab,
            termsAncConditionText } = promotionConfig;

        const outerHtml =
        `<!-- OPT-211023 START -->
        <div class="${ wrapper } ${ goal }">
            <button type="button" class="${ buttonWrapper }" aria-controls="${ promoCodeAreaId }">
                <div class="${ buttonContainer }">
                    <p class="${ buttonText }">${ text }</p>
                    <div class="${ buttonIcon }">${ promoSvg }</div>
                </div>
            </button>
            <!-- <button aria-label="Close" class="${ closeButton }">x</button> -->
            <div id="${ promoCodeAreaId }" class="${ promoCodeWrapper }">
                <div class="${ promoCodeContainer }">
                    <div class="${ promoCodeDescription }">
                        <p class="${ promoCodeTitle }"><span>${ discountRate }</span> ${ title }</p>
                        <p class="${ promoCodeSubtitle }">${ subtitle }</p>
                    </div>
                    <div class="${ promoCodeButtonWrapper }">
                        <div class="${ promoCodeButton }">
                            <p class="${ promoCodeText }">${ couponCode }</p>
                            <img class="${ promoCodeButtonIcon }" src="${ copyIcon }" alt="Copy Icon"/>
                        </div>
                    </div>
                </div>
                <div class="${ conditionContainer }">
                    <a href="${ redirectUrl }" rel="${ isNewTab ? 'noopener noreferrer' : '' }" target="${ isNewTab ? '_blank' : '_self' }" class="${ conditionText }">${ termsAncConditionText }</a>
                </div>
            </div>
            <!-- OPT-211023 END -->
        </div>`;

        Insider.dom('body').append(outerHtml);
    };

    self.setEvents = () => {
        const { promoCodeButtonWrapper, promoCodeButtonIcon, promoCodeText, buttonWrapper, closeButton,
            wrapper, conditionContainer, buttonContainer, closeButtonIcon: closeButtonIconSelector } = selectors; /* ZEN-317456 */
        const { copiedIcon, copyIcon } = promotionConfig;
        const { copied, open, initial, closeButtonIcon } = classes;
        const { copy, close: closeGoal, navigateTerms } = goalConfig; /* ZEN-317456 */

        Insider.eventManager.once(`click.copy:coupon:code:${ variationId }`, promoCodeButtonWrapper, (event) => {
            const $buttonWrapper = Insider.dom(event.currentTarget);

            Insider.fns.copyToClipboard(promoCodeText);

            $buttonWrapper.addClass(copied).find(promoCodeButtonIcon).attr('src', copiedIcon);

            Insider.utils.opt.sendCustomGoal(builderId, copy, true); /* ZEN-317456 */
        });

        Insider.eventManager.once(`click.toggle:promo:details:${ variationId }`, `${ buttonWrapper }, ${ closeButton }`,
            (event) => {
                const $currentTarget = Insider.dom(event.currentTarget);
                const $wrapper = $currentTarget.closest(wrapper);
                /* OPT-211023 START */
                const closeCondition = $wrapper.hasClass(open)/* && $currentTarget.hasClass(close)*/;

                if (closeCondition) {
                    /* OPT-211023 END */
                    const $promoCodeButton = $wrapper.find(promoCodeButtonWrapper);

                    $wrapper.removeClass(`${ open } ${ initial }`);
                    Insider.dom(closeButtonIconSelector).remove();

                    Insider.utils.opt.sendCustomGoal(builderId, closeGoal, true);

                    if ($promoCodeButton.hasClass(copied)) {
                        $promoCodeButton.removeClass(copied).find(promoCodeButtonIcon).attr('src', copyIcon);
                    }
                } else {
                    !Insider.browser.isDesktop() ? $wrapper.find(buttonContainer)
                        .append(`<img class="${ closeButtonIcon }" src="${ buttonConfig.closeIcon }"/>`) : '';
                    $wrapper.addClass(open);
                }

                self.clearTimeouts(); /* OPT-211023 */
            });

        /* ZEN-317456 START */
        Insider.eventManager.once(`click.send:terms:and:condition:goal:${ variationId }`, conditionContainer, () => {
            Insider.utils.opt.sendCustomGoal(builderId, navigateTerms, true);
        });
        /* ZEN-317456 END */

        /* OPT-211023 START */
        if (platform === 'web') {
            Insider.eventManager.once(`mouseover.drawer:interaction:${ variationId }`, wrapper, () => {
                self.clearTimeouts();

                Insider.eventManager.off(`mouseover.drawer:interaction:${ variationId }`, wrapper);
            });
        }
        /* OPT-211023 END */
    };

    /* OPT-207503 START */
    self.listenUrlChange = () => {
        const { homepageWrapper, wrapper } = selectors;

        const originalPushState = history.pushState;
        const originalReplaceState = history.replaceState;

        const notifyPageChange = () => {
            window.dispatchEvent(new Event(`listen:url:change:${ variationId }`));
        };

        history.pushState = (...args) => {
            originalPushState.apply(history, args);
            notifyPageChange();
        };

        history.replaceState = (...args) => {
            originalReplaceState.apply(history, args);
            notifyPageChange();
        };

        window.addEventListener('popstate', () => {
            window.dispatchEvent(new Event(`listen:url:change:${ variationId }`));
        });

        Insider.eventManager.once(`listen:url:change:${ variationId }`, window, Insider.fns.debounce(() => {
            if (!Insider.dom(homepageWrapper).exists() && Insider.dom(wrapper).exists()) {
                self.reset();
            } else if (!Insider.dom(wrapper).exists()) {
                self.init();
            }
        }, 1000));
    };
    /* OPT-207503 END */

    /* OPT-211023 START */
    self.blinkDrawer = () => {
        const { wrapper } = selectors;
        const { initial } = classes;
        const { promotionBlinkStart, promotionBlinkDuration } = promotionConfig;

        setTimeout(() => Insider.dom(wrapper).addClass(initial), promotionBlinkStart);

        setTimeout(() => Insider.dom(wrapper).removeClass(initial), promotionBlinkStart + promotionBlinkDuration);
    };
    /* OPT-211023 END */

    return self.init();
})({});
/* OPT-202844 END */