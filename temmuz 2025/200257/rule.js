/* OPT-200257 START */
(() => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = 630;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const replaceConfig = '{Last Visited Product Name}';
    const { last_visited_product_name, last_visited_product_img } = Insider.storage.localStorage
        .get('ins-default-attributes') ?? {};

    const previewWrapper = `.ins-preview-wrapper-${ variationId }`;

    const selectors = {
        text: {
            web: `${ previewWrapper } #editable-text-17540483660010`,
            tablet: `${ previewWrapper } #editable-text-17540483660012`,
            mobile: `${ previewWrapper } #editable-text-17540483660011`
        }[platform],
        image: {
            web: `${ previewWrapper } #responsive-image-16460455241110`,
            tablet: `${ previewWrapper } #responsive-image-16460455241112`,
            mobile: `${ previewWrapper } #responsive-image-16460455241111`
        }[platform],
    };

    if (variationId && Insider.campaign.get(variationId)?.hus
        ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
        if (!Insider.campaign.isControlGroup(variationId)) {
            const { text, image } = selectors;

            Insider.fns.onElementLoaded(previewWrapper, () => {
                const $text = Insider.dom(text);
                const productName = decodeURIComponent(last_visited_product_name ?? '');
                const updatedText = $text.text().replace(replaceConfig, productName);
                const $image = Insider.dom(image);

                $text.text(updatedText);
                $image.css({
                    'background-image': `url(${ last_visited_product_img ?? '' })`,
                    'background-position': 'initial',
                });
            }).listen();
        }

        return !!last_visited_product_name;
    }
})();
/* OPT-200257 END */