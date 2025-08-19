/* OPT-194453 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 361 : 362;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let dealers = [];

    const classes = {
        popup: `ins-popup-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        cityText: `ins-city-text-${ variationId }`,
        adText: `ins-ad-text-${ variationId }`,
        required: `ins-required-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        vehicleText: `ins-vehicle-text-${ variationId }`,
        dealerText: `ins-dealer-text-${ variationId }`,
        kvkkText: `ins-kvkk-text-${ variationId }`,
        inputRow: `ins-input-row-${ variationId }`,
        surnameText: `ins-surname-text-${ variationId }`,
        dealerTitle: `ins-dealer-title-${ variationId }`,
        emailText: `ins-email-text-${ variationId }`,
        nameInput: `ins-name-input-${ variationId }`,
        phoneInput: `ins-phone-input-${ variationId }`,
        emailInput: `ins-email-input-${ variationId }`,
        inputError: `ins-input-error-${ variationId }`,
        popupTitle: `ins-popup-title-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        modelTitle: `ins-model-title-${ variationId }`,
        customCity: `ins-custom-city-${ variationId }`,
        popupInput: `ins-popup-input-${ variationId }`,
        popupError: `ins-popup-error-${ variationId }`,
        radioButton: `ins-radio-button-${ variationId }`,
        formatError: `ins-format-error-${ variationId }`,
        customError: `ins-custom-error-${ variationId }`,
        vehicleWrapper: `ins-vehicle-wrapper-${ variationId }`,
        dealerWrapper: `ins-dealer-wrapper-${ variationId }`,
        customModel: `ins-custom-model-${ variationId }`,
        customInput: `ins-custom-input-${ variationId }`,
        popupCloseBtn: `ins-popup-close-${ variationId }`,
        timeOutText: `ins-time-out-text-${ variationId }`,
        customDealer: `ins-custom-dealer-${ variationId }`,
        kvkkCheckbox: `ins-kvkk-checkbox-${ variationId }`,
        submitButton: `ins-submit-button-${ variationId }`,
        customSelect: `ins-custom-select-${ variationId }`,
        popupOverlay: `ins-popup-overlay-${ variationId }`,
        surnameInput: `ins-surname-input-${ variationId }`,
        countdownText: `ins-countdown-text-${ variationId }`,
        popupConfirmBtn: `ins-popup-confirm-${ variationId }`,
        popupCountdown: `ins-popup-countdown-${ variationId }`,
        electronicComm: `ins-electronic-comm-${ variationId }`,
        popupCloseIcon: `ins-popup-close-icon-${ variationId }`,
        mobilePhoneText: `ins-mobile-phone-text-${ variationId }`,
        sendAgainButton: `ins-send-again-button-${ variationId }`,
        meetingReasons: `ins-meeting-reasons-${ variationId }`,
        popupPhoneNumber: `ins-popup-phone-number-${ variationId }`,
        popupTextWrapper: `ins-popup-text-wrapper-${ variationId }`,
        customSelectArrow: `ins-custom-select-arrow-${ variationId }`,
        popupInputWrapper: `ins-popup-input-wrapper-${ variationId }`,
        popupCountdownTime: `ins-popup-countdown-time-${ variationId }`,
        meetingRequestTitle: `ins-meeting-request-title-${ variationId }`,
        timeOutTextWrapper: `ins-time-out-text-wrapper-${ variationId }`,
        customSelectWrapper: `ins-custom-select-wrapper-${ variationId }`,
        popupConfirmBtnText: `ins-popup-confirm-btn-text-${ variationId }`,
        meetingRequestWrapper: `ins-meeting-request-wrapper-${ variationId }`,
        personalInfoTitle: `ins-personal-info-title-${ variationId }`,
        personalInfoWrapper: `ins-personal-info-wrapper-${ variationId }`,
        personalInfoInputWrapper: `ins-personal-info-input-wrapper-${ variationId }`,
        electronicCommCheckbox: `ins-electronic-comm-checkbox-${ variationId }`,
        kvkkOverlay: `ins-kvkk-popup-overlay-${ variationId }`,
        electronicOverlay: `ins-electronic-popup-overlay-${ variationId }`,
        electronicClose: `ins-electronic-popup-close-${ variationId }`,
        kvkkClose: `ins-kvkk-popup-close-${ variationId }`,
        customInputError: `ins-custom-input-error-${ variationId }`,
        radioItem: `ins-radio-item-${ variationId }`,
        radioText: `ins-radio-text-${ variationId }`,
        customFlex: `ins-custom-flex-${ variationId }`,
        open: `ins-custom-open-${ variationId }`,
        kvkkspan: `ins-kvkk-span-${ variationId }`
    };

    const config = {
        getDealersUrl: 'https://htrapi.algasolutions.com/Forms/GetDealers',
        getModelsUrl: 'https://www.honda.com.tr/api/car-main/models',
        sendFormUrl: 'https://www.honda.com.tr/api/form/sendForm',
        redirectUrl: 'https://www.honda.com.tr/otomobil/yeni-bir-honda/satis-danismani-ile-gorus/tesekkurler',
        checkSmsUrl: 'https://www.honda.com.tr/api/form/checkSms',
        sendSmsUrl: 'https://www.honda.com.tr/api/form/sendSms',
        errorOccurredText: 'Bir hata oluştu. Lütfen tekrar deneyiniz.',
        verificationCodeErrorText: 'Doğrulama kodu hatalı. Lütfen tekrar deneyiniz.',
        modelTitle: 'İlgilendiğiniz model',
        vehicleText: 'Araç seçiniz',
        dealerTitle: 'Bayi',
        cityText: 'İl',
        dealerText: 'Bayi',
        meetingReasons: ['Teşekkür', 'Öneri', 'Bilgi', 'Şikayet'],
        personalInfoTitle: 'Kişisel bilgiler',
        meetingRequestTitle: 'Görüşme talebi',
        adText: 'Ad',
        surnameText: 'Soyad',
        mobilePhoneText: 'Cep Telefonu',
        emailText: 'E-posta adresi',
        kvkkText: ' metnini okudum.',
        commercialCommText1: 'Honda ve yetkili bayilerinden kampanyalarla ilgili ',
        commercialCommText2: ' (SMS, E-mail, Çağrı, MMS) almak istiyorum.',
        cities: [
            { value: '341', text: 'İSTANBUL - AVRUPA' },
            { value: '340', text: 'İSTANBUL - ANADOLU' },
            { value: '01', text: 'ADANA' },
            { value: '06', text: 'ANKARA' },
            { value: '07', text: 'ANTALYA' },
            { value: '09', text: 'AYDIN' },
            { value: '16', text: 'BURSA' },
            { value: '19', text: 'ÇORUM' },
            { value: '20', text: 'DENİZLİ' },
            { value: '21', text: 'DİYARBAKIR' },
            { value: '23', text: 'ELAZIĞ' },
            { value: '25', text: 'ERZURUM' },
            { value: '26', text: 'ESKİŞEHİR' },
            { value: '27', text: 'GAZİANTEP' },
            { value: '31', text: 'HATAY' },
            { value: '33', text: 'MERSİN' },
            { value: '35', text: 'İZMİR' },
            { value: '38', text: 'KAYSERİ' },
            { value: '41', text: 'KOCAELİ' },
            { value: '42', text: 'KONYA' },
            { value: '44', text: 'MALATYA' },
            { value: '46', text: 'KAHRAMANMARAŞ' },
            { value: '52', text: 'ORDU' },
            { value: '54', text: 'SAKARYA' },
            { value: '55', text: 'SAMSUN' },
            { value: '58', text: 'SİVAS' },
            { value: '59', text: 'TEKİRDAĞ' },
            { value: '61', text: 'TRABZON' },
            { value: '63', text: 'ŞANLIURFA' },
            { value: '65', text: 'VAN' },
            { value: '67', text: 'ZONGULDAK' }
        ],
        selectModel: 'Model seçiniz',
        selectDealer: 'Bayi seçiniz',
        selectCity: 'İl seçiniz',
        makeSelection: 'Seçim yapınız',
        cityErrorText: 'Lütfen il seçiniz.',
        nameErrorText: 'Lütfen adınızı giriniz.',
        surnameErrorText: 'Lütfen soyadınızı giriniz.',
        phoneErrorText: 'Lütfen telefon numaranızı giriniz.',
        emailErrorText: 'Lütfen e-posta adresinizi giriniz.',
        popupTitle: 'Numaranızı doğrulayın',
        verificationCode: 'Doğrulama Kodu',
        verificationCodePlaceholder: 'Doğrulama kodunu girin',
        smsCodeRequired: 'Lütfen  numarasına gönderilen SMS kodunu girin ve numaranızı doğrulayın.',
        close: 'Kapatın x',
        confirm: 'Onayla >',
        formatErrorText: 'Lütfen uygun formatta giriniz.',
        namePlaceholder: 'Adınız',
        surnamePlaceholder: 'Soyadınız',
        phonePlaceholder: '(5XX) XXX XX XX',
        emailPlaceholder: 'E-posta adresiniz',
        siteKey: '6Ld25QAqAAAAAMZ-f0izu6JRe0BorhuEPt9zAUzX',
        secondsText: 'saniye içinde kodu girmeniz gerekmektedir',
        closeText: 'X'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: '.form_inputs',
        formNavigation: '.form_nav',
        commercialCommId: '#commercialComm',
    });

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.getModels();
                self.getDealers();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();

                if (Insider.__external.buildKvkkPopupOpt194453(variationId)) {
                    Insider.__external.buildKvkkPopupOpt194453(variationId);
                }
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper, popupOverlay, hide } = selectors;

        Insider.dom(hide).removeClass(classes.hide);
        Insider.dom(`${ style }, ${ wrapper }, ${ popupOverlay }`).remove();

        self.resetPopup();
    };

    self.resetPopup = () => {
        Insider.dom(selectors.popupOverlay).remove();

        clearInterval(Insider.__external.countdownInterval);
    };

    self.getModels = () => {
        Insider.request.get({
            url: config.getModelsUrl,
            referrerPolicy: 'strict-origin-when-cross-origin',
            parse: true,
            success(response) {
                if (response?.success) {
                    const $modelSelect = Insider.dom(selectors.customModel);

                    response.success.forEach((model) => {
                        Insider.dom(`<option value="${ model.dms_code }">${ model.name }</option>`)
                            .appendTo($modelSelect);
                    });
                }
            },
            error(error) {
                Insider.logger.log(`Error loading models variationId = ${ variationId }: ${ error }`);
            }
        });
    };

    self.getDealers = () => {
        Insider.request.get({
            url: config.getDealersUrl,
            referrerPolicy: 'strict-origin-when-cross-origin',
            parse: true,
            success(response) {
                if (response) {
                    dealers = response.reduce((groupedDealers, currentDealer) => {
                        const dealerType = 'OTO';

                        if (currentDealer.DealerType === dealerType) {
                            const provinceCode = currentDealer.ProvinceCode;
                            const dealerCode = currentDealer.Code;
                            const istanbulEuropeCode = '341';
                            const istanbulAnatoliaCode = '340';

                            if (provinceCode === '34') {
                                if (dealerCode.startsWith(istanbulAnatoliaCode)) {
                                    if (!groupedDealers[istanbulAnatoliaCode]) {
                                        groupedDealers[istanbulAnatoliaCode] = [];
                                    }

                                    groupedDealers[istanbulAnatoliaCode].push(currentDealer);
                                } else if (dealerCode.startsWith(istanbulEuropeCode)) {
                                    if (!groupedDealers[istanbulEuropeCode]) {
                                        groupedDealers[istanbulEuropeCode] = [];
                                    }

                                    groupedDealers[istanbulEuropeCode].push(currentDealer);
                                }
                            } else {
                                if (!groupedDealers[provinceCode]) {
                                    groupedDealers[provinceCode] = [];
                                }

                                groupedDealers[provinceCode].push(currentDealer);
                            }
                        }

                        return groupedDealers;
                    }, {});
                }
            },
            error(error) {
                Insider.logger.log(`Error loading dealers variationId = ${ variationId }: ${ error }`);
            }
        });
    };

    self.buildCSS = () => {
        const { modelTitle, dealerTitle, personalInfoTitle, meetingRequestTitle, dealerWrapper, vehicleWrapper,
            cityText, meetingReasons: meetingReasonsClass, meetingRequestWrapper, hide, personalInfoInputWrapper,
            customSelectWrapper, customSelect, customSelectArrow, kvkkCheckbox, submitButton, customInput, inputRow,
            wrapper, radioButton, customError, inputError, formatError, personalInfoWrapper, kvkkText,
            electronicCommCheckbox, popupOverlay, popup, popupInput, popupCloseBtn, popupConfirmBtn, popupInputWrapper,
            popupError, popupTextWrapper, popupPhoneNumber, popupCountdown, popupTitle, popupCountdownTime,
            popupConfirmBtnText, popupCloseIcon, timeOutTextWrapper, timeOutText, sendAgainButton,
            customInputError, radioItem, radioText, customFlex, open, kvkkspan } = selectors;

        const customStyle =
        `${ modelTitle }, ${ dealerTitle }, ${ personalInfoTitle }, ${ meetingRequestTitle } {
            font-family: Montserrat-SemiBold;
            font-size: 20px;
            line-height: 24px;
            margin-bottom: 25px;
        }
        ${ customError }, ${ formatError }, ${ popupError } {
            color: #e22028;
            font-size: 12px;
        }
        ${ inputError }, ${ customInputError } input[type="checkbox"] {
            border: 2px solid #e22028 !important;
        }
        ${ customInputError }, ${ customInputError } span {
            color: #ff0000 !important;
        }
        ${ kvkkCheckbox }.error input[type="checkbox"], ${ kvkkCheckbox }.error label, 
        ${ kvkkCheckbox }.error label span {
            color: #e22028;
        }
        ${ kvkkCheckbox } div${ kvkkText } {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ meetingReasonsClass } ${ radioItem } input[type="radio"]:checked + label ${ radioButton } {
            border-color: #FF0000;
            box-shadow: 0 0 1px 3px #e2202833;
        }
        ${ meetingReasonsClass } ${ radioItem } input[type="radio"]:checked + label ${ radioButton }::after {
            content: '✓';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: #FF0000;
            font-size: 12px;
            font-weight: bold;
        }
        ${ submitButton }, ${ popupConfirmBtn } {
            background-color: #e22028;
            color: #FFFFFF;
            border-radius: 8px;
            cursor: pointer;
        }
        ${ submitButton }:hover {
            background-color: #da0000;
        }
        ${ customSelect }[disabled="true"] {
            background: #e5e5e5 !important;
        }
        ${ popupCloseBtn } {
            background: #CCCCCC;
            color: #000;
            margin-right: 8px;
        }
        ${ popupCloseIcon } {
            background: #dbdbdb;
            color: #ffffff;
        }
        ${ popupCloseIcon }:hover {
            color: #000;
        }
        ${ popupCountdown } {
            border: 1px solid #FFEDAE;
            background: #fffbde;
        }
        ${ sendAgainButton } {
            background: #ffedae;
        }
        ${ vehicleWrapper }, ${ dealerWrapper }, ${ meetingRequestWrapper } {
            border-bottom: 1px solid #CCCCCC;
        }
        ${ meetingReasonsClass } ${ radioItem } label, ${ meetingReasonsClass } ${ radioButton },
        ${ customInput }, ${ popupInput } {
            border: 1px solid #CCCCCC;
        }
        ${ customInput }:focus, ${ popupInput }:focus {
            outline: none;
            border-color: #000;
        }
        ${ customSelectArrow }::before {
            border: solid #333;
        }
        ${ kvkkCheckbox } input[type="checkbox"] {
            border: 2px solid #000000;
        }
        ${ kvkkCheckbox } input[type="checkbox"]:checked::after {
            color: #000000;
        }
        ${ kvkkCheckbox } label span {
            color: #000000;
        }
        ${ personalInfoWrapper } {
            padding-top: 25px;
        }
        ${ popupTitle } {
            font-size: 24px;
            line-height: 29px;
            letter-spacing: -.7px;
            font-family: Montserrat-SemiBold;
            margin-bottom: 30px;
        }
        ${ popupPhoneNumber } {
            font-family: Montserrat-Bold;
            font-size: 14px;
        }
        ${ wrapper } {
            max-width: 600px;
            margin: 0 auto;
        }
        ${ kvkkText } span {
            padding-left: 10px;
        }
        ${ electronicCommCheckbox } span, ${ kvkkspan } {
            cursor: pointer;
            font-family: Montserrat-Bold;
            text-decoration: underline;
            text-underline-position: under;
            font-size: 14px;
            padding-right: 5px;
        }
        ${ vehicleWrapper } {
            padding-bottom: 32px;
        }
        ${ dealerWrapper } {
            padding: 32px 0;
        }
        ${ meetingRequestWrapper } {
            padding: 32px 0 8px 0 !important;
        }
        ${ cityText } {
            margin-bottom: 32px;
        }
        ${ hide } {
            display: none !important;
        }
        ${ customSelectWrapper } {
            position: relative;
            display: inline-block;
            width: 100%;
        }
        ${ customSelect } {
            width: 100%;
            appearance: none;
            -webkit-appearance: none;
            -moz-appearance: none;
            padding-right: 30px;
            background: transparent;
        }
        ${ customSelectArrow } {
            position: absolute;
            left: 95%;
            top: 15px;
            pointer-events: none;
            width: 16px;
            height: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ customSelectArrow }::before {
            content: '';
            border-width: 0 2px 2px 0;
            display: inline-block;
            padding: 4px;
            transform: rotate(45deg);
            transition: transform 0.2s;
        }
        ${ customSelect }.${ open } ~ ${ customSelectArrow }::before {
            transform: rotate(-135deg);
        }
        ${ meetingReasonsClass } {
            display: flex;
            gap: 16px;
            margin-bottom: 32px;
        }
        ${ meetingReasonsClass } ${ radioItem } {
            flex: 1;
            position: relative;
        }
        ${ meetingReasonsClass } ${ radioItem } input[type="radio"] {
            display: none;
        }
        ${ meetingReasonsClass } ${ radioItem } label {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 16px;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s ease;
            height: 49px;
        }
        ${ meetingReasonsClass } ${ radioButton } {
            width: 25px;
            height: 25px;
            border-radius: 50%;
            display: inline-block;
            position: relative;
            transition: all 0.3s ease;
        }
        ${ popupCountdownTime } {
            font-size: 14px;
            line-height: 1.4;
            font-family: 'Montserrat-Bold';
        }
        ${ meetingReasonsClass } ${ radioText } {
            font-size: 14px;
            margin-right: 10px;
        }
        ${ personalInfoInputWrapper } {
            display: flex;
            flex-direction: column;
        }
        ${ popupConfirmBtnText }::after {
            content: "";
            display: block;
            position: absolute;
            box-sizing: border-box;
            width: 8px;
            height: 8px;
            border-bottom: 2px solid;
            border-right: 2px solid;
            transform: rotate(45deg);
            right: 3px;
            top: 3px;
        }
        ${ inputRow } {
            display: flex;
            gap: 16px;
            margin-bottom: 16px;
        }
        ${ inputRow } > div {
            flex: 1;
        }
        ${ customInput } {
            width: 100%;
            padding: 12px;
            border-radius: 4px;
            margin-top: 8px;
        }
        ${ kvkkCheckbox } {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            margin-top: 16px;
            align-items: center;
        }
        ${ kvkkCheckbox } input[type="checkbox"] {
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            width: 24px;
            height: 24px;
            border-radius: 4px;
            margin-top: 4px;
            cursor: pointer;
            position: relative;
            background-color: #FFFFFF;
            min-width: 24px;
        }
        ${ kvkkCheckbox } input[type="checkbox"]:checked {
            background-color: #FFFFFF;
        }
        ${ kvkkCheckbox } input[type="checkbox"]:checked::after {
            content: '✓';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 16px;
            font-weight: bold;
        }
        ${ kvkkCheckbox } label {
            font-size: 14px;
            line-height: 1.4;
        }
        ${ kvkkCheckbox } label span {
            cursor: pointer;
            font-weight: bold;
            font-family: Montserrat-Bold;
            text-decoration: underline;
            text-underline-position: under;
        }
        ${ submitButton } {
            max-width: 300px;
            padding: 16px;
            border: none;
            border-radius: 4px;
            font-size: 14px;
            font-weight: bold;
            font-family: arial;
            transition: background-color 0.3s ease;
            align-items: center;
            justify-content: center;
            display: flex;
            margin: 15px auto;
        }
        ${ popupOverlay } {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        }
        ${ popup } {
            background: white;
            padding: 24px;
            border-radius: 8px;
            width: 100%;
            max-width: 480px;
            position: relative;
            overflow: auto;
        }
        ${ popupCloseIcon } {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            position: absolute;
            top: 16px;
            right: 16px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
        }
        ${ popupInputWrapper } {
            margin-bottom: 24px;
        }
        ${ popupInputWrapper } label {
            display: block;
            margin-bottom: 8px;
            font-size: 14px;
        }
        ${ popupInput } {
            width: 100%;
            padding: 12px;
            border-radius: 4px;
            font-size: 14px;
        }
        ${ popupCloseBtn }, ${ popupConfirmBtn } {
            padding: 12px 24px;
            border-radius: 4px;
            font-size: 14px;
            cursor: pointer;
            border: none;
            width: 100%;
        }
        ${ popupConfirmBtn } {
            padding: 12px 14px;
            position: initial;
        }
        ${ popupTextWrapper } {
            margin-bottom: 16px;
            font-size: 14px;
            line-height: 1.4;
        }
        ${ popupPhoneNumber } {
            font-weight: bold;
        }
        ${ popupCountdown } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 25px;
        }
        ${ timeOutTextWrapper } {
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
            width: 100%;
        }
        ${ timeOutText } {
            font-size: 14px;
            line-height: 1.4;
            font-family: 'Montserrat-Bold';
        }
        ${ sendAgainButton } {
            padding: 4px 8px;
            border-radius: 30px;
            display: flex;
            align-items: center;
            cursor: pointer;
            width: 32px;
            font-size: 14px;
            height: 24px;
            justify-content: center;
        }
        @media (max-width: 1200px) {
            ${ popupOverlay } {
                width: 100% !important;
            }
            ${ popup } {
                max-width: unset !important;
                height: 100% !important;
            }
            ${ meetingReasonsClass } {
                flex-direction: column !important;
            }
            ${ meetingReasonsClass } ${ radioItem } label {
                border-radius: 8px !important;
            }
            ${ customSelectArrow } {
                left: 90% !important;
            }
            ${ modelTitle }, ${ dealerTitle }, ${ personalInfoTitle }, ${ meetingRequestTitle } {
                font-size: 16px;
            }
            [for="commercialComm"]  {
                text-decoration: none !important;
                font-size: 14px !important;
                -webkit-text-size-adjust: none !important;
            }
        }
        ${ customFlex } {
            display: flex;
            justify-content: flex-end;
        }
        ${ customInputError } input[type="checkbox"]:checked {
            border-color: #ff0000 !important;
        }
        [for="commercialComm"]  {
            font-family: 'Montserrat-Regular' !important;
            text-decoration: none !important;
            
        }
        -webkit-text-size-adjust: 100% !important;

        @media screen and (orientation: landscape) {
            -webkit-text-size-adjust: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, goal, modelTitle: modelTitleClass, vehicleText: vehicleTextClass, dealerText: dealerTextClass,
            dealerTitle: dealerTitleClass, cityText: cityTextClass, meetingReasons: meetingReasonsClass,
            personalInfoTitle: personalInfoTitleClass, meetingRequestTitle: meetingRequestTitleClass,
            adText: adTextClass, surnameText: surnameTextClass, mobilePhoneText: mobilePhoneTextClass,
            emailText: emailTextClass, vehicleWrapper, dealerWrapper, meetingRequestWrapper, personalInfoWrapper,
            personalInfoInputWrapper, kvkkCheckbox, submitButton, customSelectWrapper, customSelect,
            customSelectArrow, customModel, customCity, customDealer, inputRow, customInput, hide, radioButton,
            customError, required, nameInput, surnameInput, phoneInput, emailInput, electronicCommCheckbox,
            radioItem, radioText, kvkkText: kvkkTextClass, kvkkspan, electronicComm } = classes;

        const { modelTitle, vehicleText, dealerText, dealerTitle, cityText, meetingReasons,
            personalInfoTitle, meetingRequestTitle, adText, surnameText, mobilePhoneText,
            emailText, kvkkText, commercialCommText1, commercialCommText2, cities, selectModel, selectDealer,
            selectCity, makeSelection, cityErrorText, nameErrorText, surnameErrorText,
            phoneErrorText, emailErrorText, namePlaceholder, surnamePlaceholder,
            phonePlaceholder, emailPlaceholder } = config;

        const { formNavigation, appendTo } = selectors;

        const outerHtml = `<div class="${ wrapper } ${ goal }">
			<div class="${ vehicleWrapper }">
				<div class="${ modelTitleClass }">${ modelTitle }</div>
				<div class="${ vehicleTextClass }">
					<label >${ vehicleText }</label>
					<div class="${ customSelectWrapper }">
						<select class="${ customSelect } ${ customModel } ${ required }">
							<option disabled selected value="0">${ selectModel }</option>
						</select>
                        <span class="${ customError } ${ hide }">${ makeSelection }</span>
						<span class="${ customSelectArrow }"></span>
					</div>
				</div>
			</div>
			<div class="${ dealerWrapper }">
				<div class="${ dealerTitleClass }">${ dealerTitle }</div>
				<div class="${ cityTextClass }">
					<label >${ cityText }</label>
					<div class="${ customSelectWrapper }">
						<select class="${ customSelect } ${ customCity } ${ required }">
                            <option disabled selected value="0">${ selectCity }</option>
                            ${ cities.map(({ value, text }) => `<option value="${ value }"> ${ text }</option>`).join('') }
						</select>
                        <span class="${ customError } ${ hide }">${ cityErrorText }</span>
						<span class="${ customSelectArrow }"></span>
					</div>
				</div>
				<div class="${ dealerTextClass }">
					<div class="${ dealerTextClass }">
						<label >${ dealerText }</label>
						<div class="${ customSelectWrapper }">
							<select class="${ customSelect } ${ customDealer } ${ required }" disabled="true">
								<option value="0" disabled="disabled" selected="selected">${ selectDealer }</option>
							</select>
                            <span class="${ customError } ${ hide }">${ makeSelection }</span>
							<span class="${ customSelectArrow }"></span>
						</div>
					</div>
				</div>
            </div>
            <div class="${ meetingRequestWrapper }">
                <div class="${ meetingRequestTitleClass }">${ meetingRequestTitle }</div>
                <div class="${ meetingReasonsClass }">
                    ${ meetingReasons.map((reason, index) => `
                        <div class="${ radioItem }">
                            <input type="radio" id="reason${ index }" name="meetingReason" value="${ reason }">
                            <label for="reason${ index }">
                                <span class="${ radioText }">${ reason }</span>
                                <span class="${ radioButton }"></span>
                            </label>
                        </div>
                    `).join('') }
                </div>
            </div>
            <div class="${ personalInfoWrapper }">
                <div class="${ personalInfoTitleClass }">${ personalInfoTitle }</div>
                <div class="${ personalInfoInputWrapper }">
                    <div class="${ inputRow }">
                        <div class="${ adTextClass }">
                            <label>${ adText }</label>
                            <input type="text" placeholder="${ namePlaceholder }" 
                                   class="${ customInput } ${ required } ${ nameInput }">
                            <span class="${ customError } ${ hide }">${ nameErrorText }</span>
                        </div>
                        <div class="${ surnameTextClass }">
                            <label>${ surnameText }</label>
                            <input type="text" class="${ customInput } ${ required } ${ surnameInput }" 
                                   placeholder="${ surnamePlaceholder }">
                            <span class="${ customError } ${ hide }">${ surnameErrorText }</span>
                        </div>
                    </div>
                    <div class="${ inputRow }">
                        <div class="${ mobilePhoneTextClass }">
                            <label>${ mobilePhoneText }</label>
                            <input type="text" class="${ customInput } ${ required } ${ phoneInput }" 
                                   name="phone" placeholder="${ phonePlaceholder }" maxlength="15">
                            <span class="${ customError } ${ hide }">${ phoneErrorText }</span>
                        </div>
                        <div class="${ emailTextClass }">
                            <label>${ emailText }</label>
                            <input type="text" class="${ customInput } ${ required } ${ emailInput }" 
                                   name="email" placeholder="${ emailPlaceholder }">
                            <span class="${ customError } ${ hide }">${ emailErrorText }</span>
                        </div>
                    </div>
                    <div class="${ kvkkCheckbox } required">
                        <div class="${ kvkkTextClass }">
                            <input type="checkbox" id="kvkk" name="kvkk">
                            <span class="${ kvkkspan }">KVKK aydınlatma </span><label for="kvkk">${ kvkkText }</label>
                        </div>
                    </div>
                    <div class="${ kvkkCheckbox } ${ electronicCommCheckbox }">
                        <input type="checkbox" id="commercialComm" name="commercialComm">
                        <div>
                            <span for="commercialComm">${ commercialCommText1 }</span>
                            <span class="${ electronicComm }">elektronik ticari ileti</span>
                            <span for="commercialComm">${ commercialCommText2 }</span>
                        </div>
                    </div>
                </div>
            </div>
            <a href="javascript:void(0)" class="${ submitButton }">Gönder</a>
        </div>`;

        Insider.dom(appendTo).addClass(hide).before(outerHtml);
        Insider.dom(formNavigation).addClass(hide);
    };

    self.setEvents = () => {
        const { customSelect, customCity, customDealer, submitButton, inputError, phoneInput, popupCloseBtn,
            popupCloseIcon, popupConfirmBtn, sendAgainButton, kvkkspan, electronicComm, kvkkOverlay,
            electronicOverlay, electronicClose, kvkkClose } = selectors;
        const { hide, kvkkClose: kvkkCloseClass, open, kvkkspan: kvkkTextClass } = classes;

        Insider.eventManager.once(`change.city:input:${ variationId }`, customCity, ({ currentTarget }) => {
            const provinceCode = Insider.dom(currentTarget).val();
            const $dealerSelect = Insider.dom(customDealer);

            $dealerSelect.html('').append('<option disabled selected value="0">Bayi seçiniz</option>');

            if (dealers[provinceCode]) {
                dealers[provinceCode].forEach(({ Code, Name }) => {
                    Insider.dom(`<option value="${ Code }">${ Name }</option>`)
                        .appendTo($dealerSelect);
                });
            }

            $dealerSelect.removeAttr('disabled');
        });

        Insider.eventManager.once(`blur.input:${ variationId }`, customSelect, ({ currentTarget }) => {
            Insider.dom(currentTarget).removeClass(open);
        });

        Insider.eventManager.once(`click.input:${ variationId }`, customSelect, ({ currentTarget }) => {
            Insider.dom(currentTarget).toggleClass(open);
        });

        Insider.eventManager.once(`click.submit:${ variationId }`, submitButton, async () => {
            if (self.checkValidations()) {
                self.sendSms(false);
            }
        });

        Insider.eventManager.once(`click.set:countdown:${ variationId }`, sendAgainButton, async () => {
            self.sendSms(false);
        });

        Insider.eventManager.once(`change.error:input:${ variationId }`, inputError, () => {
            self.checkValidations();
        });

        Insider.eventManager.once(`input.phone:${ variationId }`, phoneInput, ({ currentTarget }) => {
            const input = currentTarget;
            const rawValue = input.value.replace(/\D/g, '').substring(0, 10);
            const oldStart = input.selectionStart;
            const oldValue = input.value;

            const formatPhone = (num) => {
                if (!num) {
                    return '';
                }

                if (num.length <= 3) {
                    return `(${ num }`;
                } else if (num.length <= 6) {
                    return `(${ num.slice(0, 3) }) ${ num.slice(3) }`;
                } else if (num.length <= 8) {
                    return `(${ num.slice(0, 3) }) ${ num.slice(3, 6) } ${ num.slice(6) }`;
                }

                return `(${ num.slice(0, 3) }) ${ num.slice(3, 6) } ${ num.slice(6, 8) } ${ num.slice(8, 10) }`;
            };

            const formatted = formatPhone(rawValue);

            let newPos = oldStart;
            const countNonDigitBefore = (oldValue.slice(0, oldStart).match(/\D/g) || []).length;
            const digitIndex = oldStart - countNonDigitBefore;
            let digits = 0;
            let pos = 0;

            for (; digits < digitIndex && pos < formatted.length; pos++) {
                if (/\d/.test(formatted[pos])) {
                    digits++;
                }
            }

            newPos = pos;

            input.value = formatted;
            input.setSelectionRange(newPos, newPos);
        });

        Insider.eventManager.once(`keypress.phone:${ variationId }`, phoneInput, (event) => {
            if (!/[\d]/.test(event.key)) {
                event.preventDefault();
            }
        });

        Insider.eventManager.once(`click.popup:close:${ variationId }`, `${ popupCloseBtn }, ${ popupCloseIcon }`,
            () => {
                self.resetPopup();
            });

        Insider.eventManager.once(`click.send:sms:check:close:${ variationId }`, popupConfirmBtn, () => {
            self.checkSms();
        });

        Insider.eventManager.once(`click.kvkk:electronic:${ variationId }`, `${ kvkkspan }, ${ electronicComm }`,
            ({ currentTarget }) => {
                const $currentTarget = Insider.dom(currentTarget);

                if ($currentTarget.hasClass(kvkkTextClass) ) {
                    Insider.dom(kvkkOverlay).removeClass(hide);
                } else {
                    Insider.dom(electronicOverlay).removeClass(hide);
                }
            });

        Insider.eventManager.once(`click.close:partner:popup:${ variationId }`, `${ electronicClose }, ${ kvkkClose }`,
            ({ currentTarget }) => {
                if (Insider.dom(currentTarget).hasClass(kvkkCloseClass)) {
                    Insider.dom(kvkkOverlay).addClass(hide);
                } else {
                    Insider.dom(electronicOverlay).addClass(hide);
                }
            });
    };

    self.checkValidations = () => {
        const { customError, required, customInput, formatError, kvkkCheckbox,
            phoneInput } = selectors;
        const { inputError, formatError: formatErrorClass, hide, customInputError } = classes;
        const { formatErrorText } = config;
        let isValid = true;

        const $kvkkCheckbox = Insider.dom(`${ kvkkCheckbox }.required`);

        if (!$kvkkCheckbox.find('input[type="checkbox"]').is(':checked')) {
            isValid = false;
            $kvkkCheckbox.find('input[type="checkbox"]').addClass(inputError);
            $kvkkCheckbox.addClass(customInputError);
        } else {
            $kvkkCheckbox.find('input[type="checkbox"]').removeClass(inputError);
            $kvkkCheckbox.removeClass(customInputError);
        }

        const $requiredInputs = Insider.dom(required);

        $requiredInputs.accessNodes((input) => {
            const $input = Insider.dom(input);
            const value = $input.val().trim();

            if (!value) {
                isValid = false;
                $input.addClass(inputError);
                $input.parent().find(customError).removeClass(hide);
            } else {
                $input.removeClass(inputError);
                $input.parent().find(customError).addClass(hide);
            }
        });

        const $phoneInputs = Insider.dom(phoneInput);

        $phoneInputs.accessNodes((input) => {
            const $input = Insider.dom(input);
            const value = $input.val().replace(/\D/g, '').trim();
            const phoneRegex = /^[0-9]{10}$/;
            const formattedValue = $input.val().trim();
            const formatRegex = /^\(\d{3}\)\s\d{3}\s\d{2}\s\d{2}$/;

            if (value && (!phoneRegex.test(value) || !formatRegex.test(formattedValue))) {
                isValid = false;

                $input.addClass(inputError);
                Insider.dom(input).parent().find(formatError).remove();
                $input.after(`<span class="${ formatErrorClass }">${ formatErrorText }</span>`);
            } else {
                Insider.dom(input).parent().find(formatError).remove();
            }
        });

        const $emailInputs = Insider.dom(`${ customInput }[name="email"]`);

        $emailInputs.accessNodes((input) => {
            const $input = Insider.dom(input);
            const value = $input.val().trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (value && !emailRegex.test(value)) {
                isValid = false;
                $input.addClass(inputError);
                Insider.dom(input).parent().find(formatError).remove();

                $input.after(`<span class="${ formatErrorClass } ">${ formatErrorText }</span>`);
            } else {
                Insider.dom(input).parent().find(formatError).remove();
            }
        });

        const $requiredSelects = Insider.dom(`select${ required }`);

        $requiredSelects.accessNodes((select) => {
            const $select = Insider.dom(select);
            const value = $select.val();

            if (value === '0') {
                isValid = false;
                $select.addClass(inputError);
                $select.parent().find(customError).removeClass(hide);
            } else {
                $select.removeClass(inputError);
                $select.parent().find(customError).addClass(hide);
            }
        });

        return isValid;
    };

    self.getRecaptcha = () => new Promise((resolve, reject) => {
        if (typeof grecaptcha === 'undefined') {
            reject(new Error('reCAPTCHA not loaded'));

            return;
        }

        grecaptcha.ready(() => {
            grecaptcha.execute(config.siteKey, { action: 'submit' })
                .then((token) => {
                    if (token) {
                        resolve(token);
                    } else {
                        reject(new Error(`No token received variationId: ${ variationId }`));
                    }
                })
                .catch((error) => {
                    reject(error);
                });
        });
    });

    self.sendSms = async (isSmsPopUpOpen) => {
        const recaptchaCode = await self.getRecaptcha();

        if (!recaptchaCode) {
            Insider.logger.log(`reCAPTCHA token not received variationId: ${ variationId }`);

            return;
        }

        const response = await new Promise((resolve, reject) => {
            const requestData = {
                phone_number: Insider.dom(`${ selectors.phoneInput }`).val().replace(/[()\s-]/g, ''),
                recaptcha_code: recaptchaCode
            };

            Insider.request.post({
                url: config.sendSmsUrl,
                referrerPolicy: 'strict-origin-when-cross-origin',
                parse: true,
                data: requestData,
                success(result) {
                    if (result?.success) {
                        if (!isSmsPopUpOpen) {
                            self.smsPopup();
                        } else {
                            self.setCountdown();
                        }
                    }
                },
                error(error) {
                    Insider.logger.log(`SMS sending failed variationId: ${ variationId }`, error);

                    reject(error);
                }
            });
        });

        return response;
    };

    self.smsPopup = () => {
        const { popupOverlay, popup, popupInputWrapper, popupInput, popupCloseBtn, popupConfirmBtn, popupError,
            popupTitle, popupTextWrapper, popupPhoneNumber, popupCountdown, hide, popupCloseIcon, countdownText,
            timeOutTextWrapper, timeOutText, sendAgainButton, goal, customFlex, popupCountdownTime } = classes;

        const { popupTitle: popupTitleConfig, verificationCode, verificationCodePlaceholder, verificationCodeErrorText,
            smsCodeRequired, close, confirm, closeText, secondsText } = config;
        const popupHTML = `
            <div class="${ popupOverlay } ${ goal }">
                <div class="${ popup }">
                    <div class="${ popupCloseIcon }">${ closeText }</div>
                    <div class="${ popupTitle }"> ${ popupTitleConfig } </div>
                    <div class="${ popupInputWrapper }">
                        <label>${ verificationCode }</label>
                        <input type="text" class="${ popupInput }" 
                               placeholder="${ verificationCodePlaceholder }" maxlength="6">
                        <span class="${ popupError } ${ hide }">${ verificationCodeErrorText }</span>
                    </div>
                    <div class="${ popupTextWrapper }">
                        <p>Lütfen 
                        <span class="${ popupPhoneNumber }">${ Insider.dom(`${ selectors.phoneInput }`).val() }</span>
                         ${ smsCodeRequired }</p>
                    </div>
                    <div class="${ popupCountdown }">
                        <span class="${ countdownText }"> <span class="${ popupCountdownTime }">2:00</span> ${ secondsText })</span>
                        <div class="${ timeOutTextWrapper } ${ hide }">
                            <div class="${ timeOutText } ">Kodu tekrar gönder</div>
                            <div class="${ sendAgainButton }">></div>
                        </div>
                    </div>
                    <div class="${ customFlex }">
                        <button class="${ popupCloseBtn }">${ close }</button>
                        <button class="${ popupConfirmBtn }">${ confirm }</button>
                    </div>
                </div>
            </div>
        `;

        Insider.dom('body').append(popupHTML);

        self.setCountdown();
    };

    self.setCountdown = () => {
        const { popupCountdownTime, hide } = classes;
        const { countdownText: countdownTextSelector, timeOutTextWrapper, popupConfirmBtn } = selectors;
        const $countdownText = Insider.dom(countdownTextSelector);
        let timeLeft = 120;

        Insider.__external.countdownInterval = setInterval(() => {
            timeLeft--;
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            const countdownText = `${ minutes }:${ seconds.toString().padStart(2, '0') }`;

            $countdownText.html(`<span class="${ popupCountdownTime }">${ countdownText }</span> ${ config.secondsText }`);

            if (timeLeft <= 0) {
                clearInterval(Insider.__external.countdownInterval);
                Insider.dom(popupConfirmBtn).prop('disabled', true).css('opacity', '0.5');
                $countdownText.addClass(hide);
                Insider.dom(timeOutTextWrapper).removeClass(hide);
            }
        }, 1000);
    };

    self.checkSms = () => {
        const { popupInput, popupError, phoneInput } = selectors;
        const { hide } = classes;
        const { checkSmsUrl, verificationCodeErrorText, errorOccurredText } = config;
        const smsCode = Insider.dom(popupInput).val();
        const phoneNumber = Insider.dom(phoneInput).val().replace(/[()\s-]/g, '');

        if (!smsCode) {
            Insider.dom(popupError).removeClass(hide);

            return;
        }

        Insider.dom(popupError).addClass(hide);

        Insider.request.post({
            url: checkSmsUrl,
            referrerPolicy: 'strict-origin-when-cross-origin',
            parse: true,
            data: {
                sms_code: smsCode,
                phone_number: phoneNumber
            },
            success(response) {
                if (response?.success) {
                    self.sendForm(response?.success);
                } else {
                    Insider.dom(popupError).text(verificationCodeErrorText).removeClass(hide);
                }
            },
            error(error) {
                Insider.logger.log(`Error checking SMS code: ${ error } variationId: ${ variationId }`);

                Insider.dom(popupError).text(errorOccurredText).removeClass(hide);
            }
        });
    };

    self.sendForm = async (token) => {
        const { customDealer, nameInput, surnameInput, emailInput, customModel, meetingReasons, phoneInput,
            commercialCommId } = selectors;

        const recaptchaCode = await self.getRecaptcha();
        const formattedPhoneNumber = Insider.dom(phoneInput).val().replace(/[()\s-]/g, '');
        const formData = {
            form_data: {
                ClientId: self.getClientID(),
                HTax: await self.getHtax(),
                DealerCode: Insider.dom(customDealer).val(),
                FirstName: Insider.dom(nameInput).val(),
                LastName: Insider.dom(surnameInput).val(),
                PhoneNumber: `90${ formattedPhoneNumber }`,
                Email: Insider.dom(emailInput).val(),
                VehicleModel: Insider.dom(customModel).val(),
                ContactReason: Insider.dom(meetingReasons).find('input:checked').val(),
                PDPLApproved: true,
                ECLApproved: Insider.dom(commercialCommId).is(':checked'),
                DTAPApproved: false
            },
            token,
            phone_number: formattedPhoneNumber,
            ticketCode: recaptchaCode,
            formType: 'save-sales'
        };

        Insider.request.post({
            url: config.sendFormUrl,
            referrerPolicy: 'strict-origin-when-cross-origin',
            parse: true,
            data: formData,
            success(response) {
                if (response?.success) {
                    window.location.href = config.redirectUrl;
                } else {
                    Insider.logger.log(`Form submission failed variationId: ${ variationId }`, response);
                }
            },
            error(error) {
                Insider.logger.log(`Error submitting form variationId: ${ variationId }`, error);
            }
        });
    };

    self.getClientID = () => {
        const gaCookie = Insider.storage.cookie.get('_ga')?.toString()?.split('.');

        return gaCookie ? `${ gaCookie[2] }.${ gaCookie[3] }` : null;
    };

    self.getHtax = async () => {
        const queryParams = {
            'owner': 'Otomobil',
            'channel': 'Honda.com.tr',
            'lead-type': 'Sizi Arayalım',
            'campaign-type': 'None',
            'vehicle-model': 'HRV',
            'campaign-medium': '(none)',
            'campaign-source': 'insider',
            'campaign-objective': 'None'
        };

        const queryString = Object.entries(queryParams)
            .map(([key, value]) => `${ encodeURIComponent(key) }=${ encodeURIComponent(value) }`)
            .join('&');

        const url = `https://www.honda.com.tr/Xz7dACZ9177X/encode?${ queryString }`;

        return fetch(url, {
            method: 'GET',
            headers: {
                Accept: 'text/plain'
            }
        }).then((response) => response.text()).catch((error) => {
            Insider.logger.log(`HTAX request failed variationId: ${ variationId }`, error.message);
        });
    };

    return self.init();
})({});
/* OPT-194453 END */