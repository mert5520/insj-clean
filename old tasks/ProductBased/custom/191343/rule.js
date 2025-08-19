/* OPT-191343 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 141 : 142;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        changedElement: `ins-changed-element-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        videoWrapper: '.video-wrapper',
        swiperSlide: '.swiper-slide',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.hideVideo();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, hide, swiperSlide } = selectors;
        const { changedElement, hide: hideClass } = classes;

        Insider.dom(style).remove();
        Insider.dom(hide).removeClass(hideClass);
        Insider.dom(swiperSlide).removeAttr('style').removeClass(changedElement);
    };

    self.buildCSS = () => {
        const { hide } = selectors;

        const customStyle =
        `${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideVideo = () => {
        const { videoWrapper, swiperSlide } = selectors;
        const { hide, changedElement } = classes;

        Insider.fns.onElementLoaded(videoWrapper, ($element) => {
            if (isDesktop) {
                $element.addClass(hide);
            } else {
                $element.closest(swiperSlide).addClass(changedElement)
                    .attr('style', 'display: none !important;');
            }
        }).listen();
    };

    return self.init();
})({});
/* OPT-191343 END */