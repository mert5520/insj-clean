/* OPT-196671 START */
((self) => {
    'use strict';

    const builderId = 196673;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'body',
    });

    const keywordConfig = [
        {
            keywords: ['Cảm biến vùng', 'Cảm biến', 'Sensor', 'Sensors', 'Area Sensor'],
            newLink: 'https://vn.misumi-ec.com/pr/recommend_category/economy_series/sensor/',
            newText: 'Xem toàn bộ Cảm biến tại đây'
        },
        {
            keywords: ['Khung nhôm', 'Nhôm kinh tế', 'Aluminum Frame', 'Frame', 'Phụ kiện nhôm', 'Nhôm định hình'],
            newLink: 'https://vn.misumi-ec.com/pr/recommend_category/economy_series/aluminum_frame/',
            newText: 'Xem toàn bộ Khung nhôm và Phụ kiện đồng bộ'
        }
    ];

    self.checkKeywordCategory = (keyword) => {
        for (const config of keywordConfig) {
            for (const configKeyword of config.keywords) {
                if (Insider.fns.has(keyword.toLowerCase(), configKeyword.toLowerCase())) {
                    return config;
                }
            }
        }
        return null;
    };

    self.updateElements = (matchedConfig) => {
        const linkElement = Insider.dom('a');
        if (linkElement) {
            linkElement.href = matchedConfig.newLink;
        }
        
        const textElement = Insider.dom('p');
        if (textElement) {
            textElement.textContent = matchedConfig.newText;
        }
        
        console.log('Değişiklikler yapıldı');
    };

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.checkAndUpdate();
            }

            return true;
        }
    };

    self.checkAndUpdate = () => {
        const keyword = Insider.fns.parseURL().rawHref.match(/Keyword=([^&]*)/)?.[1];
        
        if (keyword) {
            const matchedConfig = self.checkKeywordCategory(keyword);
            console.log('Found Config:', matchedConfig);
            
            if (matchedConfig) {
                self.updateElements(matchedConfig);
            }
        }
    };

    return self.init();
})({});
/* OPT-196671 END */

