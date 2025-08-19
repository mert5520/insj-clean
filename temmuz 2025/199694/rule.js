/* OPT-199694 START */
((self) => {
    'use strict';

    const builderId = 622;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const couponBuilderId = 624;
    const couponCampaignId = Insider.campaign.userSegment.getActiveVariationByBuilderId(couponBuilderId);
    const partnerName = Insider.partner.name;
    const couponListId = 66983;
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        couponCodeContainer: `ins-coupon-code-container-${ variationId }`,
        couponCodeText: `ins-coupon-code-text-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        couponButton: '#wrap-coupon-17338304046530',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                Insider.fns.onElementLoaded(selectors.previewWrapper, () => {
                    self.reset();
                    self.buildCSS();
                    self.getCouponAuthKey();
                }).listen();
            }

            return true;
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.couponCodeContainer }, ${ selectors.style }`).remove();
    };

    self.buildCSS = () => {
        const customStyle =
        `
        ${ selectors.couponCodeContainer } {
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            margin-top: 10px;
        }
        ${ selectors.couponCodeText } {
            border: 2px dashed #e4e4e7;
            background-color: #f0f0f0;
            display: flex;
            word-break: break-word;
            padding: 8px;
            color: #2d7eef;
            font-weight: normal;
            text-align: center !important;
            cursor: pointer;
            background-color: #f9f9f9;
            min-height: 40px;
            line-height: 14px;
            overflow: hidden;
            vertical-align: middle;
            font-size: 14px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };
    self.getCouponAuthKey = () => {
        const expireDate = Insider.dateHelper.getTime(Insider.dateHelper.addDay(7));
        const authFromStorage = Insider.fns.parse(Insider.fns.decode(Insider.storage.get('ins-z')) || '[]')
            .filter((key) => couponCampaignId === key.c)[0] ?? {};

        if (authFromStorage.t) {
            self.fetchCouponCode({
                authKey: authFromStorage.t,
                expireDate: authFromStorage.et,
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
                const authKey = (Insider.fns.parse(data.body || '[]')[0] ?? {})?.t ?? '';

                if (authKey !== '') {
                    self.fetchCouponCode({
                        couponCampaignId,
                        authKey,
                        expireDate,
                    });
                }

            },
            error(err) {
                Insider.logger.log(err);
            }
        });
    };

    self.fetchCouponCode = (options) => {
        const payload = {
            partner: partnerName,
            user_id: Insider.getUserId(),
            campaign_id: couponCampaignId,
            et: options.expireDate,
            list_id: couponListId
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v1/coupon/info',
            headers: Insider.fns.assign({
                'x-ins-auth-key': options.authKey
            }, {
                'Content-Type': 'application/json',
                'partner': partnerName
            }),
            data: Insider.fns.stringify(payload),
            success(data) {
                const couponCode = Insider.fns.parse(data.body || '[]')?.value ?? '';

                if (couponCode !== '') {
                    Insider.logger.log(`campaign-${ couponCampaignId } notify-coupon`);

                    Insider.storage.localStorage.set({
                        name: `ins-coupon-code-${ couponCampaignId }`,
                        value: couponCode,
                        expires: 7,
                    });

                    self.buildCouponHtml(couponCode);
                }
            },
            error(err) {
                Insider.logger.log(err);
            }
        });
    };

    self.buildCouponHtml = (couponCode) => {
        const couponHtml = `
        <div class="${ classes.couponCodeContainer }">
            <div class="${ classes.couponCodeText }" style="border-radius: 5px !important;">${ couponCode }</div>
        </div>`;

        Insider.dom(selectors.couponButton).after(couponHtml);

    };

    return self.init();
})({});
/* OPT-199694 END */