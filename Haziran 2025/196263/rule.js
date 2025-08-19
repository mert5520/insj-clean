/* OPT-196263 START */
((self) => {
    'use strict';

    const builderId = 577;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const config = {
        images: [
            'https://web-image.useinsider.com/positivocasainteligente/defaultImageLibrary/Resized-Home_1920x720%20_Desktop%20%283%29-1749754310.jpeg',
            'https://web-image.useinsider.com/positivocasainteligente/defaultImageLibrary/Resized-Home_1920x720%20_Desktop%20%284%29-1749754266.jpeg',
            'https://web-image.useinsider.com/positivocasainteligente/defaultImageLibrary/PCI_home_desktop%20%281%29-1748343681.jpeg'
        ],
        autoSlideInterval: 10,
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        slider: `ins-slider-${ variationId }`,
        slide: `ins-slide-${ variationId }`,
        active: `ins-active-${ variationId }`,
        arrow: `ins-arrow-${ variationId }`,
        prevArrow: `ins-prev-arrow-${ variationId }`,
        nextArrow: `ins-next-arrow-${ variationId }`,
        dots: `ins-dots-${ variationId }`,
        dot: `ins-dot-${ variationId }`,
        dotActive: `ins-dot-active-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        targetElement: '.banner-home-desktop .slick-list .slick-track',
        partnerArrow: '.slick-arrow',
        partnerDot: '.slick-dots',
    });

    let currentSlide = 0;

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.hidePartnerElement();
                self.setEvents();
                self.startAutoSlide();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper, hide } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(hide).removeClass(classes.hide);

        clearInterval(Insider.__external.autoSlide196263);
    };

    self.buildCSS = () => {
        const { wrapper, slider, slide, arrow, prevArrow, nextArrow, dots, dot, dotActive, active } = selectors;

        const customStyle = `
        ${ wrapper } {
            position: relative;
            width: 100%;
            height: 600px;
            overflow: hidden;
            border-radius: 8px;
            margin-bottom: 20px;
        }

        @media (max-width: 1200px) {
            ${ wrapper } {
                height: 500px;
            }
        }
        ${ slider } {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
        }
        ${ slide } {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            transition: opacity 0.5s ease-in-out;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        ${ slide } img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        @media (max-width: 1200px) {
            ${ slide } img {
                object-fit: contain;
            }
        }
        ${ active } {
            opacity: 1;
        }
        ${ arrow } {
            position: absolute;
            top: 47%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.9);
            border: none;
            border-radius: 4px;
            height: 64px;
            width: 48px;   ;
            cursor: pointer;
            color: #009EE2;
            z-index: 10;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ arrow }:hover {
            background: rgba(255, 255, 255, 1);
            transform: translateY(-50%) scale(1.05);
        }
        ${ arrow } svg {
            width: 14.5px;
            height: 32px;
            fill: currentColor;
        }
        ${ prevArrow } {
            left: 15px;
        }
        ${ prevArrow } svg {
            transform: rotate(180deg);
        }
        ${ nextArrow } {
            right: 50px;
        }
        ${ dots } {
            position: absolute;
            bottom: 80px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 8px;
            z-index: 99999;
        }
        ${ dot } {
            background: rgba(255, 255, 255, 0.5);
            cursor: pointer;
            transition: all 0.3s ease;
            width: 35px;
            height: 5px;
            background: #bbb;
        }
        ${ dotActive } {
            background: #009EE2 !important;
            transform: scale(1.2);
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, slider, slide, arrow, prevArrow, nextArrow, dots, dot, goal } = classes;

        let slidesHTML = '';
        let dotsHTML = '';

        config.images.forEach((image, index) => {
            const isActive = index === 0 ? ` ${ classes.active }` : '';

            slidesHTML += `<div class="${ slide }${ isActive }">
                <img src="${ image }" alt="Slide ${ index + 1 }">
            </div>`;

            const isDotActive = index === 0 ? ` ${ classes.dotActive }` : '';

            dotsHTML += `<div class="${ dot }${ isDotActive }" data-slide="${ index }"></div>`;
        });

        const html = `
        <div class="${ wrapper } ${ goal }">
            <div class="${ slider }">
                ${ slidesHTML }
                <button class="${ arrow } ${ prevArrow }">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.5 32">
                        <path d="M1.2 0c0.3 0 0.7 0.2 0.9 0.4l12.2 14.7c0.4 0.5 0.4 1.3 0 1.8l-12.2 14.7c-0.4 0.5-1.1 0.6-1.6 0.2 
                        -0.5-0.4-0.6-1.1-0.2-1.6 0 0 0 0 0 0l11.7-14.1 -11.7-14.1c-0.4-0.5-0.3-1.2 0.1-1.6 0 0 0 0 0 0
                        C0.6 0.1 0.9 0 1.2 0z"></path>
                    </svg>
                </button>
                <button class="${ arrow } ${ nextArrow }">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.5 32">
                        <path d="M1.2 0c0.3 0 0.7 0.2 0.9 0.4l12.2 14.7c0.4 0.5 0.4 1.3 0 1.8l-12.2 14.7c-0.4 0.5-1.1 0.6-1.6 0.2 
                        -0.5-0.4-0.6-1.1-0.2-1.6 0 0 0 0 0 0l11.7-14.1 -11.7-14.1c-0.4-0.5-0.3-1.2 0.1-1.6 0 0 0 0 0 0
                        C0.6 0.1 0.9 0 1.2 0z"></path>
                    </svg>
                </button>
                <div class="${ dots }">
                    ${ dotsHTML }
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.targetElement).before(html);
    };

    self.hidePartnerElement = () => {
        const { targetElement, partnerArrow, partnerDot } = selectors;

        Insider.dom(`${ targetElement }, ${ partnerArrow }, ${ partnerDot }`).hide();
    };

    self.setEvents = () => {
        const { prevArrow, nextArrow, dot } = selectors;
        const { images } = config;

        Insider.eventManager.once(`click.slider:${ variationId }`,
            `${ prevArrow }, ${ nextArrow }, ${ dot }`, ({ currentTarget }) => {

                if (currentTarget.matches(prevArrow)) {
                    currentSlide = (currentSlide - 1 + images.length) % images.length;
                    self.updateSlide();
                } else if (currentTarget.matches(nextArrow)) {
                    self.nextSlide();
                } else if (currentTarget.matches(dot)) {
                    currentSlide = parseInt(Insider.dom(currentTarget).attr('data-slide'));
                    self.updateSlide();
                }
            });
    };

    self.nextSlide = () => {
        currentSlide = (currentSlide + 1) % config.images.length;
        self.updateSlide();
    };

    self.updateSlide = () => {
        const { slide, dot } = selectors;
        const { active, dotActive } = classes;

        Insider.dom(slide).removeClass(active);
        Insider.dom(`${ slide }:eq(${ currentSlide })`).addClass(active);

        Insider.dom(dot).removeClass(dotActive);
        Insider.dom(`${ dot }[data-slide="${ currentSlide }"]`).addClass(dotActive);
    };

    self.startAutoSlide = () => {
        Insider.__external.autoSlide196263 = setInterval(() => {
            self.nextSlide();
        }, config.autoSlideInterval * 1000);
    };

    return self.init();
})({});
/* OPT-196263 END */
