/* OPT-196274 START */
((self) => {
    'use strict';

    const builderId = 157;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-school-visit-${ variationId }`;
    const wrapperSelector = `.ins-preview-wrapper-${ variationId }`;

    const selectors = {
        images: {
            mobile: {
                image1: `${ wrapperSelector } #responsive-image-1749739026993001`,
                image2: `${ wrapperSelector } #responsive-image-1749739026993011`
            },
            web: {
                image1: `${ wrapperSelector } #responsive-image-1749732514735000`,
                image2: `${ wrapperSelector } #responsive-image-1749732514735010`
            },
            tablet: {
                image1: `${ wrapperSelector } #responsive-image-1749737769184002`,
                image2: `${ wrapperSelector } #responsive-image-1749737769184012`
            }
        }
    };

    const schoolsData = {
        'https://hoalac-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://hanoi3-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://bacninh-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://haiphong-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://danang3-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://cantho-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://thanhhoa-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://bacgiang-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        },
        'https://danang12-school.fpt.edu.vn/': {
            image1: 'https://hoalac-school.fpt.edu.vn/wp-content/uploads/NNT05766-scaled.jpg',
            image2: 'https://i.chungta.vn/2022/03/21/fpthoalacvtngreenmore1-1647855419_1200x0.jpg'
        }
    };

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.checkSchools();

            if (Insider.storage.localStorage.get(storageName)) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.setImages();
                }

                return true;
            }
        }
    };

    self.checkSchools = () => {
        const currentUrl = Insider.fns.parseURL().rawHref;
        const schoolUrls = Insider.fns.keys(schoolsData);
        const matchedSchool = schoolUrls.find((schoolUrl) => Insider.fns.has(currentUrl, schoolUrl
            .replace('https://', '').replace('http://', '')));

        if (matchedSchool) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: matchedSchool
            });
        }
    };

    self.setImages = () => {
        const storedData = Insider.storage.localStorage.get(storageName);
        const { image1: image1Selector, image2: image2Selector } = selectors.images[Insider.browser.getPlatform()];
        const { image1, image2 } = schoolsData[storedData];

        Insider.fns.onElementLoaded(wrapperSelector, ($wrapper) => {
            $wrapper.css('top', '0px');
            Insider.dom(image1Selector).css('background-image', `url(${ image1 })`);
            Insider.dom(image2Selector).css('background-image', `url(${ image2 })`);
        }).listen();
    };

    return self.init();
})({});
/* OPT-196274 END */