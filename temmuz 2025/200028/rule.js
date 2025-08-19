/* OPT-173193 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 31,
        mobile: 35,
        tablet: 36,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        slideElement: {
            title: 'Bestsellers',
            link: 'https://uk.varley.com/collections/bestsellers',
            image: {
                web: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1748011268/Insider/HP%20New%20users/HP%20new%20users%20-%2023%20May/bestsellers_carousel_1_qqxb6l.jpg',
                tablet: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1748011268/Insider/HP%20New%20users/HP%20new%20users%20-%2023%20May/bestsellers_carousel_1_qqxb6l.jpg',
                mobile: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1748011268/Insider/HP%20New%20users/HP%20new%20users%20-%2023%20May/bestsellers_carousel_1_qqxb6l.jpg'
            }[platform],
            carouselId: 'b0cc8194beca2c21b9eb0d696683af41',
            //'daac688475be538ee965c648b87ba187'
            slideIndex: 0, /* OPT-189731 */
        },
        components: {
        /* ZEN-210662 START */
            splitOne: {
                title: 'Discover <i>DoubleSoft®</i>.',
                CTAText: 'Shop Now',
                CTAlink: 'https://uk.varley.com/collections/double-soft',
                image: {
                    web: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1753444369/Insider/HP%20New%20users/HP%20new%20users%20-%2025%20July/DS_split_obo1uq.jpg',
                    tablet: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1753444369/Insider/HP%20New%20users/HP%20new%20users%20-%2025%20July/DS_split_obo1uq.jpg',
                    mobile: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1753444369/Insider/HP%20New%20users/HP%20new%20users%20-%2025%20July/DS_split_obo1uq.jpg'
                }[platform]
            },
            splitTwo: {
                title: 'New in <i>knitwear</i>.',
                CTAText: 'Shop Now',
                CTAlink: 'https://uk.varley.com/collections/knitwear-and-sweaters',
                image: {
                    web: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1753444370/Insider/HP%20New%20users/HP%20new%20users%20-%2025%20July/Knitwear_split_wfkg9q.jpg',
                    tablet: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1753444370/Insider/HP%20New%20users/HP%20new%20users%20-%2025%20July/Knitwear_split_wfkg9q.jpg',
                    mobile: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1753444370/Insider/HP%20New%20users/HP%20new%20users%20-%2025%20July/Knitwear_split_wfkg9q.jpg'
                }[platform]
            },
            splitThree: {
                title: 'Our <i>Stores.</i>',
                CTAText: 'Discover More',
                CTAlink: 'https://uk.varley.com/pages/our-stores',
                image: {
                    web: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1744378595/Insider/HP%20New%20users/HP%20new%20users%20%20-%2011%20April/UK_dwi9x7.jpg',
                    tablet: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1744378595/Insider/HP%20New%20users/HP%20new%20users%20%20-%2011%20April/UK_dwi9x7.jpg',
                    mobile: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1744378595/Insider/HP%20New%20users/HP%20new%20users%20%20-%2011%20April/UK_dwi9x7.jpg'
                }[platform]
            },
            splitFour: {
                title: 'About <i>Us.</i>',
                CTAText: 'Discover more',
                CTAlink: 'https://uk.varley.com/pages/about-varley',
                image: {
                    web: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1744378595/Insider/HP%20New%20users/HP%20new%20users%20%20-%2011%20April/aboutUs_cbo702.jpg',
                    tablet: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1744378595/Insider/HP%20New%20users/HP%20new%20users%20%20-%2011%20April/aboutUs_cbo702.jpg',
                    mobile: 'https://res.cloudinary.com/dc0gdxsth/image/upload/v1744378595/Insider/HP%20New%20users/HP%20new%20users%20%20-%2011%20April/aboutUs_cbo702.jpg'
                }[platform]
            }
            /* ZEN-210662 END */
        },
        messageSection: [
            {
                title: 'Free Delivery over £75',
                text: 'We offer free shipping on orders over £75, and free express delivery over £200'
            },
            {
                title: 'Free Returns for 30 Days',
                text: 'We take the hassle out of returns with prepaid postage on all UK returns and exchanges through our easy online portal'
            },
            {
                title: 'Responsible Packaging',
                text: 'Our packaging is 100% recyclable and made of FSC®-certified and recycled materials with no single use plastics in sight'
            },
        ],
        knitwearText: { from: 'Knitwear', to: 'Sweaters & Knitwear' } /* OPT-189731 */
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        messageSection: `ins-message-section-${ variationId }`,
        messageBox: `ins-message-box-${ variationId }`,
        messageBoxTitle: `ins-message-box-title-${ variationId }`,
        messageBoxText: `ins-message-box-text-${ variationId }`,
        clone: `ins-clone-element-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        flexCol: 'flex grow flex-col focus:outline-none',
        title: 'title text-subheading--mobile md:text-subheading--tablet lg:text-subheading--desktop font-plantin italic',
        titleWrapper: 'flex grow flex-col justify-between pt-4 pl-4 pr-4',
        /* OPT-197208 START */
        imageElement: `ins-image-element-${ variationId }`,
        imageWrapper: `ins-image-wrapper-${ variationId }`,
        videoElement: `ins-video-element-${ variationId }`,
        /* OPT-197208 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        productSlider: 'section > div[class*="slider"]:first',
        /* OPT-195598 START */
        partnerSplitOne: '[data-insider-id="blocks.split-3"] > div .order-1:first',
        partnerSplitTwo: '[data-insider-id="blocks.split-3"] > div .order-1:last',
        partnerSplitThree: '[data-insider-id="blocks.split-4"] > div .order-1:first',
        partnerSplitFour: '[data-insider-id="blocks.split-4"] > div .order-1:last',
        messageSectionAppendLocation: '[data-insider-id="blocks.split-4"]',
        slickItems: '[data-insider-id="blocks.carousel-2"] a',
        sliderCardWrapper: '.embla__slide'
        /* OPT-195598 END */
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.createBestSellersCard();
                self.createComponents();
                self.buildMessageSectionHTML();
                self.adjustLinks(); /* OPT-200028 */
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, clone, hide, messageSection } = selectors;
        const { carouselId, slideIndex } = config.slideElement;

        window.carousel[carouselId]?.removeSlide(slideIndex);

        Insider.dom(`${ style }, ${ clone }, ${ messageSection }`).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const { messageSection, messageBox, messageBoxTitle, messageBoxText, hide, imageElement, imageWrapper,
            videoElement, sliderCardWrapper } = selectors; /* OPT-197208 */

        const customStyle =
         /* ZEN-216486 START */
         `${ messageSection } {
            width: 100%;
            background-color: #F7F6F2;
            margin-left: auto;
            margin-right: auto;
            margin-top: 60px;
            margin-bottom: 60px;
            display: flex;
            max-width: 1558px;
            justify-content: center;
            padding-left: 20px;
            padding-right: 20px;
        }
        ${ messageBox } {
            max-width: 350px;
            padding-left: 30px;
            padding-right: 30px;
            padding-top: 40px; 
            padding-bottom: 40px;
            text-align: center;
        }
        ${ messageBoxTitle } {
            font-family: 'Plantin MT Pro';
            margin-bottom: 8px;
            display: block;
            font-size: 24px;
            font-style: italic;
        }
        ${ messageBoxText } {
            font-family: inherit;
            display: block;
            font-size: 14px;
            color: #5b5d62 !important;
            letter-spacing: .05em !important;
            font-weight: 300;
        }
        ${ hide } {
            display: none !important;
        }
        /* OPT-197208 START */
        ${ imageElement } {
            height: 100%;
            width: 100% !important;
            object-fit: cover;
        }
        ${ imageWrapper } {
            width: -webkit-fill-available;
        }
        ${ videoElement } {
            height: 100%;
            width: 100%;
            pointer-events: none !important;
        }
        /* OPT-197208 END */
        /* OPT-195604 START */
        ${ sliderCardWrapper } {
            align-items: baseline !important;
        }
        /* OPT-195604 END */
        @media screen and (orientation: portrait) and (max-width: 700px) {
            ${ messageSection } {
                flex-direction: column;
            }
            ${ messageBox }{
                max-width: unset;
            }
            ${ messageBoxTitle } {
                font-size: 24px;
                line-height: 22.8px;
                height: 36px;
                margin-bottom: 8px;
            }
        }`;
        /* ZEN-216486 START */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.createBestSellersCard = () => {
        const { clone, goal, flexCol, title: titleClass, titleWrapper } = classes;
        const { slideElement: { title, link, image, carouselId }, knitwearText: { from, to }} = config; /* OPT-189731 */
        const { slickItems } = selectors;

        const existingSlides = [];
        const carousel = window.carousel[carouselId];

        Insider.dom(slickItems).accessNodes((slide) => existingSlides.push(slide.outerHTML));

        const newSlide =
        `<a class="${ flexCol } ${ clone } ${ goal }" href="${ link }">
            <picture>
                <img src="${ image }" srcset="${ image }" alt="${ title }">
            </picture>
            <div class="${ titleWrapper }">
                <h4 class="${ titleClass }">${ title }</h4>
            </div>
        </a>`;

        for (let i = existingSlides.length - 1; i >= 0; i--) {
            carousel?.removeSlide(i);
        }

        carousel?.addSlide(newSlide);

        /* OPT-195598 START */
        if (!Insider.fns.has(existingSlides[1], to)) {
            existingSlides[1] = existingSlides[1].replaceAll(from, to);
        }
        /* OPT-195598 END */

        existingSlides.forEach((slide) => carousel?.addSlide(slide));
    };

    self.createComponents = () => {
        const { partnerSplitOne, partnerSplitTwo, partnerSplitThree, partnerSplitFour } = selectors;
        const { clone, goal, hide } = classes;
        const imageExtension = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg']; /* OPT-197208 */

        const $upperLeft = Insider.dom(partnerSplitOne);
        const $upperRight = Insider.dom(partnerSplitTwo);
        const $lowerLeft = Insider.dom(partnerSplitThree);
        const $lowerRight = Insider.dom(partnerSplitFour);
        const $cloneSplitOne = $upperLeft.clone().addClass(`${ clone } ${ goal }`); /* ZEN-202361 */
        const $cloneSplitTwo = $upperRight.clone().addClass(`${ clone } ${ goal }`);
        const $cloneSplitThree = $lowerLeft.clone().addClass(`${ clone } ${ goal }`);
        const $cloneSplitFour = $lowerRight.clone().addClass(`${ clone } ${ goal }`); /* ZEN-202361 */

        /* ZEN-202361 START */
        const componentMappings = [
            { clone: $cloneSplitOne, appendLocation: $upperLeft, split: 0, tile: 0 },
            { clone: $cloneSplitTwo, appendLocation: $upperRight, split: 0, tile: 1 },
            { clone: $cloneSplitThree, appendLocation: $lowerLeft, split: 1, tile: 0 },
            { clone: $cloneSplitFour, appendLocation: $lowerRight, split: 1, tile: 1 }
        ];

        Insider.fns.objectValues(config.components).forEach((component, index) => {
            const { title, CTAText, CTAlink, image } = component;
            const { clone: $cloneComponent, appendLocation: $appendLocation, split, tile } = componentMappings[index];

            $cloneComponent.find('a').text(CTAText);
            $cloneComponent.find('a').attr('href', CTAlink);
            $cloneComponent.find('h3').html(title);

            /* OPT-197208 START */
            $cloneComponent.find('> :first-child').addClass(hide);

            const containsImageExtension = imageExtension.some((ext) => Insider.fns.has(image, ext));

            if (containsImageExtension) {
                self.generateImageHtml({ appendLocation: $cloneComponent, src: image, title, split, tile });
            } else {
                self.generateVideoHtml($cloneComponent, image);
            }
            /* OPT-197208 END */

            $appendLocation.addClass(classes.hide).before($cloneComponent);
        });
        /* ZEN-202361 END */
    };

    /* OPT-197208 START */
    self.generateImageHtml = ({ appendLocation, src, title, split, tile }) => {
        const { imageElement, imageWrapper } = classes;

        appendLocation.prepend(
            `<picture style="${ imageWrapper }" data-insider-id="blocks.split-${ split }-tile-${ tile }-image">
                <img alt="${ title }" decoding="async" loading="eager" src="${ src }" srcset="${ src }" width="100" 
                    class="${ imageElement }">
            </picture>`
        );
    };

    self.generateVideoHtml = (appendLocation, src) => {
        appendLocation.prepend(
            `<video class="${ classes.videoElement }" src="${ src }" type="video/1" autoplay="" muted="" 
                playsinline="" loop="true" preload="metadata" poster="" loading="lazy">
                <track kind="captions">
            </video>`
        );
    };
    /* OPT-197208 END */

    self.buildMessageSectionHTML = () => {
        const { messageSection, goal } = classes;

        const outerHtml =
        `<div class="${ messageSection } ${ goal }">
            ${ self.createMessageBoxes() }
        </div>`;

        Insider.dom(selectors.messageSectionAppendLocation).append(outerHtml);
    };

    self.createMessageBoxes = () => {
        const { messageBox, messageBoxTitle, messageBoxText } = classes;

        return config.messageSection.reduce((accumulator, { title, text }) => (
            `${ accumulator }
            <div class="${ messageBox }">
                <div class="${ messageBoxTitle }">${ title }</div>
                <div class="${ messageBoxText }">${ text }</div>
            </div>`
        ), '');
    };

    /* OPT-200028 START */
    self.adjustLinks = () => {
        Insider.dom(selectors.clone).accessNodes((element) => {
            const $element = Insider.dom(element);
            const hrefValue = $element.find('a').attr('href');

            $element.closest('a').attr('href', hrefValue).addClass(classes.goal);
        });
    };
    /* OPT-200028 END */

    return self.init();
})({});
/* OPT-173193 END */
